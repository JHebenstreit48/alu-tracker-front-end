import type { PassView } from '@/hooks/passes/usePassView';

const VIEWS: { value: PassView; label: string }[] = [
  { value: 'track', label: 'Track' },
  { value: 'list', label: 'List' },
];

interface Props {
  view: PassView;
  onChange: (view: PassView) => void;
}

export default function ViewToggle({ view, onChange }: Props) {
  return (
    <div className="passViewToggle" role="group" aria-label="Rewards view">
      {VIEWS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={view === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}