import { useMemo, useRef } from 'react';
import { sortLevelKeys } from '@/utils/GarageLevels/sortLevelKeys';
import { jumpToLevel } from '@/utils/GarageLevels/jumpToLevel';
import type { GarageLevelsInterface } from '@/types/GarageLevels';

type Props = {
  levels: GarageLevelsInterface[];
};

export default function LevelPicker({ levels }: Props) {
  const keys = useMemo(() => sortLevelKeys(levels), [levels]);
  const foldRef = useRef<HTMLInputElement>(null);

  function handlePick(levelKey: number) {
    if (foldRef.current) foldRef.current.checked = false;
    jumpToLevel(levelKey);
  }

  return (
    <div className="glPicker">
      <input ref={foldRef} id="glPickerFold" className="glPicker__fold" type="checkbox" />
      <label htmlFor="glPickerFold" className="glPicker__heading">
        Jump to Level
      </label>

      <div className="glPicker__grid">
        {keys.length === 0 ? (
          <div className="glPicker__empty">No levels available</div>
        ) : (
          keys.map((k) => (
            <button
              key={k}
              type="button"
              className="glPicker__chip"
              aria-label={`Go to Garage Level ${k}`}
              onClick={() => handlePick(k)}
            >
              {k}
            </button>
          ))
        )}
      </div>
    </div>
  );
}