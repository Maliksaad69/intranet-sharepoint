import type { IApplication } from '../models/Application';
import type { ICategory } from '../models/Category';
import type { IRoleMapping } from '../models/Employee';

export const DEFAULT_CATEGORIES: ICategory[] = [
  {
    id: 'daily-operations',
    name: 'Daily Operations & Communication',
    description: 'Core daily scheduling, email, collaboration, telephony, and task management tools.',
    iconName: 'WorkforceManagement',
    sortOrder: 1,
    isDefaultExpanded: true,
    isEnabled: true
  },
  {
    id: 'hr-payroll-accounting',
    name: 'HR, Payroll & Accounting',
    description: 'Human resources, payroll processing, earned wage access, and accounting platforms.',
    iconName: 'Money',
    sortOrder: 2,
    isDefaultExpanded: false,
    isEnabled: true
  },
  {
    id: 'insurance-payer-portals',
    name: 'Insurance & Payer Portals',
    description: 'Veterans Affairs, Medicaid, Medicare, and commercial payer portals.',
    iconName: 'Health',
    sortOrder: 3,
    isDefaultExpanded: false,
    isEnabled: true
  },
  {
    id: 'compliance-regulatory',
    name: 'Compliance & Regulatory',
    description: 'State licensing, background screening, tax, and federal compliance portals.',
    iconName: 'Shield',
    sortOrder: 4,
    isDefaultExpanded: false,
    isEnabled: true
  },
  {
    id: 'marketing-it-admin',
    name: 'Marketing & IT Administration',
    description: 'Domain, digital marketing, social media, and Microsoft 365 administration.',
    iconName: 'Settings',
    sortOrder: 5,
    isDefaultExpanded: false,
    isEnabled: true
  },
  {
    id: 'acma-medical-transport',
    name: 'ACMA Medical Transport',
    description: 'Medical transportation dispatch and fleet operations.',
    iconName: 'Car',
    sortOrder: 6,
    isDefaultExpanded: false,
    isEnabled: true
  }
];

