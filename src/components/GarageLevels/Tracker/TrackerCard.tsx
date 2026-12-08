import React, { useContext, useEffect, useRef, useState } from 'react';
import { AuthContext } from '@/context/Auth/authContext';
import { useUserGarageLevelSync } from '@/hooks/GarageLevels/useUserGarageLevelSync';
import { cleanXpInput, formatXp, parseXp } from '@/utils/GarageLevels/xpFormat';
import type { GarageLevelsInterface } from '@/types/GarageLevels';

type Props = {
  levels: GarageLevelsInterface[];
};

export default function TrackerCard({ levels }: Props) {
  const { token } = useContext(AuthContext);
  const {
    currentGarageLevel,
    currentGLXp,
    garageLevelTrackerMode,
    loading: glLoading,
    save,
  } = useUserGarageLevelSync(token);

  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentXp, setCurrentXp] = useState('');
  const hydrated = useRef(false);

  useEffect(() => {
    if (!glLoading && !hydrated.current) {
      setCurrentLevel(currentGarageLevel || 1);
      setCurrentXp(currentGLXp ? formatXp(currentGLXp) : '');
      hydrated.current = true;
    }
  }, [glLoading, currentGarageLevel, currentGLXp]);

  useEffect(() => {
    if (!hydrated.current) return;

    save({
      currentGarageLevel: currentLevel,
      currentGLXp: parseXp(currentXp),
      garageLevelTrackerMode: garageLevelTrackerMode || 'default',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLevel, currentXp]);

  const nextLevel = levels.find((level) => level.GarageLevelKey === currentLevel + 1);
  const nextXpRequired = nextLevel?.xp || 0;
  const xpRemaining =
    nextXpRequired > 0 ? Math.max(nextXpRequired - parseXp(currentXp), 0) : 0;

  const handleXpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = cleanXpInput(e.target.value);
    if (next !== null) setCurrentXp(next);
  };

  return (
    <div className="glTracker">
      <input id="glTrackerFold" className="glTracker__fold" type="checkbox" />
      <label htmlFor="glTrackerFold" className="glTracker__title">
        Your Garage Level
      </label>

      <div className="glTracker__body">
        <label className="glTracker__field">
          <span>Current level</span>
          <select value={currentLevel} onChange={(e) => setCurrentLevel(Number(e.target.value))}>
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