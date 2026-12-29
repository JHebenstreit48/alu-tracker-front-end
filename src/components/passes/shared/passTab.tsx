import PassView from '@/components/passes/shared/passView';
import SeasonPicker from '@/components/Shared/seasonPicker/seasonPicker';
import { usePasses } from '@/hooks/passes/usePasses';
import { useSeasonPicker } from '@/hooks/shared/useSeasonPicker';
import type { PassType } from '@/types/passes';
import { formatDate } from '@/utils/passes';
import { getItemStatus } from '@/utils/shared/seasonItems';

interface Props {
  passType: PassType;
  label: string;
  missionsTitle: string;
}

export default function PassTab({ passType, label, missionsTitle }: Props) {
  const { passes, loading, error } = usePasses(passType);
  const picker = useSeasonPicker(passes);
  const pass = picker.selected;

  if (loading || error || !pass) {
    let message = `No ${label} added yet.`;
    if (loading) message = `Loading ${label}...`;
    if (error) message = `Could not load the ${label}. Please try again later.`;

    return (
      <section className="passesPanel">
        <p className="passesEmpty">{message}</p>
      </section>
    );
  }

  return (
    <section className="passesPanel" aria-label={pass.name}>
      <div className="passTopBar">
        <SeasonPicker
          label={label}
          year={picker.year}
          years={picker.years}
          items={picker.yearItems}
          selectedId={pass.id}
          onYearChange={picker.selectYear}
          onItemChange={picker.selectItem}
        />
        <p className="passDates">
          <strong>{getItemStatus(pass)}</strong> {formatDate(pass.start)} to {formatDate(pass.end)}
        </p>
      </div>
      <PassView pass={pass} missionsTitle={missionsTitle} />
    </section>
  );
}