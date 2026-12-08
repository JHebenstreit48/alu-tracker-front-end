type Props = {
  mode: "maxStar" | "stages";
  onChange: (next: "maxStar" | "stages") => void;
};

export default function StatsModeToggle({ mode, onChange }: Props) {
  const isStages = mode === "stages";

  return (
    <div className="statsToggleRow">
      <div className="statsModeToggle">
        <span className={`label ${!isStages ? "active" : ""}`}>By Star</span>

        <button
          type="button"
          className={`toggle ${isStages ? "isOn" : "isOff"}`}
          onClick={() => onChange(isStages ? "maxStar" : "stages")}
          aria-pressed={isStages}
          aria-label="Show stats by stage instead of by star"
        >
          <span className="knob" />
        </button>

        <span className={`label ${isStages ? "active" : ""}`}>By Stage</span>
      </div>

      <p className="statsModeToggle__note">Stock and Gold always shown</p>
    </div>
  );
}