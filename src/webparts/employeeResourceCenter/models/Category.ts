export interface ICategory {
  id: string;
  spItemId?: number;
  name: string;
  description?: string;
  iconName: string;
  sortOrder: number;
  isDefaultExpanded: boolean;
  isEnabled: boolean;
}
