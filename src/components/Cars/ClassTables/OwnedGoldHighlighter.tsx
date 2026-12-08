import { ReactNode, useEffect, useMemo, useState } from "react";
import { getAllCarTrackingData } from "@/utils/shared/StorageUtils";
import type { CarTracking, CarTrackingMap } from "@/types/shared/tracking";

type Props = {
  carKey: string;
  children: ReactNode;   // typically the car name row
  className?: string;    // optional extra classes for the wrapper
};

function toTrackingMap(maybe: unknown): CarTrackingMap {
  if (maybe && typeof maybe === "object") {
    return maybe as CarTrackingMap;
  }
  return {};
}

function isOwnedAndGoldMaxed(entry: CarTracking | undefined): boolean {
  if (!entry) return false;

  const owned =
    Boolean(entry.owned) ||
    Boolean(entry.isOwned) ||
    Boolean(entry.hasCar) ||
    Boolean(entry.hasOwned);

  const gold =
    Boolean(entry.goldMaxed) ||
    Boolean(entry.isGoldMaxed) ||
    Boolean(entry.maxed) ||
    Boolean(entry.isMaxed);

  return owned && gold;
}

function useGoldFlag(carKey: string): boolean {
  const read = useMemo(() => {
    return () => {
      const map = toTrackingMap(getAllCarTrackingData());
      return isOwnedAndGoldMaxed(map[carKey]);
    };
  }, [carKey]);

  const [gold, setGold] = useState<boolean>(read);

  useEffect(() => {
    const handle = () => setGold(read());
    window.addEventListener("storage", handle);
    window.addEventListener("tracking:updated", handle);
    return () => {
      window.removeEventListener("storage", handle);
      window.removeEventListener("tracking:updated", handle);
    };
  }, [read]);

  return gold;
}

/**
 * Wraps the car name area on each car card. If the car is owned+gold-maxed,
 * adds a BEM modifier that SCSS renders with a gold background.
 */
export default function OwnedGoldHighlighter({ carKey, children, className }: Props) {
  const gold = useGoldFlag(carKey);
  const wrapperClass =
    `carName${gold ? " carName--gold" : ""}` + (className ? ` ${className}` : "");
  return <div className={wrapperClass}>{children}</div>;
}