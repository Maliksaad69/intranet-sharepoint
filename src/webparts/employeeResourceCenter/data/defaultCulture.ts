import type { IAnnouncement } from '../models/Announcement';
import type { ICultureContent, IEmployeeResourceLink } from '../models/CultureContent';

export const DEFAULT_CULTURE_CONTENT: ICultureContent = {
  missionTitle: 'Our Mission',
  missionText:
    'Our mission is to steward the life and legacy of those we treasure in the adventure of aging. Together, let’s elevate the aging experience.',
  visionTitle: 'Our Vision',
  visionText:
    'To help seniors age comfortably in their own home by empowering our employees, clients, and their loved ones with compassion, compatibility, and safety.',
  coreValuesTitle: 'Our Core Values',
  coreValues: [
    {
      id: 'cv-1',
      title: 'Execute with Excellence',
      description: 'Delivering concierge-level, dependable care and operational precision in every client and caregiver interaction.'
    },
    {
      id: 'cv-2',
      title: 'Champion Communication',
      description: 'Communicating proactively, transparently, and respectfully across clients, families, caregivers, and office teams.'
    },
    {
      id: 'cv-3',
      title: 'Personal Growth',
      description: 'Investing in continuous learning, caregiver training, and professional development for every team member.'
    },
    {
      id: 'cv-4',
      title: 'Accountable Integrity',
      description: 'Upholding the highest ethical, regulatory, and compliance standards in everything we do.'
    },
    {
      id: 'cv-5',
      title: 'Eternal Impact',
      description: 'Making a meaningful, lasting difference in the lives and legacies of the seniors and families we serve.'
    }
  ],
  isPlaceholder: false
};

export const DEFAULT_EMPLOYEE_RESOURCES: IEmployeeResourceLink[] = [
  {
    id: 'res-training',
    key: 'training-academy',
    title: 'Training Academy',
    description: 'Caregiver orientation, infection control, dementia care, and continuing education',
    url: '#caregiver-onboarding',
    isPlaceholderUrl: false,
    iconName: 'Education',
    sortOrder: 1,
    isExternal: false
  },
  {
    id: 'res-policies',
    key: 'policies-sops',
    title: 'Policies & SOPs',
    description: 'Approved company policies, clinical procedures, and compliance handbooks',
    url: '#client-onboarding',
    isPlaceholderUrl: false,
    iconName: 'Library',
    sortOrder: 2,
    isExternal: false
  },
  {
    id: 'res-directory',
    key: 'employee-directory',
    title: 'Employee Directory',
    description: 'Office staff, coordinators, and leadership contact directory',
    url: 'https://outlook.office.com/people/',
    isPlaceholderUrl: false,
    iconName: 'ContactList',
    sortOrder: 3,
    isExternal: true
  },
  {
    id: 'res-forms',
    key: 'forms-requests',
    title: 'Forms & Requests',
    description: 'Client intake, caregiver onboarding, and operational request forms',
    url: '#client-onboarding',
    isPlaceholderUrl: false,
    iconName: 'EditNote',
    sortOrder: 4,
    isExternal: false
  },
  {
    id: 'res-it-support',
    key: 'it-support',
    title: 'IT Support (Jira)',
    description: 'Submit IT helpdesk tickets and track task requests in Jira',
    url: 'https://id.atlassian.com/',
    isPlaceholderUrl: false,
    iconName: 'Headset',
    sortOrder: 5,
    isExternal: true
  },
  {
    id: 'res-calendar',
    key: 'company-calendar',
    title: 'Company Calendar',
    description: 'Company holidays, training dates, and team schedules in Outlook',
    url: 'https://outlook.office.com/calendar/',
    isPlaceholderUrl: false,
    iconName: 'Calendar',
    sortOrder: 6,
    isExternal: true
  },
  {
    id: 'res-announcements',
    key: 'announcements',
    title: 'Announcements',
    description: 'Jump to the latest company news and leadership updates',
    url: '#erc-announcements',
    isPlaceholderUrl: false,
    iconName: 'Megaphone',
    sortOrder: 7,
    isExternal: false
  }
];

export const SAMPLE_ANNOUNCEMENTS: IAnnouncement[] = [
  {
    id: 'ann-1',
    title: 'Welcome to the B&E Home Care Employee Resource Center',
    shortDescription: 'Access all daily operations tools, payer portals, compliance links, and onboarding centers from one central hub.',
    fullBody: 'Our new Employee Resource Center brings together SwyftOps, Microsoft 365, VA & commercial payer portals, AHCA compliance resources, and both Client and Caregiver Onboarding Centers. Pin your most-used applications to Favorites for quick daily access.',
    publishedDate: '2026-12-14',
    authorName: 'B&E Home Care Administration',
    isPinned: true,
    isSample: false
  },
  {
    id: 'ann-2',
    title: 'Client & Caregiver Onboarding Centers Live',
    shortDescription: 'Use the Client Onboarding Center and Caregiver Recruitment & Onboarding Center to review required intake, credentialing, and activation checklists.',
    fullBody: 'Intake, Scheduling, HR, and Billing teams can now access structured onboarding document catalogs. Remember to never enter payment card or ACH details into ordinary forms—always use approved PCI-compliant authorization links.',
    publishedDate: '2026-12-14',
    authorName: 'Compliance & Operations',
    isPinned: false,
    isSample: false
  }
];
