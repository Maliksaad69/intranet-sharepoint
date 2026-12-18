import { WebPartContext } from '@microsoft/sp-webpart-base';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

export interface IListQueryResult<T> {
  items: T[];
  listMissing: boolean;
  accessDenied: boolean;
  error?: string;
}

export interface IProvisioningItemStatus {
  name: string;
  type: 'List' | 'Library';
  exists: boolean;
  itemCount?: number;
}

export const SP_LIST_NAMES = {
  CATEGORIES: 'ERCCategories',
  APPLICATIONS: 'ERCApplications',
  FAVORITES: 'ERCFavorites',
  ANNOUNCEMENTS: 'ERCAnnouncements',
  ROLE_MAPPINGS: 'ERCRoleMappings',
  CULTURE_CONTENT: 'ERCCultureContent',
  RESOURCES: 'ERCResources'
} as const;

export const SP_LIBRARY_NAMES = {
  CLIENT_ONBOARDING: 'ClientOnboardingTemplates',
  CAREGIVER_ONBOARDING: 'CaregiverOnboardingTemplates',
  EMPLOYEE_POLICIES: 'EmployeePolicies'
} as const;

export class SharePointService {
  private readonly _context: WebPartContext;

  constructor(context: WebPartContext) {
    this._context = context;
  }

  public get webUrl(): string {
    return this._context.pageContext.web.absoluteUrl;
  }

  public get context(): WebPartContext {
    return this._context;
  }

  public async getListItems<T>(
    listTitle: string,
    queryParams: string = ''
  ): Promise<IListQueryResult<T>> {
    const querySuffix = queryParams ? (queryParams.startsWith('?') ? queryParams : `?${queryParams}`) : '';
    const url = `${this.webUrl}/_api/web/lists/getbytitle('${encodeURIComponent(listTitle)}')/items${querySuffix}`;

    try {
      const response: SPHttpClientResponse = await this._context.spHttpClient.get(
        url,
        SPHttpClient.configurations.v1
      );

      if (response.status === 404) {
        return { items: [], listMissing: true, accessDenied: false };
      }

      if (response.status === 401 || response.status === 403) {
        return {
          items: [],
          listMissing: false,
          accessDenied: true,
          error: 'You do not have permission to access this SharePoint resource.'
        };
      }

      if (!response.ok) {
        const text = await response.text();
        return {
          items: [],
          listMissing: false,
          accessDenied: false,
          error: `SharePoint request failed (${response.status}): ${text}`
        };
      }

      const data = (await response.json()) as { value?: T[] };
      return {
        items: data.value || [],
        listMissing: false,
        accessDenied: false
      };
    } catch (err) {
      return {
        items: [],
        listMissing: true,
        accessDenied: false,
        error: err instanceof Error ? err.message : 'Unable to reach SharePoint REST API.'
      };
    }
  }

