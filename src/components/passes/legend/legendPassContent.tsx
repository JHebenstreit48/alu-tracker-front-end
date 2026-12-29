import LegendPassView from '@/components/passes/legend/legendPassView';
import SeasonPicker from '@/components/Shared/seasonPicker/seasonPicker';
import { usePasses } from '@/hooks/passes/usePasses';
import { useSeasonPicker } from '@/hooks/shared/useSeasonPicker';
import { formatDate } from '@/utils/passes';
import { getItemStatus } from '@/utils/shared/seasonItems';

export default function LegendPassContent() {
  const { passes, loading, error } = usePasses('legend');
  const picker = useSeasonPicker(passes);
  const pass = picker.selected;

  if (loading || error || !pass) {
    let message = 'No Legend Passes added yet.';
    if (loading) message = 'Loading Legend Pass...';
    if (error) message = 'Could not load the Legend Pass. Please try again later.';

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
          label="Legend Pass"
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
      <LegendPassView pass={pass} />
    </section>
  );
}