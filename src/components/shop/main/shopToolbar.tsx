import type { ShopTab } from '@/types/shop';

interface Props {
  tabs: ShopTab[];
  tabId: string;
  seasons: { id: string; name: string }[];
  seasonId: string;
  onTabChange: (id: string) => void;
  onSeasonChange: (id: string) => void;
}

export default function ShopToolbar(props: Props) {
  const { tabs, tabId, seasons, seasonId, onTabChange, onSeasonChange } = props;

  return (
    <div className="seasonPicker shopToolbar">
      <label>
        Shop tab
        <select value={tabId} onChange={(event) => onTabChange(event.target.value)}>
          {tabs.map((tab) => (
            <option key={tab.id} value={tab.id}>
              {tab.name}
            </option>
          ))}
        </select>
      </label>
      {seasons.length > 0 && (
        <label>
          Season
          <select value={seasonId} onChange={(event) => onSeasonChange(event.target.value)}>
            {seasons.map((season) => (
              <option key={season.id} value={season.id}>
                {season.name}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}