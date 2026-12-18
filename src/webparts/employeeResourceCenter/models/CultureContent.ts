export interface ICoreValueItem {
  id: string;
  title: string;
  description: string;
}

export interface ICultureContent {
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  coreValuesTitle: string;
  coreValues: ICoreValueItem[];
  isPlaceholder: boolean;
  lastUpdated?: string;
  updatedBy?: string;
}

export interface IEmployeeResourceLink {
  id: string;
  spItemId?: number;
  key: string;
  title: string;
  description: string;
  url?: string;
  isPlaceholderUrl: boolean;
  iconName: string;
  sortOrder: number;
  isExternal: boolean;
}
