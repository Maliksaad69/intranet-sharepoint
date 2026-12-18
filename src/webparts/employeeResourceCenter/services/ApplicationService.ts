import { DEFAULT_APPLICATIONS, DEFAULT_CATEGORIES } from '../data/defaultApplications';
import { DEFAULT_EMPLOYEE_RESOURCES } from '../data/defaultCulture';
import { IApplication } from '../models/Application';
import { ICategory } from '../models/Category';
import { IEmployeeResourceLink } from '../models/CultureContent';
import { SharePointService, SP_LIST_NAMES } from './SharePointService';

interface ISPCategoryItem {
  Id: number;
  CategoryKey?: string;
  Title: string;
  Description?: string;
  IconName?: string;
  SortOrder?: number;
  IsDefaultExpanded?: boolean;
  IsEnabled?: boolean;
}

interface ISPApplicationItem {
  Id: number;
  AppKey?: string;
  Title: string;
  CategoryKey: string;
  AppUrl?: string;
  IsPendingUrl?: boolean;
  PendingNote?: string;
  Description?: string;
  IconName?: string;
  LogoUrl?: string;
  SortOrder?: number;
  IsEnabled?: boolean;
  IsExternal?: boolean;
}

interface ISPResourceItem {
  Id: number;
  ResourceKey: string;
  Title: string;
  Description?: string;
  ResourceUrl?: string;
  IsPlaceholderUrl?: boolean;
  IconName?: string;
  SortOrder?: number;
  IsExternal?: boolean;
}

export interface IDirectoryLoadResult {
  categories: ICategory[];
  applications: IApplication[];
  fromSharePoint: boolean;
  error?: string;
}

export class ApplicationService {
  private readonly _sp: SharePointService;

  constructor(spService: SharePointService) {
    this._sp = spService;
  }

  public async loadDirectoryData(includeDisabled: boolean = false): Promise<IDirectoryLoadResult> {
    const [catResult, appResult] = await Promise.all([
      this._sp.getListItems<ISPCategoryItem>(
        SP_LIST_NAMES.CATEGORIES,
        '$select=Id,CategoryKey,Title,Description,IconName,SortOrder,IsDefaultExpanded,IsEnabled&$orderby=SortOrder asc'
      ),
      this._sp.getListItems<ISPApplicationItem>(
        SP_LIST_NAMES.APPLICATIONS,
        '$select=Id,AppKey,Title,CategoryKey,AppUrl,IsPendingUrl,PendingNote,Description,IconName,LogoUrl,SortOrder,IsEnabled,IsExternal&$orderby=SortOrder asc'
      )
    ]);

    if (catResult.listMissing || appResult.listMissing || catResult.items.length === 0 || appResult.items.length === 0) {
      const categories = DEFAULT_CATEGORIES.filter((c) => includeDisabled || c.isEnabled);
      const applications = DEFAULT_APPLICATIONS.filter(
        (a) => (includeDisabled || a.isEnabled) && a.name.toLowerCase() !== 'asana'
      );
      return {
        categories,
        applications,
        fromSharePoint: false,
        error: catResult.error || appResult.error
      };
    }

    const categories: ICategory[] = catResult.items
      .map((item) => ({
        id: item.CategoryKey || `cat-${item.Id}`,
        spItemId: item.Id,
        name: item.Title,
        description: item.Description,
        iconName: item.IconName || 'AppIconDefault',
        sortOrder: item.SortOrder ?? 99,
        isDefaultExpanded: Boolean(item.IsDefaultExpanded),
        isEnabled: item.IsEnabled !== false
      }))
      .filter((c) => includeDisabled || c.isEnabled)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const applications: IApplication[] = appResult.items
      .map((item) => ({
        id: item.AppKey || `app-${item.Id}`,
        spItemId: item.Id,
        name: item.Title,
        categoryId: item.CategoryKey,
        url: item.AppUrl || '',
        isPendingUrl: Boolean(item.IsPendingUrl),
        pendingNote: item.PendingNote,
        description: item.Description,
        iconName: item.IconName || 'Globe',
        logoUrl: item.LogoUrl,
        sortOrder: item.SortOrder ?? 99,
        isEnabled: item.IsEnabled !== false,
        isExternal: item.IsExternal !== false
      }))
      .filter((a) => (includeDisabled || a.isEnabled) && a.name.toLowerCase() !== 'asana')
      .sort((a, b) => a.sortOrder - b.sortOrder);

    return {
      categories,
      applications,
      fromSharePoint: true
    };
  }

