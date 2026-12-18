import { DEFAULT_APPLICATIONS, DEFAULT_CATEGORIES } from '../data/defaultApplications';
import { DEFAULT_EMPLOYEE_RESOURCES } from '../data/defaultCulture';
import {
  CAREGIVER_ONBOARDING_CATEGORIES,
  CLIENT_ONBOARDING_CATEGORIES,
  DEFAULT_CAREGIVER_ONBOARDING_DOCUMENTS,
  DEFAULT_CLIENT_ONBOARDING_DOCUMENTS
} from '../data/defaultDocuments';

describe('B&E Home Care Employee Resource Center Data & Rules', () => {
  it('contains all 6 application categories in the exact required order', () => {
    const names = DEFAULT_CATEGORIES.map((c) => c.name);
    expect(names).toEqual([
      'Daily Operations & Communication',
      'HR, Payroll & Accounting',
      'Insurance & Payer Portals',
      'Compliance & Regulatory',
      'Marketing & IT Administration',
      'ACMA Medical Transport'
    ]);
  });

  it('expands only Daily Operations & Communication by default', () => {
    const expanded = DEFAULT_CATEGORIES.filter((c) => c.isDefaultExpanded).map((c) => c.name);
    expect(expanded).toEqual(['Daily Operations & Communication']);
  });

  it('does not include Asana anywhere in default applications or resources', () => {
    const hasAsanaApp = DEFAULT_APPLICATIONS.some((a) => a.name.toLowerCase().indexOf('asana') !== -1);
    const hasAsanaResource = DEFAULT_EMPLOYEE_RESOURCES.some(
      (r) => r.title.toLowerCase().indexOf('asana') !== -1
    );
    expect(hasAsanaApp).toBe(false);
    expect(hasAsanaResource).toBe(false);
  });

  it('includes Jira as task management and IT support', () => {
    const jira = DEFAULT_APPLICATIONS.filter((a) => a.name === 'Jira')[0];
    expect(jira).toBeDefined();
    expect(jira.url).toBe('https://id.atlassian.com/');
  });

  it('keeps VA resources first in Insurance & Payer Portals and marks Coastal Care as pending URL', () => {
    const payerApps = DEFAULT_APPLICATIONS
      .filter((a) => a.categoryId === 'insurance-payer-portals')
      .sort((a, b) => a.sortOrder - b.sortOrder);

    expect(payerApps[0].name).toBe('VA HealthShare Referral Manager');
    expect(payerApps[1].name).toBe('VA Community Care');
    expect(payerApps[2].name).toBe('Optum VA Community Care');

    const coastalCare = payerApps.filter((a) => a.name === 'Coastal Care')[0];
    expect(coastalCare).toBeDefined();
    expect(coastalCare.isPendingUrl).toBe(true);
    expect(coastalCare.url).toBe('');
  });

  it('orders Client Onboarding Center categories and VA payer-specific templates correctly', () => {
    expect(CLIENT_ONBOARDING_CATEGORIES).toEqual([
      'Intake & Referral',
      'Admission',
      'Private Pay',
      'Start of Care',
      'Payer-Specific'
    ]);

    const payerDocs = DEFAULT_CLIENT_ONBOARDING_DOCUMENTS
      .filter((d) => d.category === 'Payer-Specific')
      .sort((a, b) => a.sortOrder - b.sortOrder);
    expect(payerDocs[0].title).toBe('VA');
  });

  it('orders Caregiver Recruitment & Onboarding Center categories correctly', () => {
    expect(CAREGIVER_ONBOARDING_CATEGORIES).toEqual([
      'Application',
      'Credentials',
      'Agreements',
      'Orientation',
      'Activation'
    ]);
    expect(DEFAULT_CAREGIVER_ONBOARDING_DOCUMENTS.length).toBeGreaterThan(25);
  });
});