  public async addListItem<T>(
    listTitle: string,
    payload: Record<string, unknown>
  ): Promise<T> {
    const url = `${this.webUrl}/_api/web/lists/getbytitle('${encodeURIComponent(listTitle)}')/items`;
    const response: SPHttpClientResponse = await this._context.spHttpClient.post(
      url,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: 'application/json;odata=nometadata',
          'Content-type': 'application/json;odata=nometadata',
          'odata-version': ''
        },
        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Failed to create item in ${listTitle} (${response.status}): ${text}`);
    }

    return (await response.json()) as T;
  }

  public async updateListItem(
    listTitle: string,
    itemId: number,
    payload: Record<string, unknown>
  ): Promise<void> {
    const url = `${this.webUrl}/_api/web/lists/getbytitle('${encodeURIComponent(listTitle)}')/items(${itemId})`;
    const response: SPHttpClientResponse = await this._context.spHttpClient.post(
      url,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: 'application/json;odata=nometadata',
          'Content-type': 'application/json;odata=nometadata',
          'odata-version': '',
          'IF-MATCH': '*',
          'X-HTTP-Method': 'MERGE'
        },
        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Failed to update item ${itemId} in ${listTitle} (${response.status}): ${text}`);
    }
  }

  public async deleteListItem(listTitle: string, itemId: number): Promise<void> {
    const url = `${this.webUrl}/_api/web/lists/getbytitle('${encodeURIComponent(listTitle)}')/items(${itemId})`;
    const response: SPHttpClientResponse = await this._context.spHttpClient.post(
      url,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: 'application/json;odata=nometadata',
          'IF-MATCH': '*',
          'X-HTTP-Method': 'DELETE'
        }
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Failed to delete item ${itemId} in ${listTitle} (${response.status}): ${text}`);
    }
  }

  public async uploadFileToLibrary(
    libraryTitle: string,
    file: File,
    metadata: Record<string, unknown>
  ): Promise<void> {
    const safeFileName = encodeURIComponent(file.name);
    const uploadUrl = `${this.webUrl}/_api/web/lists/getbytitle('${encodeURIComponent(libraryTitle)}')/RootFolder/Files/add(url='${safeFileName}',overwrite=true)?$expand=ListItemAllFields`;
    const buffer = await file.arrayBuffer();

    const uploadResponse: SPHttpClientResponse = await this._context.spHttpClient.post(
      uploadUrl,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: 'application/json;odata=nometadata'
        },
        body: buffer
      }
    );

    if (!uploadResponse.ok) {
      const text = await uploadResponse.text();
      throw new Error(`Failed to upload file to ${libraryTitle} (${uploadResponse.status}): ${text}`);
    }

    const uploaded = (await uploadResponse.json()) as {
      ListItemAllFields?: { Id?: number };
    };

    const itemId = uploaded?.ListItemAllFields?.Id;
    if (itemId && Object.keys(metadata).length > 0) {
      await this.updateListItem(libraryTitle, itemId, metadata);
    }
  }

  public async checkListExists(title: string): Promise<{ exists: boolean; itemCount?: number }> {
    const url = `${this.webUrl}/_api/web/lists/getbytitle('${encodeURIComponent(title)}')?$select=Id,ItemCount`;
    try {
      const response = await this._context.spHttpClient.get(url, SPHttpClient.configurations.v1);
      if (!response.ok) {
        return { exists: false };
      }
      const data = (await response.json()) as { ItemCount?: number };
      return { exists: true, itemCount: data.ItemCount };
    } catch {
      return { exists: false };
    }
  }

  public async checkProvisioningStatus(): Promise<IProvisioningItemStatus[]> {
    const targets: Array<{ name: string; type: 'List' | 'Library' }> = [
      { name: SP_LIST_NAMES.CATEGORIES, type: 'List' },
      { name: SP_LIST_NAMES.APPLICATIONS, type: 'List' },
      { name: SP_LIST_NAMES.FAVORITES, type: 'List' },
      { name: SP_LIST_NAMES.ANNOUNCEMENTS, type: 'List' },
      { name: SP_LIST_NAMES.ROLE_MAPPINGS, type: 'List' },
      { name: SP_LIST_NAMES.CULTURE_CONTENT, type: 'List' },
      { name: SP_LIST_NAMES.RESOURCES, type: 'List' },
      { name: SP_LIBRARY_NAMES.CLIENT_ONBOARDING, type: 'Library' },
      { name: SP_LIBRARY_NAMES.CAREGIVER_ONBOARDING, type: 'Library' },
      { name: SP_LIBRARY_NAMES.EMPLOYEE_POLICIES, type: 'Library' }
    ];

    const results = await Promise.all(
      targets.map(async (target) => {
        const status = await this.checkListExists(target.name);
        return {
          name: target.name,
          type: target.type,
          exists: status.exists,
          itemCount: status.itemCount
        };
      })
    );

    return results;
  }

  public async getCurrentUserGroups(): Promise<{ isSiteAdmin: boolean; groups: string[] }> {
    const url = `${this.webUrl}/_api/web/currentuser?$select=IsSiteAdmin,LoginName,Email,Title&$expand=Groups`;
    try {
      const response = await this._context.spHttpClient.get(url, SPHttpClient.configurations.v1);
      if (!response.ok) {
        return {
          isSiteAdmin: Boolean(this._context.pageContext.legacyPageContext?.isSiteAdmin),
          groups: []
        };
      }
      const data = (await response.json()) as {
        IsSiteAdmin?: boolean;
        Groups?: Array<{ Title: string }>;
      };
      return {
        isSiteAdmin: Boolean(data.IsSiteAdmin || this._context.pageContext.legacyPageContext?.isSiteAdmin),
        groups: (data.Groups || []).map((g) => g.Title)
      };
    } catch {
      return {
        isSiteAdmin: Boolean(this._context.pageContext.legacyPageContext?.isSiteAdmin),
        groups: []
      };
    }
  }
}
