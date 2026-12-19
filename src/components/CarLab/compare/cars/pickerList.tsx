import { useEffect } from 'react';
import type { CarLabListItem } from '@/types/CarLab/carLab';

interface Props {
  id: string;
  results: CarLabListItem[];
  active: number;
  value: string | null;
  onPick: (slug: string) => void;
  onHover: (index: number) => void;
}

export default function PickerList({ id, results, active, value, onPick, onHover }: Props) {
  // Keeps the keyboard-highlighted car visible while arrowing through a long list.
  useEffect(() => {
    document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [id, active]);

  if (results.length === 0) {
    return (
      <div id={id} role="listbox" className="carLabPickerEmpty">
        No cars match this search and these filters.
      </div>
    );
  }

  return (
    <ul id={id} role="listbox" className="carLabPickerList">
      {results.map((item, index) => (
        <li
          key={item.slug}
          id={`${id}-${index}`}
          role="option"
          aria-selected={item.slug === value}
          className={`carLabPickerOption${index === active ? ' isActive' : ''}`}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onPick(item.slug)}
          onMouseEnter={() => onHover(index)}
        >
          <span className="carLabPickerName">{item.name}</span>
          <span className="carLabPickerMeta">
            Class {item.carClass} · {item.maxStars}★ · {item.rarity}
          </span>
        </li>
      ))}
    </ul>
  );
}