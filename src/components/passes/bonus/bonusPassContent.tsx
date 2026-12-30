import BonusPassCard from '@/components/passes/bonus/bonusPassCard';
import { usePasses } from '@/hooks/passes/usePasses';
import type { Pass } from '@/types/passes';

function getAmount(pass: Pass): number {
  return pass.prices?.[0]?.amount ?? 0;
}

export default function BonusPassContent() {
  const { passes, loading, error } = usePasses('bonus');
  const sorted = [...passes].sort((a, b) => getAmount(a) - getAmount(b));

  let message = 'No Bonus Passes added yet.';
  if (loading) message = 'Loading Bonus Passes...';
  if (error) message = 'Could not load the Bonus Passes. Please try again later.';

  if (loading || error || !passes.length) {
    return (
      <section className="passesPanel">
        <p className="passesEmpty">{message}</p>
      </section>
    );
  }

  return (
    <section className="passesPanel" aria-label="Bonus Passes">
      <div className="bonusPasses">
        {sorted.map((pass) => (
          <BonusPassCard key={pass.id} pass={pass} />
        ))}
      </div>
      <p className="passNote">US prices before tax. Your price may differ by country or state.</p>
    </section>
  );
}