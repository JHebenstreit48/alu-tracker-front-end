const LEVELS = Array.from({ length: 60 }, (_, i) => i + 1);

type Props = {
  label: string;
  title: string;
  value: number | null;
  onChange: (value: number | null) => void;
};

export default function LevelSelect({ label, title, value, onChange }: Props) {
  return (
    <label className="DropdownLabel" title={title}>
      {label}
      <select
        className="dropdownSelector"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value ? parseInt(e.target.value, 10) : null)}
      >
        <option value="">All Levels</option>
        {LEVELS.map((lvl) => (
          <option key={lvl} value={lvl}>
            Level {lvl}
          </option>
        ))}
      </select>
    </label>
  );
}