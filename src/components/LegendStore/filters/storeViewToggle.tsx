import type { BlueprintCurrency, StoreView } from '@/hooks/LegendStore/filters/useLegendStoreView';

interface Props {
  view: StoreView;
  currency: BlueprintCurrency;
  onSelectBlueprints: (currency?: BlueprintCurrency) => void;
  onSelectImports: () => void;
}

export default function StoreViewToggle({ view, currency, onSelectBlueprints, onSelectImports }: Props) {
  return (
    <div className="storeViewToggle">
      <div className="storeViewGroup">
        <label className="storeViewGroup__label" htmlFor="blueprintSelect">
          Blueprints
        </label>
        <select
          id="blueprintSelect"
          className={`storeViewSelect ${view === 'blueprints' ? 'active' : ''}`}
          value={currency}
          onClick={() => onSelectBlueprints()}
          onChange={(e) => onSelectBlueprints(e.target.value as BlueprintCurrency)}
        >
          <option value="credits">Credits</option>
          <option value="tradeCoins">Trade Coins</option>
        </select>
      </div>
      <button
        className={`storeViewBtn ${view === 'imports' ? 'active' : ''}`}
        onClick={onSelectImports}
      >
        Imports
      </button>
    </div>
  );
}