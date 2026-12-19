export const SEED_CATEGORIES = [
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

export const SEED_APPLICATIONS = [
  { id: 'swyftops', name: 'SwyftOps', categoryId: 'daily-operations', url: 'https://swyftops.com/', iconName: 'CalendarWorkWeek', description: 'Home care scheduling and operations platform', sortOrder: 1, isEnabled: true, isExternal: true },
  { id: 'beconvert', name: 'beConvert', categoryId: 'daily-operations', url: 'https://app.gohighlevel.com/', pendingNote: 'Company-branded URL pending confirmation', iconName: 'FunnelChart', description: 'CRM and client conversion platform', sortOrder: 2, isEnabled: true, isExternal: true },
  { id: 'outlook', name: 'Outlook', categoryId: 'daily-operations', url: 'https://outlook.office.com/', iconName: 'OutlookLogo', description: 'Company email and calendar', sortOrder: 3, isEnabled: true, isExternal: true },
  { id: 'microsoft-365', name: 'Microsoft 365', categoryId: 'daily-operations', url: 'https://www.microsoft365.com/', iconName: 'OfficeLogo', description: 'Microsoft 365 apps and workspace', sortOrder: 4, isEnabled: true, isExternal: true },
  { id: 'microsoft-teams', name: 'Microsoft Teams', categoryId: 'daily-operations', url: 'https://teams.microsoft.com/', iconName: 'TeamsLogo', description: 'Team chat, calls, and meetings', sortOrder: 5, isEnabled: true, isExternal: true },
  { id: 'onedrive', name: 'OneDrive', categoryId: 'daily-operations', url: 'https://onedrive.com/', iconName: 'OneDriveLogo', description: 'Personal and shared cloud file storage', sortOrder: 6, isEnabled: true, isExternal: true },
  { id: 'dropbox', name: 'Dropbox', categoryId: 'daily-operations', url: 'https://www.dropbox.com/login', iconName: 'CloudDownload', description: 'External document sharing and storage', sortOrder: 7, isEnabled: true, isExternal: true },
  { id: 'sharepoint', name: 'SharePoint', categoryId: 'daily-operations', url: 'https://www.microsoft365.com/', iconName: 'SharepointLogo', description: 'Company intranet and document libraries', sortOrder: 8, isEnabled: true, isExternal: true },
  { id: 'ooma-office', name: 'Ooma Office', categoryId: 'daily-operations', url: 'https://office.ooma.com/', iconName: 'Phone', description: 'Business phone system', sortOrder: 9, isEnabled: true, isExternal: true },
  { id: 'quo', name: 'Quo', categoryId: 'daily-operations', url: 'https://app.quo.com/', iconName: 'ChatInviteFriend', description: 'Business messaging and calling', sortOrder: 10, isEnabled: true, isExternal: true },
  { id: 'jira', name: 'Jira', categoryId: 'daily-operations', url: 'https://id.atlassian.com/', iconName: 'TaskManager', description: 'Task management and IT support tickets', sortOrder: 11, isEnabled: true, isExternal: true },
  { id: 'doxy-me', name: 'Doxy.me', categoryId: 'daily-operations', url: 'https://doxy.me/sign-in', iconName: 'Video', description: 'HIPAA-compliant telehealth and virtual visits', sortOrder: 12, isEnabled: true, isExternal: true },
  { id: 'zoom', name: 'Zoom', categoryId: 'daily-operations', url: 'https://zoom.us/signin', iconName: 'VideoSolid', description: 'Video conferencing and training sessions', sortOrder: 13, isEnabled: true, isExternal: true },

  { id: 'viventium', name: 'Viventium', categoryId: 'hr-payroll-accounting', url: 'https://hcm.viventium.com/', iconName: 'People', description: 'HR, payroll, and employee self-service', sortOrder: 1, isEnabled: true, isExternal: true },
  { id: 'adp-workforce-now', name: 'ADP Workforce Now', categoryId: 'hr-payroll-accounting', url: 'https://workforcenow.adp.com/', iconName: 'PaymentCard', description: 'Workforce management and payroll records', sortOrder: 2, isEnabled: true, isExternal: true },
  { id: 'tapcheck', name: 'Tapcheck', categoryId: 'hr-payroll-accounting', url: 'https://www.tapcheck.com/', iconName: 'CircleDollar', description: 'On-demand earned wage access', sortOrder: 3, isEnabled: true, isExternal: true },
  { id: 'quickbooks-online', name: 'QuickBooks Online', categoryId: 'hr-payroll-accounting', url: 'https://qbo.intuit.com/', iconName: 'Calculator', description: 'Accounting and financial management', sortOrder: 4, isEnabled: true, isExternal: true },

  { id: 'va-healthshare-referral-manager', name: 'VA HealthShare Referral Manager', categoryId: 'insurance-payer-portals', url: 'https://vacommunitycare.dynamics365portals.us/', iconName: 'Medical', description: 'VA Community Care referral management', sortOrder: 1, isEnabled: true, isExternal: true },
  { id: 'va-community-care', name: 'VA Community Care', categoryId: 'insurance-payer-portals', url: 'https://www.va.gov/COMMUNITYCARE/', iconName: 'Heart', description: 'U.S. Department of Veterans Affairs Community Care', sortOrder: 2, isEnabled: true, isExternal: true },
  { id: 'optum-va-community-care', name: 'Optum VA Community Care', categoryId: 'insurance-payer-portals', url: 'https://vacommunitycare.com/', iconName: 'Hospital', description: 'Optum VA Community Care Network portal', sortOrder: 3, isEnabled: true, isExternal: true },
  { id: 'availity', name: 'Availity', categoryId: 'insurance-payer-portals', url: 'https://apps.availity.com/', iconName: 'Health', description: 'Multi-payer eligibility and claims portal', sortOrder: 4, isEnabled: true, isExternal: true },
  { id: 'unitedhealthcare', name: 'UnitedHealthcare', categoryId: 'insurance-payer-portals', url: 'https://www.uhcprovider.com/', iconName: 'ShieldSolid', description: 'UnitedHealthcare provider portal', sortOrder: 5, isEnabled: true, isExternal: true },
  { id: 'humana', name: 'Humana', categoryId: 'insurance-payer-portals', url: 'https://www.humana.com/provider', iconName: 'ClipboardList', description: 'Humana provider resources and portal', sortOrder: 6, isEnabled: true, isExternal: true },
  { id: 'sunshine-health', name: 'Sunshine Health', categoryId: 'insurance-payer-portals', url: 'https://www.sunshinehealth.com/providers.html', iconName: 'Sunny', description: 'Sunshine Health provider portal', sortOrder: 7, isEnabled: true, isExternal: true },
  { id: 'florida-medicaid', name: 'Florida Medicaid', categoryId: 'insurance-payer-portals', url: 'https://portal.flmmis.com/', iconName: 'Bank', description: 'Florida Medicaid Web Portal (FLMMIS)', sortOrder: 8, isEnabled: true, isExternal: true },
  { id: 'carescout', name: 'CareScout', categoryId: 'insurance-payer-portals', url: 'https://www.carescout.com/', iconName: 'SearchAndApps', description: 'Long-term care network and assessments', sortOrder: 9, isEnabled: true, isExternal: true },
  { id: 'coastal-care', name: 'Coastal Care', categoryId: 'insurance-payer-portals', url: '', isPendingUrl: true, pendingNote: 'URL pending company confirmation', iconName: 'Clock', description: 'Coastal Care payer portal (URL pending confirmation)', sortOrder: 10, isEnabled: true, isExternal: true },
  { id: 'apd-florida', name: 'APD Florida', categoryId: 'insurance-payer-portals', url: 'https://apd.myflorida.com/', iconName: 'Family', description: 'Florida Agency for Persons with Disabilities', sortOrder: 11, isEnabled: true, isExternal: true },
  { id: 'medicare-guide', name: 'Medicare GUIDE', categoryId: 'insurance-payer-portals', url: 'https://www.cms.gov/priorities/innovation/innovation-models/guide', iconName: 'Library', description: 'CMS Guiding an Improved Dementia Experience model', sortOrder: 12, isEnabled: true, isExternal: true },

  { id: 'ahca', name: 'AHCA', categoryId: 'compliance-regulatory', url: 'https://ahca.myflorida.com/', iconName: 'Certificate', description: 'Florida Agency for Health Care Administration', sortOrder: 1, isEnabled: true, isExternal: true },
  { id: 'ahca-background-screening', name: 'AHCA Background Screening', categoryId: 'compliance-regulatory', url: 'https://apps.ahca.myflorida.com/SingleSignOnPortal/', iconName: 'Permissions', description: 'AHCA Clearinghouse background screening portal', sortOrder: 2, isEnabled: true, isExternal: true },
  { id: 'e-verify', name: 'E-Verify', categoryId: 'compliance-regulatory', url: 'https://www.e-verify.gov/', iconName: 'VerifiedBrand', description: 'Employment eligibility verification', sortOrder: 3, isEnabled: true, isExternal: true },
  { id: 'florida-dept-revenue', name: 'Florida Department of Revenue', categoryId: 'compliance-regulatory', url: 'https://floridarevenue.com/', iconName: 'AccountManagement', description: 'State tax and employer filings', sortOrder: 4, isEnabled: true, isExternal: true },
  { id: 'nppes', name: 'NPPES', categoryId: 'compliance-regulatory', url: 'https://nppes.cms.hhs.gov/', iconName: 'ContactCard', description: 'National Plan and Provider Enumeration System (NPI)', sortOrder: 5, isEnabled: true, isExternal: true },
  { id: 'sunbiz', name: 'Sunbiz', categoryId: 'compliance-regulatory', url: 'https://sunbiz.org/', iconName: 'CityNext', description: 'Florida Division of Corporations', sortOrder: 6, isEnabled: true, isExternal: true },

  { id: 'godaddy', name: 'GoDaddy', categoryId: 'marketing-it-admin', url: 'https://account.godaddy.com/', iconName: 'Globe', description: 'Domain and DNS administration', sortOrder: 1, isEnabled: true, isExternal: true },
  { id: 'google-ads', name: 'Google Ads', categoryId: 'marketing-it-admin', url: 'https://ads.google.com/', iconName: 'BarChart4', description: 'Search and display advertising campaigns', sortOrder: 2, isEnabled: true, isExternal: true },
  { id: 'google-business-profile', name: 'Google Business Profile', categoryId: 'marketing-it-admin', url: 'https://business.google.com/', iconName: 'MapPin', description: 'Local search listing and reviews', sortOrder: 3, isEnabled: true, isExternal: true },
  { id: 'meta-business-suite', name: 'Meta Business Suite', categoryId: 'marketing-it-admin', url: 'https://business.facebook.com/', iconName: 'Share', description: 'Facebook and Instagram business administration', sortOrder: 4, isEnabled: true, isExternal: true },
  { id: 'microsoft-365-admin', name: 'Microsoft 365 Admin', categoryId: 'marketing-it-admin', url: 'https://admin.microsoft.com/', iconName: 'Admin', description: 'Microsoft 365 tenant and user administration', sortOrder: 5, isEnabled: true, isExternal: true },

  { id: 'hibambi', name: 'HiBambi', categoryId: 'acma-medical-transport', url: 'https://hibambi.com/', iconName: 'Car', description: 'ACMA Medical Transport dispatch and routing', sortOrder: 1, isEnabled: true, isExternal: true }
];

export const SEED_ROLES = [
  { roleName: 'Office Staff', allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'insurance-payer-portals', 'compliance-regulatory'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: true, canAccessCaregiverOnboarding: true, isAdminRole: false },
  { roleName: 'Virtual Staff', allowedCategoryIds: ['daily-operations', 'insurance-payer-portals'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: true, canAccessCaregiverOnboarding: false, isAdminRole: false },
  { roleName: 'Virtual Assistants', allowedCategoryIds: ['daily-operations', 'insurance-payer-portals'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: true, canAccessCaregiverOnboarding: false, isAdminRole: false },
  { roleName: 'Intake', allowedCategoryIds: ['daily-operations', 'insurance-payer-portals', 'compliance-regulatory'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: true, canAccessCaregiverOnboarding: false, isAdminRole: false },
  { roleName: 'Scheduling', allowedCategoryIds: ['daily-operations', 'insurance-payer-portals'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: true, canAccessCaregiverOnboarding: true, isAdminRole: false },
  { roleName: 'HR', allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'compliance-regulatory'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: false, canAccessCaregiverOnboarding: true, isAdminRole: false },
  { roleName: 'Billing', allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'insurance-payer-portals', 'compliance-regulatory'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: true, canAccessCaregiverOnboarding: false, isAdminRole: false },
  { roleName: 'Marketing', allowedCategoryIds: ['daily-operations', 'marketing-it-admin'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: false, canAccessCaregiverOnboarding: false, isAdminRole: false },
  { roleName: 'Management', allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'insurance-payer-portals', 'compliance-regulatory', 'marketing-it-admin', 'acma-medical-transport'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: true, canAccessCaregiverOnboarding: true, isAdminRole: true },
  { roleName: 'IT', allowedCategoryIds: ['daily-operations', 'hr-payroll-accounting', 'insurance-payer-portals', 'compliance-regulatory', 'marketing-it-admin', 'acma-medical-transport'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: true, canAccessCaregiverOnboarding: true, isAdminRole: true },
  { roleName: 'ACMA Staff', allowedCategoryIds: ['daily-operations', 'acma-medical-transport'], allowedResourceKeys: ['training-academy', 'policies-sops', 'employee-directory', 'forms-requests', 'it-support', 'company-calendar', 'announcements'], canAccessClientOnboarding: false, canAccessCaregiverOnboarding: false, isAdminRole: false }
];

export const SEED_CULTURE = {
  missionTitle: 'Our Mission',
  missionText: 'Our mission is to steward the life and legacy of those we treasure in the adventure of aging. Together, let’s elevate the aging experience.',
  visionTitle: 'Our Vision',
  visionText: 'To help seniors age comfortably in their own home by empowering our employees, clients, and their loved ones with compassion, compatibility, and safety.',
  coreValuesTitle: 'Our Core Values',
  coreValues: [
    { id: 'cv-1', title: 'Execute with Excellence', description: 'Delivering concierge-level, dependable care and operational precision in every client and caregiver interaction.' },
    { id: 'cv-2', title: 'Champion Communication', description: 'Communicating proactively, transparently, and respectfully across clients, families, caregivers, and office teams.' },
    { id: 'cv-3', title: 'Personal Growth', description: 'Investing in continuous learning, caregiver training, and professional development for every team member.' },
    { id: 'cv-4', title: 'Accountable Integrity', description: 'Upholding the highest ethical, regulatory, and compliance standards in everything we do.' },
    { id: 'cv-5', title: 'Eternal Impact', description: 'Making a meaningful, lasting difference in the lives and legacies of the seniors and families we serve.' }
  ],
  isPlaceholder: false
};

export const SEED_RESOURCES = [
  { key: 'training-academy', title: 'Training Academy', description: 'Caregiver orientation, infection control, dementia care, and continuing education', url: '#caregiver-onboarding', isPlaceholderUrl: false, iconName: 'Education', sortOrder: 1, isExternal: false },
  { key: 'policies-sops', title: 'Policies & SOPs', description: 'Approved company policies, clinical procedures, and compliance handbooks', url: '#client-onboarding', isPlaceholderUrl: false, iconName: 'Library', sortOrder: 2, isExternal: false },
  { key: 'employee-directory', title: 'Employee Directory', description: 'Office staff, coordinators, and leadership contact directory', url: 'https://outlook.office.com/people/', isPlaceholderUrl: false, iconName: 'ContactList', sortOrder: 3, isExternal: true },
  { key: 'forms-requests', title: 'Forms & Requests', description: 'Client intake, caregiver onboarding, and operational request forms', url: '#client-onboarding', isPlaceholderUrl: false, iconName: 'EditNote', sortOrder: 4, isExternal: false },
  { key: 'it-support', title: 'IT Support (Jira)', description: 'Submit IT helpdesk tickets and track task requests in Jira', url: 'https://id.atlassian.com/', isPlaceholderUrl: false, iconName: 'Headset', sortOrder: 5, isExternal: true },
  { key: 'company-calendar', title: 'Company Calendar', description: 'Company holidays, training dates, and team schedules in Outlook', url: 'https://outlook.office.com/calendar/', isPlaceholderUrl: false, iconName: 'Calendar', sortOrder: 6, isExternal: true },
  { key: 'announcements', title: 'Announcements', description: 'Jump to the latest company news and leadership updates', url: '#erc-announcements', isPlaceholderUrl: false, iconName: 'Megaphone', sortOrder: 7, isExternal: false }
];

export const SEED_ANNOUNCEMENTS = [
  { title: 'Welcome to the B&E Home Care Employee Resource Center', shortDescription: 'Access all daily operations tools, payer portals, compliance links, and onboarding centers from one central hub.', fullBody: 'Our new Employee Resource Center brings together SwyftOps, Microsoft 365, VA & commercial payer portals, AHCA compliance resources, and both Client and Caregiver Onboarding Centers. Pin your most-used applications to Favorites for quick daily access.', publishedDate: '2026-12-14', authorName: 'B&E Home Care Administration', isPinned: true },
  { title: 'Client & Caregiver Onboarding Centers Live', shortDescription: 'Use the Client Onboarding Center and Caregiver Recruitment & Onboarding Center to review required intake, credentialing, and activation checklists.', fullBody: 'Intake, Scheduling, HR, and Billing teams can now access structured onboarding document catalogs. Remember to never enter payment card or ACH details into ordinary forms—always use approved PCI-compliant authorization links.', publishedDate: '2026-12-14', authorName: 'Compliance & Operations', isPinned: false }
];

export const SEED_DOCUMENTS = [
  { center: 'ClientOnboarding', category: 'Intake & Referral', title: 'Intake form', requiredStatus: 'Required', version: '1.0', owner: 'Intake Team', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Intake & Referral', title: 'Referral', requiredStatus: 'Required', version: '1.0', owner: 'Intake Team', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Intake & Referral', title: 'Eligibility and authorization verification', requiredStatus: 'Required', version: '1.0', owner: 'Billing & Intake', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Intake & Referral', title: 'Emergency contacts', requiredStatus: 'Required', version: '1.0', owner: 'Intake Team', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Admission', title: 'Service agreement', requiredStatus: 'Required', version: '1.0', owner: 'Management', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Admission', title: 'Consent', requiredStatus: 'Required', version: '1.0', owner: 'Compliance', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Admission', title: 'Privacy notice and acknowledgment', requiredStatus: 'Required', version: '1.0', owner: 'Compliance', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Admission', title: 'Client rights', requiredStatus: 'Required', version: '1.0', owner: 'Compliance', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Admission', title: 'Grievance and cancellation policies', requiredStatus: 'Required', version: '1.0', owner: 'Compliance', approvalDate: '2026-12-14', sortOrder: 5, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Admission', title: 'Emergency plan', requiredStatus: 'Required', version: '1.0', owner: 'Clinical / Operations', approvalDate: '2026-12-14', sortOrder: 6, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Private Pay', title: 'Rate agreement', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Private Pay', title: 'Payment responsibility', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Private Pay', title: 'Secure ACH/card authorization', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: 'Use only approved PCI-compliant payment processor links. Do not collect payment card or ACH details in ordinary forms.' },
  { center: 'ClientOnboarding', category: 'Start of Care', title: 'RN assessment and care plan as applicable', requiredStatus: 'As Applicable', version: '1.0', owner: 'Clinical / RN', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Start of Care', title: 'Client preferences', requiredStatus: 'Required', version: '1.0', owner: 'Scheduling', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Start of Care', title: 'Caregiver introduction', requiredStatus: 'Required', version: '1.0', owner: 'Scheduling', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Start of Care', title: 'Doxy.me', requiredStatus: 'Optional', version: '1.0', owner: 'Clinical / Intake', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Start of Care', title: 'Welcome packet', requiredStatus: 'Required', version: '1.0', owner: 'Intake Team', approvalDate: '2026-12-14', sortOrder: 5, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Start of Care', title: 'Start-of-care checklist', requiredStatus: 'Required', version: '1.0', owner: 'Operations', approvalDate: '2026-12-14', sortOrder: 6, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Start of Care', title: 'Satisfaction survey', requiredStatus: 'Optional', version: '1.0', owner: 'Quality / Operations', approvalDate: '2026-12-14', sortOrder: 7, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Payer-Specific', title: 'VA', requiredStatus: 'As Applicable', version: '1.0', owner: 'VA Intake & Billing', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Payer-Specific', title: 'UnitedHealthcare', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing & Intake', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Payer-Specific', title: 'Humana', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing & Intake', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Payer-Specific', title: 'Sunshine', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing & Intake', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Payer-Specific', title: 'CareScout', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing & Intake', approvalDate: '2026-12-14', sortOrder: 5, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Payer-Specific', title: 'LTC insurance', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing', approvalDate: '2026-12-14', sortOrder: 6, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Payer-Specific', title: 'GUIDE', requiredStatus: 'As Applicable', version: '1.0', owner: 'Clinical & Billing', approvalDate: '2026-12-14', sortOrder: 7, isRetired: false, notes: '' },
  { center: 'ClientOnboarding', category: 'Payer-Specific', title: 'APD', requiredStatus: 'As Applicable', version: '1.0', owner: 'Billing & Intake', approvalDate: '2026-12-14', sortOrder: 8, isRetired: false, notes: '' },

  { center: 'CaregiverOnboarding', category: 'Application', title: 'Employment application', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Application', title: 'Job description', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Application', title: 'Interview questionnaire', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Application', title: 'References', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Application', title: 'Employment verification', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 5, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Credentials', title: 'I-9 documentation', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Credentials', title: 'W-4', requiredStatus: 'Required', version: '1.0', owner: 'HR / Payroll', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Credentials', title: 'Identification', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Credentials', title: 'CNA/HHA credentials', requiredStatus: 'As Applicable', version: '1.0', owner: 'HR / Compliance', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Credentials', title: 'Background clearance', requiredStatus: 'Required', version: '1.0', owner: 'HR / Compliance', approvalDate: '2026-12-14', sortOrder: 5, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Credentials', title: 'CPR', requiredStatus: 'Required', version: '1.0', owner: 'HR / Compliance', approvalDate: '2026-12-14', sortOrder: 6, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Credentials', title: 'Health screening', requiredStatus: 'Required', version: '1.0', owner: 'HR / Compliance', approvalDate: '2026-12-14', sortOrder: 7, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Credentials', title: 'Driving documents as applicable', requiredStatus: 'As Applicable', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 8, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Agreements', title: 'Offer letter', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Agreements', title: 'Handbook acknowledgment', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Agreements', title: 'Confidentiality', requiredStatus: 'Required', version: '1.0', owner: 'HR / Compliance', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Agreements', title: 'HIPAA', requiredStatus: 'Required', version: '1.0', owner: 'Compliance', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Agreements', title: 'Conduct', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 5, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Agreements', title: 'Attendance', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 6, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Agreements', title: 'EVV', requiredStatus: 'Required', version: '1.0', owner: 'Operations / HR', approvalDate: '2026-12-14', sortOrder: 7, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Agreements', title: 'Emergency contacts', requiredStatus: 'Required', version: '1.0', owner: 'HR', approvalDate: '2026-12-14', sortOrder: 8, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Orientation', title: 'Orientation checklist', requiredStatus: 'Required', version: '1.0', owner: 'HR / Training', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Orientation', title: 'Infection control', requiredStatus: 'Required', version: '1.0', owner: 'Clinical / Training', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Orientation', title: 'Abuse prevention', requiredStatus: 'Required', version: '1.0', owner: 'Compliance', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Orientation', title: 'Dementia', requiredStatus: 'Required', version: '1.0', owner: 'Clinical / Training', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Orientation', title: 'Client rights', requiredStatus: 'Required', version: '1.0', owner: 'Compliance', approvalDate: '2026-12-14', sortOrder: 5, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Orientation', title: 'Emergency preparedness', requiredStatus: 'Required', version: '1.0', owner: 'Operations / Compliance', approvalDate: '2026-12-14', sortOrder: 6, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Orientation', title: 'EVV', requiredStatus: 'Required', version: '1.0', owner: 'Operations', approvalDate: '2026-12-14', sortOrder: 7, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Orientation', title: 'Core values', requiredStatus: 'Required', version: '1.0', owner: 'Management / HR', approvalDate: '2026-12-14', sortOrder: 8, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Activation', title: 'Viventium enrollment', requiredStatus: 'Required', version: '1.0', owner: 'HR / Payroll', approvalDate: '2026-12-14', sortOrder: 1, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Activation', title: 'Tapcheck enrollment', requiredStatus: 'Optional', version: '1.0', owner: 'Payroll', approvalDate: '2026-12-14', sortOrder: 2, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Activation', title: 'SwyftOps setup', requiredStatus: 'Required', version: '1.0', owner: 'Scheduling / Operations', approvalDate: '2026-12-14', sortOrder: 3, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Activation', title: 'Availability', requiredStatus: 'Required', version: '1.0', owner: 'Scheduling', approvalDate: '2026-12-14', sortOrder: 4, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Activation', title: 'Compliance review', requiredStatus: 'Required', version: '1.0', owner: 'Compliance / HR', approvalDate: '2026-12-14', sortOrder: 5, isRetired: false, notes: '' },
  { center: 'CaregiverOnboarding', category: 'Activation', title: 'Approval to work', requiredStatus: 'Required', version: '1.0', owner: 'Management / HR', approvalDate: '2026-12-14', sortOrder: 6, isRetired: false, notes: '' }
];
