import { CheckboxesProps } from '@/types/Cars/Filters/CheckboxesProps';

export default function Checkboxes({
  showOwned,
  showKeyCars,
  showRemoved,
  onToggleOwned,
  onToggleKeyCars,
  onToggleRemoved,
}: CheckboxesProps) {
  return (
    <div className="checkboxRow">
      <label className="CheckboxLabel ownedFilter" htmlFor="ownedChk">
        <input
          id="ownedChk"
          name="owned"
          type="checkbox"
          checked={showOwned}
          onChange={onToggleOwned}
        />
        <span>Owned</span>
      </label>

      <label className="CheckboxLabel keyCarFilter" htmlFor="keyChk">
        <input
          id="keyChk"
          name="keycar"
          type="checkbox"
          checked={showKeyCars}
          onChange={onToggleKeyCars}
        />
        <span>Key Car</span>
      </label>

      <label className="CheckboxLabel removedFilter" htmlFor="removedChk">
        <input
          id="removedChk"
          name="removed"
          type="checkbox"
          checked={showRemoved}
          onChange={onToggleRemoved}
        />
        <span>Removed</span>
      </label>
    </div>
  );
}