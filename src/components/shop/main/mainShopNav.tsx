import type { ShopTab } from '@/types/shop';

interface Props {
  tabs: ShopTab[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function MainShopNav({ tabs, selectedId, onSelect }: Props) {
  return (
    <>
      <nav className="shopNav" aria-label="Main Shop tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-current={tab.id === selectedId ? 'true' : undefined}
            onClick={() => onSelect(tab.id)}
          >
            {tab.name}
          </button>
        ))}
      </nav>
      <div className="seasonPicker shopSelect">
        <label>
          Shop tab
          <select value={selectedId} onChange={(event) => onSelect(event.target.value)}>
            {tabs.map((tab) => (
              <option key={tab.id} value={tab.id}>
                {tab.name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </>
  );
}