  public async saveCategory(category: ICategory): Promise<void> {
    const payload = {
      Title: category.name,
      CategoryKey: category.id,
      Description: category.description || '',
      IconName: category.iconName,
      SortOrder: category.sortOrder,
      IsDefaultExpanded: category.isDefaultExpanded,
      IsEnabled: category.isEnabled
    };

    if (category.spItemId) {
      await this._sp.updateListItem(SP_LIST_NAMES.CATEGORIES, category.spItemId, payload);
    } else {
      await this._sp.addListItem(SP_LIST_NAMES.CATEGORIES, payload);
    }
  }

  public async saveApplication(app: IApplication): Promise<void> {
    if (app.name.trim().toLowerCase() === 'asana') {
      throw new Error('Asana is not permitted in the B&E Home Care application directory. Use Jira instead.');
    }

    const payload = {
      Title: app.name,
      AppKey: app.id,
      CategoryKey: app.categoryId,
      AppUrl: app.url || '',
      IsPendingUrl: Boolean(app.isPendingUrl),
      PendingNote: app.pendingNote || '',
      Description: app.description || '',
      IconName: app.iconName,
      LogoUrl: app.logoUrl || '',
      SortOrder: app.sortOrder,
      IsEnabled: app.isEnabled,
      IsExternal: app.isExternal
    };

    if (app.spItemId) {
      await this._sp.updateListItem(SP_LIST_NAMES.APPLICATIONS, app.spItemId, payload);
    } else {
      await this._sp.addListItem(SP_LIST_NAMES.APPLICATIONS, payload);
    }
  }

  public async loadEmployeeResources(): Promise<{ resources: IEmployeeResourceLink[]; fromSharePoint: boolean }> {
    const result = await this._sp.getListItems<ISPResourceItem>(
      SP_LIST_NAMES.RESOURCES,
      '$select=Id,ResourceKey,Title,Description,ResourceUrl,IsPlaceholderUrl,IconName,SortOrder,IsExternal&$orderby=SortOrder asc'
    );

    if (result.listMissing || result.items.length === 0) {
      return { resources: DEFAULT_EMPLOYEE_RESOURCES, fromSharePoint: false };
    }

    const resources: IEmployeeResourceLink[] = result.items.map((item) => ({
      id: `sp-res-${item.Id}`,
      spItemId: item.Id,
      key: item.ResourceKey,
      title: item.Title,
      description: item.Description || '',
      url: item.ResourceUrl || '',
      isPlaceholderUrl: Boolean(item.IsPlaceholderUrl) || !item.ResourceUrl,
      iconName: item.IconName || 'Link',
      sortOrder: item.SortOrder ?? 99,
      isExternal: Boolean(item.IsExternal)
    }));

    return { resources, fromSharePoint: true };
  }

  public async saveEmployeeResource(resource: IEmployeeResourceLink): Promise<void> {
    const payload = {
      Title: resource.title,
      ResourceKey: resource.key,
      Description: resource.description,
      ResourceUrl: resource.url || '',
      IsPlaceholderUrl: resource.isPlaceholderUrl,
      IconName: resource.iconName,
      SortOrder: resource.sortOrder,
      IsExternal: resource.isExternal
    };

    if (resource.spItemId) {
      await this._sp.updateListItem(SP_LIST_NAMES.RESOURCES, resource.spItemId, payload);
    } else {
      await this._sp.addListItem(SP_LIST_NAMES.RESOURCES, payload);
    }
  }
}
