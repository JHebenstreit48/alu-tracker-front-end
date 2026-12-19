import { useId } from 'react';

interface Option {
  value: string;
  label: string;
}

interface Props {
  label: string;
  allLabel: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
}

export default function FilterSelect({ label, allLabel, value, options, onChange }: Props) {
  const id = useId();
  return (
    <div className="carLabField">
      <label className="carLabFieldLabel" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="carLabSelect"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}