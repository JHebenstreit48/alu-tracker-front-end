import { useState, useCallback, useEffect } from "react";
import {
  collection,
  getDocs,
  getDocsFromCache,
  query,
  where,
  limit,
  type Query,
  type QuerySnapshot,
  type DocumentData,
} from "firebase/firestore";
import { dbTracker } from "@/Firebase/client";
import type { Car, ObtainableViaEntry } from "@/types/shared/car";
import { getCarImageUrl } from "@/utils/shared/imageUrl";

type AnyObj = Record<string, unknown>;

type CarWithMeta = {
  car: Car;
  key: string;
  prefer: number;
};

function pickString(obj: AnyObj, legacyKey: string, newKey: string): string {
  const v = obj[legacyKey] ?? obj[newKey];
  return v == null ? "" : String(v);
}

function pickNumber(obj: AnyObj, legacyKey: string, newKey: string): number | undefined {
  const v = obj[legacyKey] ?? obj[newKey];
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.trim() !== "" && !isNaN(Number(v))) return Number(v);
  return undefined;
}

function pickBool(obj: AnyObj, legacyKey: string, newKey: string): boolean | undefined {
  const v = obj[legacyKey] ?? obj[newKey];
  return typeof v === "boolean" ? v : undefined;
}

function pickObtainableVia(
  obj: AnyObj,
  legacyKey: string,
  newKey: string
): ObtainableViaEntry[] | string[] | string | null | undefined {
  const v = obj[legacyKey] ?? obj[newKey];
  if (v === null) return null;
  if (typeof v === "string") return v;
  if (Array.isArray(v)) {
    if (v.length === 0) return v as ObtainableViaEntry[];
    // New format — array of { status, methods[] } grouped objects
    if (v.every((x) => x && typeof x === "object" && "status" in x && "methods" in x))
      return v as ObtainableViaEntry[];
    // Old format — array of strings
    if (v.every((x) => typeof x === "string")) return v as string[];
  }
  return undefined;
}

function isNewFormat(raw: AnyObj): boolean {
  return (
    Object.prototype.hasOwnProperty.call(raw, "brand") ||
    Object.prototype.hasOwnProperty.call(raw, "class") ||
    Object.prototype.hasOwnProperty.call(raw, "image")
  );
}

function resolveImageUrl(raw: string): string | undefined {
  const s = (raw ?? "").trim();
  if (!s) return undefined;
  if (/^https?:\/\//i.test(s) || s.startsWith("data:")) return s;
  return getCarImageUrl(s);
}

function toCar(docId: string, raw: AnyObj): CarWithMeta | null {
  const brand = pickString(raw, "Brand", "brand").trim();
  const model = pickString(raw, "Model", "model").trim();
  const klass = pickString(raw, "Class", "class").trim();

  if (!brand || !model || !klass) return null;

  const imageRaw = pickString(raw, "Image", "image");
  const rarity = (pickString(raw, "Rarity", "rarity") || "Unknown").trim();
  const stars = pickNumber(raw, "Stars", "stars") ?? 0;
  const id = pickNumber(raw, "Id", "id") ?? 0;
  const garageOrder = pickNumber(raw, "GarageOrder", "garageOrder");

  const country = (pickString(raw, "Country", "country") || "").trim() || undefined;
  const obtainableVia = pickObtainableVia(raw, "ObtainableVia", "obtainableVia") ?? null;
  const keyCar = pickBool(raw, "KeyCar", "keyCar");

  const normalizedKey =
    typeof raw.normalizedKey === "string" && raw.normalizedKey.trim()
      ? raw.normalizedKey.trim()
      : docId;

  const car: Car = {
    id,
    brand,
    model,
    class: klass,
    image: resolveImageUrl(imageRaw),
    rarity,
    stars,
    country,
    obtainableVia,
    keyCar,
    normalizedKey,
    garageOrder,
  };

  return {
    car,
    key: normalizedKey,
    prefer: isNewFormat(raw) ? 2 : 1,
  };
}

function consumeSnap(snap: QuerySnapshot<DocumentData>, merged: Map<string, CarWithMeta>) {
  snap.docs.forEach((d) => {
    const raw = d.data() as AnyObj;
    const mapped = toCar(d.id, raw);
    if (!mapped) return;

    const prev = merged.get(mapped.key);
    if (!prev || mapped.prefer >= prev.prefer) {
      merged.set(mapped.key, mapped);
    }
  });
}

/** Merge one or more snapshots into a sorted car list (brand, then model). */
function toSortedList(snaps: QuerySnapshot<DocumentData>[]): Car[] {
  const merged = new Map<string, CarWithMeta>();
  snaps.forEach((snap) => consumeSnap(snap, merged));

  return Array.from(merged.values())
    .map((x) => x.car)
    .sort((a, b) => {
      const byBrand = (a.brand || "").localeCompare(b.brand || "");
      return byBrand !== 0 ? byBrand : (a.model || "").localeCompare(b.model || "");
    });
}

/** All cars, or one class (legacy "Class" and new "class" field names both checked). */
function buildQueries(selectedClass: string): Query<DocumentData>[] {
  const carsCol = collection(dbTracker, "cars");
  const cap = 2000;
  if (!selectedClass || selectedClass === "All Classes") return [query(carsCol, limit(cap))];
  return [
    query(carsCol, where("Class", "==", selectedClass), limit(cap)),
    query(carsCol, where("class", "==", selectedClass), limit(cap)),
  ];
}

export function useCarAPI(selectedClass: string) {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCars = useCallback(async () => {
    setLoading(true);
    setError(null);
    const queries = buildQueries(selectedClass);
    let showedCached = false;

    // 1) Show cars cached from the last visit right away, if any
    try {
      const cached = toSortedList(await Promise.all(queries.map((q) => getDocsFromCache(q))));
      if (cached.length > 0) {
        setCars(cached);
        setLoading(false);
        showedCached = true;
      }
    } catch {
      // Nothing cached yet (first visit): wait for the server
    }

    // 2) Fresh data from the server replaces it
    try {
      setCars(toSortedList(await Promise.all(queries.map((q) => getDocs(q)))));
    } catch (err) {
      console.error("[useCarAPI] Failed to load cars from Firestore:", err);
      if (!showedCached) {
        setCars([]);
        setError("Failed to fetch cars. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  }, [selectedClass]);

  useEffect(() => {
    void loadCars();
  }, [loadCars]);

  return { cars, loading, error };
}