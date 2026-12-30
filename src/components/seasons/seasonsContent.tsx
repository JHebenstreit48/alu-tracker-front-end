import OpenSeasons from '@/components/seasons/openSeasons';
import PastSeasons from '@/components/seasons/pastSeasons';
import SeasonFilters from '@/components/seasons/seasonFilters';
import { useEvents } from '@/hooks/events';
import { useSeasonFilters, useSeasons } from '@/hooks/seasons';

export default function SeasonsContent() {
  const { seasons, loading, error } = useSeasons();
  const { events } = useEvents();
  const filters = useSeasonFilters(seasons, events);

  if (loading || error || !seasons.length) {
    let message = 'No seasons added yet.';
    if (loading) message = 'Loading seasons...';
    if (error) message = 'Could not load seasons. Please try again later.';

    return (
      <section className="eventsPanel">
        <p className="eventsEmpty">{message}</p>
      </section>
    );
  }

  return (
    <section className="eventsPanel" aria-label="Seasons">
      <SeasonFilters
        search={filters.search}
        year={filters.year}
        years={filters.years}
        onSearch={filters.setSearch}
        onYear={filters.setYear}
      />
      {!filters.hasResults && <p className="eventNote">No seasons match your search.</p>}
      <OpenSeasons title="Current Season" seasons={filters.current} events={events} />
      <OpenSeasons title="Upcoming Seasons" seasons={filters.upcoming} events={events} />
      <PastSeasons groups={filters.pastGroups} events={events} isOpen={filters.isFiltering} />
    </section>
  );
}