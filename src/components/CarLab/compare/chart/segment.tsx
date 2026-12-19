export interface SegmentOption<T extends string> {
  id: T;
  label: string;
  disabled?: boolean;
}

interface Props<T extends string> {
  label: string;
  value: T;
  options: SegmentOption<T>[];
  onChange: (id: T) => void;
}

export default function Segment<T extends string>({ label, value, options, onChange }: Props<T>) {
  return (
    <div className="carLabField">
      <span className="carLabFieldLabel">{label}</span>
      <div className="carLabSegment" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="carLabSegmentButton"
            aria-pressed={value === option.id}
            disabled={option.disabled}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}