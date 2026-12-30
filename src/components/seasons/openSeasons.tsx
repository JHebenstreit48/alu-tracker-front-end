import SeasonDetails from '@/components/seasons/seasonDetails';
import type { GameEvent } from '@/types/events';
import type { Season } from '@/types/seasons';

interface Props {
  title: string;
  seasons: Season[];
  events: GameEvent[];
}

export default function OpenSeasons({ title, seasons, events }: Props) {
  if (!seasons.length) return null;

  return (
    <>
      <h2 className="eventHeading">{title}</h2>
      {seasons.map((season) => (
        <article key={season.id} className="seasonCurrent">
          <h3>{season.name}</h3>
          <SeasonDetails season={season} events={events} />
        </article>
      ))}
    </>
  );
}