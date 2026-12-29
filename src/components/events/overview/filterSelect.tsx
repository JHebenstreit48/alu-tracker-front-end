interface Props {
  label: string;
  allLabel: string;
  value: string;
  options: string[];
  getLabel?: (option: string) => string;
  onChange: (value: string) => void;
}

export default function FilterSelect(props: Props) {
  const { label, allLabel, value, options, getLabel, onChange } = props;

  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {getLabel ? getLabel(option) : option}
          </option>
        ))}
      </select>
    </label>
  );
}