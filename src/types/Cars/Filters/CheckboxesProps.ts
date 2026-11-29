export interface CheckboxesProps {
  showOwned: boolean;
  showKeyCars: boolean;
  showRemoved: boolean;
  onToggleOwned: () => void;
  onToggleKeyCars: () => void;
  onToggleRemoved: () => void;
}