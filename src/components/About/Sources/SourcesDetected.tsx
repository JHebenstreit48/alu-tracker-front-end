import { useCallback, useState } from "react";
import { useSourcesDataset } from "@/hooks/About/sources/useSourcesDataset";
import SourcePill from "@/components/About/Sources/SourcePill";

export default function SourcesDetected() {
  const { state, cars, error, derived } = useSourcesDataset();
  const [anyPillOpen, setAnyPillOpen] = useState(false);

  const handlePillOpenChange = useCallback((open: boolean) => {
    setAnyPillOpen(open);
  }, []);

  const sectionClass = `aboutSection SourcesPage__dataset${
    anyPillOpen ? " SourcesPage__dataset--expanded" : ""
  }`;

  return (
    <div className={sectionClass}>
      <h2>Detected in dataset</h2>
      <p>Tap a source to see which cars use it.</p>

      {state === "loading" && (
        <div className="SourcesPage__notice" role="status">
          Scanning dataset sources…
        </div>
      )}
      {state === "error" && (
        <div className="SourcesPage__notice" role="status">
          Couldn&apos;t load dataset sources right now.{error ? ` (${error})` : null}
        </div>
      )}
      {state === "ready" && derived.length === 0 && (
        <div className="SourcesPage__notice" role="status">
          No per-car sources have been recorded yet.
        </div>
      )}

      {state === "ready" && derived.length > 0 && (
        <ul className="SourcesPage__pillList">
          {derived.map((d) => (
            <SourcePill
              key={d.label}
              label={d.label}
              count={d.count}
              cars={cars}
              onOpenChange={handlePillOpenChange}
            />
          ))}
        </ul>
      )}
    </div>
  );
}