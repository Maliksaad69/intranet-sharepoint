export interface IApplication {
  id: string;
  spItemId?: number;
  name: string;
  categoryId: string;
  url?: string;
  isPendingUrl?: boolean;
  pendingNote?: string;
  description?: string;
  iconName: string;
  logoUrl?: string;
  sortOrder: number;
  isEnabled: boolean;
  isExternal: boolean;
}
