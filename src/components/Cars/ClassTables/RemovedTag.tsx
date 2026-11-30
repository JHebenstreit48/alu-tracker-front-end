import { useState } from 'react';
import { formatRemovedDate } from '@/utils/Cars/getRemovedInfo';
import type { RemovedTagProps } from '@/types/Cars/Tables';

/** "Removed" tag; hover, focus or tap shows when and why. */
export default function RemovedTag({ info }: RemovedTagProps) {
  const [open, setOpen] = useState(false);
  const date = formatRemovedDate(info.removedDate);
  const label = `Removed${date ? ` ${date}` : ''}${info.reason ? `: ${info.reason}` : ''}`;

  return (
    <span className={`removedTag${open ? ' isOpen' : ''}`}>
      <button
        type="button"
        className="removedTagButton"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((prev) => !prev)}
        onBlur={() => setOpen(false)}
      >
        Removed
      </button>
      <span className="removedTagInfo" role="tooltip">
        <span className="removedTagDate">{date ? `Removed ${date}` : 'Removed from the game'}</span>
        {info.reason && <span className="removedTagReason">{info.reason}</span>}
      </span>
    </span>
  );
}