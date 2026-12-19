import { DropdownsProps } from '@/types/cars/filters/DropdownsProps';
import { CheckboxesProps } from '@/types/cars/filters/CheckboxesProps';
import { SearchBarProps } from '@/types/cars/filters/SearchBarProps';
import { PageSizeProps } from '@/types/cars/filters/pageSizeProps';

export interface CarFiltersProps extends DropdownsProps, CheckboxesProps, SearchBarProps, PageSizeProps {
  onReset: () => void;
}