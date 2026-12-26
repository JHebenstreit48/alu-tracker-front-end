import { useTrackerCard } from '@/hooks/GarageLevels/useTrackerCard';
import { formatXp } from '@/utils/GarageLevels/xpFormat';
import type { GarageLevelsInterface } from '@/types/GarageLevels';

type Props = {
  levels: GarageLevelsInterface[];
};

export default function TrackerCard({ levels }: Props) {
  const { currentLevel, currentXp, nextLevel, xpRemaining, handleLevelChange, handleXpChange } =
    useTrackerCard(levels);

  return (
    <div className="glTracker">
      <input id="glTrackerFold" className="glTracker__fold" type="checkbox" />
      <label htmlFor="glTrackerFold" className="glTracker__title">
        Your Garage Level
      </label>

      <div className="glTracker__body">
        <label className="glTracker__field">
          <span>Current level</span>
          <select value={currentLevel} onChange={handleLevelChange}>
            {levels.map((level) => (
              <option key={level.GarageLevelKey} value={level.GarageLevelKey}>
                Garage Level {level.GarageLevelKey}
              </option>
            ))}
          </select>
        </label>

        <label className="glTracker__field">
          <span>Current XP</span>
          <input
            type="text"
            inputMode="numeric"
            value={currentXp}
            onChange={handleXpChange}
            placeholder="0"
          />
        </label>
      </div>

      <p className="glTracker__remaining">
        {nextLevel ? (
          <>
            XP to Level {nextLevel.GarageLevelKey}: <strong>{formatXp(xpRemaining)}</strong>
          </>
        ) : (
          <strong>Max level reached</strong>
        )}
      </p>
    </div>
  );
}