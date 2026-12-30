import SeasonDetails from '@/components/seasons/seasonDetails';
import type { GameEvent } from '@/types/events';
import type { SeasonGroup } from '@/utils/seasons';

interface Props {
  groups: SeasonGroup[];
  events: GameEvent[];
  isOpen: boolean;
}

export default function PastSeasons({ groups, events, isOpen }: Props) {
  if (!groups.length) return null;

  return (
    <>
      <h2 className="eventHeading">Past Seasons</h2>
      <div className="seasonYears" key={String(isOpen)}>
        {groups.map(({ year, seasons }) => (
          <details key={year} className="eventSection" open={isOpen}>
            <summary>
              <h3>{year}</h3>
              <span className="eventSection__count">{seasons.length}</span>
            </summary>
            <div className="seasonList">
              {seasons.map((season) => (
                <details key={season.id} className="eventSection">
                  <summary>
                    <h3>{season.name}</h3>
                  </summary>
                  <SeasonDetails season={season} events={events} />
                </details>
              ))}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}