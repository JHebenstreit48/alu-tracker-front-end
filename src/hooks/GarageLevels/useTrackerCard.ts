import { useContext, useEffect, useRef, useState, type ChangeEvent } from 'react';
import { AuthContext } from '@/context/Auth/authContext';
import { useUserGarageLevelSync } from '@/hooks/GarageLevels/useUserGarageLevelSync';
import { cleanXpInput, formatXp, parseXp } from '@/utils/GarageLevels/xpFormat';
import { readGarageLevelsFromLocalStorage } from '@/utils/GarageLevels/storage';
import type { GarageLevelsInterface } from '@/types/GarageLevels';

export function useTrackerCard(levels: GarageLevelsInterface[]) {
  const { token } = useContext(AuthContext);
  const {
    currentGarageLevel,
    currentGLXp,
    garageLevelTrackerMode,
    loading: glLoading,
    save,
  } = useUserGarageLevelSync(token);

  // Start from the browser's saved values so there's no level 1 / 0 XP flash
  const [saved] = useState(readGarageLevelsFromLocalStorage);
  const [currentLevel, setCurrentLevel] = useState(saved?.currentGarageLevel ?? 1);
  const [currentXp, setCurrentXp] = useState(
    saved?.currentGLXp ? formatXp(saved.currentGLXp) : ''
  );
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

  // Moving up a level starts the XP over; moving down keeps it
  const handleLevelChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newLevel = Number(e.target.value);
    if (newLevel > currentLevel) setCurrentXp('');
    setCurrentLevel(newLevel);
  };

  const handleXpChange = (e: ChangeEvent<HTMLInputElement>) => {
    const next = cleanXpInput(e.target.value);
    if (next !== null) setCurrentXp(next);
  };

  return { currentLevel, currentXp, nextLevel, xpRemaining, handleLevelChange, handleXpChange };
}