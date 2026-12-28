import { DropdownsProps } from '@/types/cars/filters/DropdownsProps';
import { CheckboxesProps } from '@/types/cars/filters/CheckboxesProps';
import { SearchBarProps } from '@/types/cars/filters/SearchBarProps';
import { PageSizeProps } from '@/types/cars/filters/pageSizeProps';
import type { StarRank } from '@/types/Tracking/starRankStats';

export interface CurrentStarFilterProps {
  currentStarRank: StarRank | null;
  onCurrentStarChange: (rank: StarRank | null) => void;
}

export interface CarFiltersProps
  extends DropdownsProps,
    CheckboxesProps,
    SearchBarProps,
    PageSizeProps,
    CurrentStarFilterProps {
  onReset: () => void;
}