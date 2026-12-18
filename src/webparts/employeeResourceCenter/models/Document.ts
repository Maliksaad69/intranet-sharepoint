export type OnboardingCenterType = 'ClientOnboarding' | 'CaregiverOnboarding';

export type DocumentRequiredStatus = 'Required' | 'Optional' | 'As Applicable';

export interface IDocumentTemplate {
  id: string;
  spItemId?: number;
  title: string;
  center: OnboardingCenterType;
  category: string;
  requiredStatus: DocumentRequiredStatus;
  version: string;
  owner: string;
  approvalDate: string;
  sortOrder: number;
  isRetired: boolean;
  fileUrl?: string;
  fileName?: string;
  onlineFormUrl?: string;
  secureSendUrl?: string;
  eSignUrl?: string;
  notes?: string;
  isSample?: boolean;
}

/**
 * Phase 2 – Document Tracking (architecturally separated from Phase 1 template catalog).
 * Not active in Phase 1; reserved for future employee/client completion tracking.
 */
export interface IPhase2DocumentTrackingRecord {
  trackingId: string;
  templateId: string;
  assignedOwner: string;
  completionStatus: 'Missing' | 'In Progress' | 'Completed' | 'Expired';
  dueDate?: string;
  credentialExpirationDate?: string;
  lastReminderSent?: string;
  escalatedTo?: string;
  approvedForActivationBy?: string;
  approvedForActivationDate?: string;
}
