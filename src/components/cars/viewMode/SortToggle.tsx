import type { SortToggleProps } from '@/types/Cars/ViewMode/sortToggleProps';

export default function SortToggle({ sortMode, onSortModeChange }: SortToggleProps) {
  const isGarageOrder = sortMode === 'garageOrder';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isGarageOrder}
      aria-label="Show cars in in-game garage order"
      className={`sortToggle${isGarageOrder ? ' sortToggle--on' : ''}`}
      onClick={() => onSortModeChange(isGarageOrder ? 'alphabetical' : 'garageOrder')}
    >
      <span className="sortToggle__title">View</span>
      <span className="sortToggle__option sortToggle__option--az">A–Z</span>
      <span className="sortToggle__track" aria-hidden="true">
        <span className="sortToggle__knob" />
      </span>
      <span className="sortToggle__option sortToggle__option--garage">Garage Order</span>
    </button>
  );
}