export type RoleGroupName =
  | 'Office Staff'
  | 'Virtual Assistants'
  | 'Intake'
  | 'Scheduling'
  | 'HR'
  | 'Billing'
  | 'Marketing'
  | 'Management'
  | 'IT'
  | 'ACMA Staff';

export const ALL_ROLE_GROUPS: RoleGroupName[] = [
  'Office Staff',
  'Virtual Assistants',
  'Intake',
  'Scheduling',
  'HR',
  'Billing',
  'Marketing',
  'Management',
  'IT',
  'ACMA Staff'
];

export interface IEmployeeContext {
  displayName: string;
  email: string;
  loginName: string;
  isSiteAdmin: boolean;
  sharePointGroups: string[];
  roles: RoleGroupName[];
}

export interface IRoleMapping {
  id: string;
  spItemId?: number;
  roleName: RoleGroupName;
  allowedCategoryIds: string[];
  allowedResourceKeys: string[];
  canAccessClientOnboarding: boolean;
  canAccessCaregiverOnboarding: boolean;
  isAdminRole: boolean;
}