export const DEFAULT_APPLICATIONS: IApplication[] = [
  // Category 1: Daily Operations & Communication
  {
    id: 'swyftops',
    name: 'SwyftOps',
    categoryId: 'daily-operations',
    url: 'https://swyftops.com/',
    iconName: 'CalendarWorkWeek',
    description: 'Home care scheduling and operations platform',
    sortOrder: 1,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'beconvert',
    name: 'beConvert',
    categoryId: 'daily-operations',
    url: 'https://app.gohighlevel.com/',
    pendingNote: 'Company-branded URL pending confirmation',
    iconName: 'FunnelChart',
    description: 'CRM and client conversion platform',
    sortOrder: 2,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'outlook',
    name: 'Outlook',
    categoryId: 'daily-operations',
    url: 'https://outlook.office.com/',
    iconName: 'OutlookLogo',
    description: 'Company email and calendar',
    sortOrder: 3,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'microsoft-365',
    name: 'Microsoft 365',
    categoryId: 'daily-operations',
    url: 'https://www.microsoft365.com/',
    iconName: 'OfficeLogo',
    description: 'Microsoft 365 apps and workspace',
    sortOrder: 4,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'microsoft-teams',
    name: 'Microsoft Teams',
    categoryId: 'daily-operations',
    url: 'https://teams.microsoft.com/',
    iconName: 'TeamsLogo',
    description: 'Team chat, calls, and meetings',
    sortOrder: 5,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'onedrive',
    name: 'OneDrive',
    categoryId: 'daily-operations',
    url: 'https://onedrive.com/',
    iconName: 'OneDriveLogo',
    description: 'Personal and shared cloud file storage',
    sortOrder: 6,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    categoryId: 'daily-operations',
    url: 'https://www.dropbox.com/login',
    iconName: 'CloudDownload',
    description: 'External document sharing and storage',
    sortOrder: 7,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'sharepoint',
    name: 'SharePoint',
    categoryId: 'daily-operations',
    url: 'https://www.microsoft365.com/',
    iconName: 'SharepointLogo',
    description: 'Company intranet and document libraries',
    sortOrder: 8,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'ooma-office',
    name: 'Ooma Office',
    categoryId: 'daily-operations',
    url: 'https://office.ooma.com/',
    iconName: 'Phone',
    description: 'Business phone system',
    sortOrder: 9,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'quo',
    name: 'Quo',
    categoryId: 'daily-operations',
    url: 'https://app.quo.com/',
    iconName: 'ChatInviteFriend',
    description: 'Business messaging and calling',
    sortOrder: 10,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'jira',
    name: 'Jira',
    categoryId: 'daily-operations',
    url: 'https://id.atlassian.com/',
    iconName: 'TaskManager',
    description: 'Task management and IT support tickets',
    sortOrder: 11,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'doxy-me',
    name: 'Doxy.me',
    categoryId: 'daily-operations',
    url: 'https://doxy.me/sign-in',
    iconName: 'Video',
    description: 'HIPAA-compliant telehealth and virtual visits',
    sortOrder: 12,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'zoom',
    name: 'Zoom',
    categoryId: 'daily-operations',
    url: 'https://zoom.us/signin',
    iconName: 'VideoSolid',
    description: 'Video conferencing and training sessions',
    sortOrder: 13,
    isEnabled: true,
    isExternal: true
  },

  // Category 2: HR, Payroll & Accounting
  {
    id: 'viventium',
    name: 'Viventium',
    categoryId: 'hr-payroll-accounting',
    url: 'https://hcm.viventium.com/',
    iconName: 'People',
    description: 'HR, payroll, and employee self-service',
    sortOrder: 1,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'adp-workforce-now',
    name: 'ADP Workforce Now',
    categoryId: 'hr-payroll-accounting',
    url: 'https://workforcenow.adp.com/',
    iconName: 'PaymentCard',
    description: 'Workforce management and payroll records',
    sortOrder: 2,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'tapcheck',
    name: 'Tapcheck',
    categoryId: 'hr-payroll-accounting',
    url: 'https://www.tapcheck.com/',
    iconName: 'CircleDollar',
    description: 'On-demand earned wage access',
    sortOrder: 3,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'quickbooks-online',
    name: 'QuickBooks Online',
    categoryId: 'hr-payroll-accounting',
    url: 'https://qbo.intuit.com/',
    iconName: 'Calculator',
    description: 'Accounting and financial management',
    sortOrder: 4,
    isEnabled: true,
    isExternal: true
  },

  // Category 3: Insurance & Payer Portals (VA resources first)
  {
    id: 'va-healthshare-referral-manager',
    name: 'VA HealthShare Referral Manager',
    categoryId: 'insurance-payer-portals',
    url: 'https://vacommunitycare.dynamics365portals.us/',
    iconName: 'Medical',
    description: 'VA Community Care referral management',
    sortOrder: 1,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'va-community-care',
    name: 'VA Community Care',
    categoryId: 'insurance-payer-portals',
    url: 'https://www.va.gov/COMMUNITYCARE/',
    iconName: 'Heart',
    description: 'U.S. Department of Veterans Affairs Community Care',
    sortOrder: 2,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'optum-va-community-care',
    name: 'Optum VA Community Care',
    categoryId: 'insurance-payer-portals',
    url: 'https://vacommunitycare.com/',
    iconName: 'Hospital',
    description: 'Optum VA Community Care Network portal',
    sortOrder: 3,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'availity',
    name: 'Availity',
    categoryId: 'insurance-payer-portals',
    url: 'https://apps.availity.com/',
    iconName: 'Health',
    description: 'Multi-payer eligibility and claims portal',
    sortOrder: 4,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'unitedhealthcare',
    name: 'UnitedHealthcare',
    categoryId: 'insurance-payer-portals',
    url: 'https://www.uhcprovider.com/',
    iconName: 'ShieldSolid',
    description: 'UnitedHealthcare provider portal',
    sortOrder: 5,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'humana',
    name: 'Humana',
    categoryId: 'insurance-payer-portals',
    url: 'https://www.humana.com/provider',
    iconName: 'ClipboardList',
    description: 'Humana provider resources and portal',
    sortOrder: 6,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'sunshine-health',
    name: 'Sunshine Health',
    categoryId: 'insurance-payer-portals',
    url: 'https://www.sunshinehealth.com/providers.html',
    iconName: 'Sunny',
    description: 'Sunshine Health provider portal',
    sortOrder: 7,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'florida-medicaid',
    name: 'Florida Medicaid',
    categoryId: 'insurance-payer-portals',
    url: 'https://portal.flmmis.com/',
    iconName: 'Bank',
    description: 'Florida Medicaid Web Portal (FLMMIS)',
    sortOrder: 8,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'carescout',
    name: 'CareScout',
    categoryId: 'insurance-payer-portals',
    url: 'https://www.carescout.com/',
    iconName: 'SearchAndApps',
    description: 'Long-term care network and assessments',
    sortOrder: 9,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'coastal-care',
    name: 'Coastal Care',
    categoryId: 'insurance-payer-portals',
    url: '',
    isPendingUrl: true,
    pendingNote: 'URL pending company confirmation',
    iconName: 'Clock',
    description: 'Coastal Care payer portal (URL pending confirmation)',
    sortOrder: 10,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'apd-florida',
    name: 'APD Florida',
    categoryId: 'insurance-payer-portals',
    url: 'https://apd.myflorida.com/',
    iconName: 'Family',
    description: 'Florida Agency for Persons with Disabilities',
    sortOrder: 11,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'medicare-guide',
    name: 'Medicare GUIDE',
    categoryId: 'insurance-payer-portals',
    url: 'https://www.cms.gov/priorities/innovation/innovation-models/guide',
    iconName: 'Library',
    description: 'CMS Guiding an Improved Dementia Experience model',
    sortOrder: 12,
    isEnabled: true,
    isExternal: true
  },

  // Category 4: Compliance & Regulatory
  {
    id: 'ahca',
    name: 'AHCA',
    categoryId: 'compliance-regulatory',
    url: 'https://ahca.myflorida.com/',
    iconName: 'Certificate',
    description: 'Florida Agency for Health Care Administration',
    sortOrder: 1,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'ahca-background-screening',
    name: 'AHCA Background Screening',
    categoryId: 'compliance-regulatory',
    url: 'https://apps.ahca.myflorida.com/SingleSignOnPortal/',
    iconName: 'Permissions',
    description: 'AHCA Clearinghouse background screening portal',
    sortOrder: 2,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'e-verify',
    name: 'E-Verify',
    categoryId: 'compliance-regulatory',
    url: 'https://www.e-verify.gov/',
    iconName: 'VerifiedBrand',
    description: 'Employment eligibility verification',
    sortOrder: 3,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'florida-dept-revenue',
    name: 'Florida Department of Revenue',
    categoryId: 'compliance-regulatory',
    url: 'https://floridarevenue.com/',
    iconName: 'AccountManagement',
    description: 'State tax and employer filings',
    sortOrder: 4,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'nppes',
    name: 'NPPES',
    categoryId: 'compliance-regulatory',
    url: 'https://nppes.cms.hhs.gov/',
    iconName: 'ContactCard',
    description: 'National Plan and Provider Enumeration System (NPI)',
    sortOrder: 5,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'sunbiz',
    name: 'Sunbiz',
    categoryId: 'compliance-regulatory',
    url: 'https://sunbiz.org/',
    iconName: 'CityNext',
    description: 'Florida Division of Corporations',
    sortOrder: 6,
    isEnabled: true,
    isExternal: true
  },

  // Category 5: Marketing & IT Administration
  {
    id: 'godaddy',
    name: 'GoDaddy',
    categoryId: 'marketing-it-admin',
    url: 'https://account.godaddy.com/',
    iconName: 'Globe',
    description: 'Domain and DNS administration',
    sortOrder: 1,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    categoryId: 'marketing-it-admin',
    url: 'https://ads.google.com/',
    iconName: 'BarChart4',
    description: 'Search and display advertising campaigns',
    sortOrder: 2,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'google-business-profile',
    name: 'Google Business Profile',
    categoryId: 'marketing-it-admin',
    url: 'https://business.google.com/',
    iconName: 'MapPin',
    description: 'Local search listing and reviews',
    sortOrder: 3,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'meta-business-suite',
    name: 'Meta Business Suite',
    categoryId: 'marketing-it-admin',
    url: 'https://business.facebook.com/',
    iconName: 'Share',
    description: 'Facebook and Instagram business administration',
    sortOrder: 4,
    isEnabled: true,
    isExternal: true
  },
  {
    id: 'microsoft-365-admin',
    name: 'Microsoft 365 Admin',
    categoryId: 'marketing-it-admin',
    url: 'https://admin.microsoft.com/',
    iconName: 'Admin',
    description: 'Microsoft 365 tenant and user administration',
    sortOrder: 5,
    isEnabled: true,
    isExternal: true
  },

  // Category 6: ACMA Medical Transport
  {
    id: 'hibambi',
    name: 'HiBambi',
    categoryId: 'acma-medical-transport',
    url: 'https://hibambi.com/',
    iconName: 'Car',
    description: 'ACMA Medical Transport dispatch and routing',
    sortOrder: 1,
    isEnabled: true,
    isExternal: true
  }
];

