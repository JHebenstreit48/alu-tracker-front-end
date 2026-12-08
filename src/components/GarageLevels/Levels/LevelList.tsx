import LevelSection from '@/components/GarageLevels/Levels/LevelSection';
import type { GarageLevelsInterface } from '@/types/GarageLevels';

type Props = {
  levels: GarageLevelsInterface[];
};

export default function LevelList({ levels }: Props) {
  return (
    <div className="glLevels">
      {levels.map((level, i) =>
        Number.isFinite(level?.GarageLevelKey) ? (
          <LevelSection key={`level-${level.GarageLevelKey}`} level={level} />
        ) : (
          <div key={`level-missing-${i}`} className="warning">
            ⚠️ Missing Garage Level Key.
          </div>
        )
      )}
    </div>
  );
}