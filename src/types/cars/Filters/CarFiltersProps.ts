import { DropdownsProps } from '@/types/cars/Filters/DropdownsProps';
import { CheckboxesProps } from '@/types/cars/Filters/CheckboxesProps';
import { SearchBarProps } from '@/types/cars/Filters/SearchBarProps';
import { PageSizeProps } from '@/types/cars/Filters/pageSizeProps';

export interface CarFiltersProps extends DropdownsProps, CheckboxesProps, SearchBarProps, PageSizeProps {
  onReset: () => void;
}