export const DEFAULT_ROLE_MAPPINGS: IRoleMapping[] = [
  {
    id: 'role-office-staff',
    roleName: 'Office Staff',
    allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'insurance-payer-portals', 'compliance-regulatory'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: true,
    canAccessCaregiverOnboarding: true,
    isAdminRole: false
  },
  {
    id: 'role-virtual-assistants',
    roleName: 'Virtual Assistants',
    allowedCategoryIds: ['daily-operations', 'insurance-payer-portals'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: true,
    canAccessCaregiverOnboarding: false,
    isAdminRole: false
  },
  {
    id: 'role-intake',
    roleName: 'Intake',
    allowedCategoryIds: ['daily-operations', 'insurance-payer-portals', 'compliance-regulatory'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: true,
    canAccessCaregiverOnboarding: false,
    isAdminRole: false
  },
  {
    id: 'role-scheduling',
    roleName: 'Scheduling',
    allowedCategoryIds: ['daily-operations', 'insurance-payer-portals'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: true,
    canAccessCaregiverOnboarding: true,
    isAdminRole: false
  },
  {
    id: 'role-hr',
    roleName: 'HR',
    allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'compliance-regulatory'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: false,
    canAccessCaregiverOnboarding: true,
    isAdminRole: false
  },
  {
    id: 'role-billing',
    roleName: 'Billing',
    allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'insurance-payer-portals', 'compliance-regulatory'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: true,
    canAccessCaregiverOnboarding: false,
    isAdminRole: false
  },
  {
    id: 'role-marketing',
    roleName: 'Marketing',
    allowedCategoryIds: ['daily-operations', 'marketing-it-admin'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: false,
    canAccessCaregiverOnboarding: false,
    isAdminRole: false
  },
  {
    id: 'role-management',
    roleName: 'Management',
    allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'insurance-payer-portals', 'compliance-regulatory', 'marketing-it-admin', 'acma-medical-transport'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: true,
    canAccessCaregiverOnboarding: true,
    isAdminRole: true
  },
  {
    id: 'role-it',
    roleName: 'IT',
    allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'insurance-payer-portals', 'compliance-regulatory', 'marketing-it-admin', 'acma-medical-transport'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: true,
    canAccessCaregiverOnboarding: true,
    isAdminRole: true
  },
  {
    id: 'role-acma-staff',
    roleName: 'ACMA Staff',
    allowedCategoryIds: ['daily-operations', 'acma-medical-transport'],
    allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'],
    canAccessClientOnboarding: false,
    canAccessCaregiverOnboarding: false,
    isAdminRole: false
  }
];
