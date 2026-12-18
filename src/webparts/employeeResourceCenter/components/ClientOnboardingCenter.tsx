import * as React from 'react';
import { CLIENT_ONBOARDING_CATEGORIES } from '../data/defaultDocuments';
import { DocumentService } from '../services/DocumentService';
import { DocumentLibrary } from './DocumentLibrary';

export interface IClientOnboardingCenterProps {
  documentService: DocumentService;
  canAdminister: boolean;
}

export const ClientOnboardingCenter: React.FC<IClientOnboardingCenterProps> = ({
  documentService,
  canAdminister
}) => {
  return (
    <DocumentLibrary
      center="ClientOnboarding"
      title="Client Onboarding Center"
      subtitle="Approved intake, admission, private pay, start-of-care, and payer-specific templates."
      categories={CLIENT_ONBOARDING_CATEGORIES}
      documentService={documentService}
      canAdminister={canAdminister}
      complianceNotice="Security & PCI Notice: Never collect payment card numbers, CVV, or bank ACH account numbers in ordinary SharePoint forms. Use only approved, PCI-compliant payment authorization links."
    />
  );
};
