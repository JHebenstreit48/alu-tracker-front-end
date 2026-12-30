import { useSearchParams } from 'react-router-dom';
import { useSeasons } from '@/hooks/seasons';
import type { ShopOfferGroup } from '@/types/shop';
import { getSeasonLabel } from '@/utils/events';

export function useOfferSeason(groups: ShopOfferGroup[]) {
  const { seasons } = useSeasons();
  const [params, setParams] = useSearchParams();

  const usedIds = [...new Set(groups.flatMap((group) => group.seasonId ?? []))];
  const options = usedIds
    .map((id) => {
      const season = seasons.find((item) => item.id === id);
      return { id, name: season?.name ?? getSeasonLabel(id), start: season?.start ?? '' };
    })
    .sort((a, b) => b.start.localeCompare(a.start));

  const requested = params.get('season') ?? '';
  const seasonId = usedIds.includes(requested) ? requested : (options[0]?.id ?? '');
  const visible = groups.filter((group) => !group.seasonId || group.seasonId === seasonId);

  const selectSeason = (id: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('season', id);
        return next;
      },
      { replace: true }
    );
  };

  return { options, seasonId, visible, selectSeason };
}