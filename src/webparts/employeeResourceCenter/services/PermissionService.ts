import { DEFAULT_ROLE_MAPPINGS } from '../data/defaultApplications';
import {
  ALL_ROLE_GROUPS,
  IEmployeeContext,
  IRoleMapping,
  RoleGroupName
} from '../models/Employee';
import { SharePointService, SP_LIST_NAMES } from './SharePointService';

interface ISPRoleMappingItem {
  Id: number;
  Title: string;
  AllowedCategoryIds?: string;
  AllowedResourceKeys?: string;
  CanAccessClientOnboarding?: boolean;
  CanAccessCaregiverOnboarding?: boolean;
  IsAdminRole?: boolean;
}

export class PermissionService {
  private readonly _sp: SharePointService;

  constructor(spService: SharePointService) {
    this._sp = spService;
  }

  public async getEmployeeContext(): Promise<IEmployeeContext> {
    const user = this._sp.context.pageContext.user;
    const { isSiteAdmin, groups } = await this._sp.getCurrentUserGroups();

    const matchedRoles = this._resolveRolesFromGroups(groups, isSiteAdmin);

    return {
      displayName: user.displayName || 'Employee',
      email: user.email || user.loginName || '',
      loginName: user.loginName || user.email || 'anonymous',
      isSiteAdmin,
      sharePointGroups: groups,
      roles: matchedRoles
    };
  }

  private _resolveRolesFromGroups(groups: string[], isSiteAdmin: boolean): RoleGroupName[] {
    const normalizedGroups = groups.map((g) => g.trim().toLowerCase());
    const matched: RoleGroupName[] = [];

    for (const role of ALL_ROLE_GROUPS) {
      const roleLower = role.toLowerCase();
      const hasGroup = normalizedGroups.some(
        (g) => g === roleLower || g === `erc - ${roleLower}` || g === `erc ${roleLower}` || g.includes(roleLower)
      );
      if (hasGroup) {
        matched.push(role);
      }
    }

    if (isSiteAdmin && matched.indexOf('IT') === -1) {
      matched.push('IT');
    }

    if (matched.length === 0) {
      matched.push('Office Staff');
    }

    return matched;
  }

  public async getRoleMappings(): Promise<{ mappings: IRoleMapping[]; fromSharePoint: boolean }> {
    const result = await this._sp.getListItems<ISPRoleMappingItem>(
      SP_LIST_NAMES.ROLE_MAPPINGS,
      '$select=Id,Title,AllowedCategoryIds,AllowedResourceKeys,CanAccessClientOnboarding,CanAccessCaregiverOnboarding,IsAdminRole'
    );

    if (result.listMissing || result.items.length === 0) {
      return { mappings: DEFAULT_ROLE_MAPPINGS, fromSharePoint: false };
    }

    const mappings: IRoleMapping[] = result.items.map((item) => ({
      id: `sp-role-${item.Id}`,
      spItemId: item.Id,
      roleName: item.Title as RoleGroupName,
      allowedCategoryIds: this._parseCommaList(item.AllowedCategoryIds),
      allowedResourceKeys: this._parseCommaList(item.AllowedResourceKeys),
      canAccessClientOnboarding: Boolean(item.CanAccessClientOnboarding),
      canAccessCaregiverOnboarding: Boolean(item.CanAccessCaregiverOnboarding),
      isAdminRole: Boolean(item.IsAdminRole)
    }));

    return { mappings, fromSharePoint: true };
  }

  public async saveRoleMapping(mapping: IRoleMapping): Promise<void> {
    const payload = {
      Title: mapping.roleName,
      AllowedCategoryIds: mapping.allowedCategoryIds.join(','),
      AllowedResourceKeys: mapping.allowedResourceKeys.join(','),
      CanAccessClientOnboarding: mapping.canAccessClientOnboarding,
      CanAccessCaregiverOnboarding: mapping.canAccessCaregiverOnboarding,
      IsAdminRole: mapping.isAdminRole
    };

    if (mapping.spItemId) {
      await this._sp.updateListItem(SP_LIST_NAMES.ROLE_MAPPINGS, mapping.spItemId, payload);
    } else {
      await this._sp.addListItem(SP_LIST_NAMES.ROLE_MAPPINGS, payload);
    }
  }

  public canUserAdminister(employee: IEmployeeContext, mappings: IRoleMapping[]): boolean {
    if (employee.isSiteAdmin) {
      return true;
    }
    return mappings.some((m) => m.isAdminRole && employee.roles.indexOf(m.roleName) !== -1);
  }

  public getAllowedCategoryIds(employee: IEmployeeContext, mappings: IRoleMapping[]): Set<string> {
    const allowed = new Set<string>();
    if (employee.isSiteAdmin) {
      for (const m of mappings) {
        for (const catId of m.allowedCategoryIds) {
          allowed.add(catId);
        }
      }
      return allowed;
    }
    for (const mapping of mappings) {
      if (employee.roles.indexOf(mapping.roleName) !== -1) {
        for (const catId of mapping.allowedCategoryIds) {
          allowed.add(catId);
        }
      }
    }
    return allowed;
  }

  private _parseCommaList(value?: string): string[] {
    if (!value) {
      return [];
    }
    return value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
}
