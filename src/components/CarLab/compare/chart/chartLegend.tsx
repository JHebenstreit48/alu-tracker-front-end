interface Props {
  nameA: string;
  nameB: string;
  showKey: boolean;
}

export default function ChartLegend({ nameA, nameB, showKey }: Props) {
  return (
    <div className="carLabLegend">
      <span className="carLabLegendItem seriesA">{nameA}</span>
      <span className="carLabLegendItem seriesB">{nameB}</span>
      {showKey && (
        <>
          <span className="carLabLegendItem keyDashed">Dashed = steps skipped, no data</span>
          <span className="carLabLegendItem keyRing">
            Ringed dot = star max / gold · hover a dot for details
          </span>
        </>
      )}
    </div>
  );
}