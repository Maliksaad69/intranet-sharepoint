import * as React from 'react';
import { CAREGIVER_ONBOARDING_CATEGORIES } from '../data/defaultDocuments';
import { DocumentService } from '../services/DocumentService';
import { DocumentLibrary } from './DocumentLibrary';

export interface ICaregiverOnboardingCenterProps {
  documentService: DocumentService;
  canAdminister: boolean;
}

export const CaregiverOnboardingCenter: React.FC<ICaregiverOnboardingCenterProps> = ({
  documentService,
  canAdminister
}) => {
  return (
    <DocumentLibrary
      center="CaregiverOnboarding"
      title="Caregiver Recruitment & Onboarding Center"
      subtitle="Approved application, credentialing, agreement, orientation, and activation templates."
      categories={CAREGIVER_ONBOARDING_CATEGORIES}
      documentService={documentService}
      canAdminister={canAdminister}
      complianceNotice="HR & HIPAA Compliance: Caregiver credentials, background clearances, and I-9/W-4 records must be stored only in secured HR SharePoint libraries with restricted permissions—never in the public directory."
    />
  );
};
