import { useEffect, useMemo, useState } from "react";
import { dedupeAndCount } from "@/utils/sources/normalizeSources";
import { carsAdapter } from "@/lib/Firebase/carsAdapter";
import type { Car } from "@/types/shared/car";

type LoadState = "idle" | "loading" | "ready" | "error";
type DatasetCar = Car & Record<string, unknown>;

export function useSourcesDataset() {
  const [state, setState] = useState<LoadState>("idle");
  const [cars, setCars] = useState<DatasetCar[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setState("loading");
        setError(null);
        const fetched = (await carsAdapter.list(2000)) as DatasetCar[];
        if (!alive) return;
        setCars(fetched);
        setState("ready");
      } catch (e) {
        if (!alive) return;
        setState("error");
        setError((e as Error).message || "Failed to load sources from dataset.");
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const derived = useMemo(() => {
    const allLabels: string[] = [];
    for (const c of cars) {
      const v = c["sources"];
      if (Array.isArray(v)) {
        for (const s of v) if (typeof s === "string") allLabels.push(s);
      }
    }
    return dedupeAndCount(allLabels);
  }, [cars]);

  return { state, cars, error, derived };
}