import { getEventTypeLabel } from '@/utils/events';

interface Props {
  type: string;
  types: string[];
  onChange: (type: string) => void;
}

export default function EventTypeSelect({ type, types, onChange }: Props) {
  return (
    <div className="seasonPicker eventTypeSelect">
      <label>
        Type
        <select value={type} onChange={(event) => onChange(event.target.value)}>
          <option value="">All types</option>
          {types.map((option) => (
            <option key={option} value={option}>
              {getEventTypeLabel(option)}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}