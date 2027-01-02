import type { Verdict } from '@/types/CarLab/verdict';

interface Props {
  verdict: Verdict;
}

export default function CompareSummary({ verdict }: Props) {
  return (
    <section>
      <h3 className="carLabResultsTitle">Which is better?</h3>
      <p className="carLabResultsFor">{verdict.focus}</p>
      {verdict.lines.length === 0 ? (
        <p className="carLabResultsNote">
          These two cars have no data points to compare for this selection yet.
        </p>
      ) : (
        <ul className="carLabSummary">
          {verdict.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
          {verdict.overall && (
            <li>
              <strong>{verdict.overall}</strong>
            </li>
          )}
        </ul>
      )}
      {verdict.notes.length > 0 && (
        <ul className="carLabNotes">
          {verdict.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
    </section>
  );
}