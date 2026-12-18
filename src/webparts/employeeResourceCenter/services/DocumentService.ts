import {
  DEFAULT_CAREGIVER_ONBOARDING_DOCUMENTS,
  DEFAULT_CLIENT_ONBOARDING_DOCUMENTS
} from '../data/defaultDocuments';
import {
  DocumentRequiredStatus,
  IDocumentTemplate,
  OnboardingCenterType
} from '../models/Document';
import { SharePointService, SP_LIBRARY_NAMES } from './SharePointService';

interface ISPDocumentItem {
  Id: number;
  Title?: string;
  Category?: string;
  RequiredStatus?: DocumentRequiredStatus;
  DocVersion?: string;
  DocOwner?: string;
  ApprovalDate?: string;
  SortOrder?: number;
  IsRetired?: boolean;
  OnlineFormUrl?: string;
  SecureSendUrl?: string;
  ESignUrl?: string;
  Notes?: string;
  File?: {
    Name?: string;
    ServerRelativeUrl?: string;
  };
}

export interface IDocumentLoadResult {
  documents: IDocumentTemplate[];
  fromSharePoint: boolean;
  accessDenied: boolean;
  error?: string;
}

export class DocumentService {
  private readonly _sp: SharePointService;

  constructor(spService: SharePointService) {
    this._sp = spService;
  }

  public getLibraryName(center: OnboardingCenterType): string {
    return center === 'ClientOnboarding'
      ? SP_LIBRARY_NAMES.CLIENT_ONBOARDING
      : SP_LIBRARY_NAMES.CAREGIVER_ONBOARDING;
  }

  public async loadDocuments(
    center: OnboardingCenterType,
    includeRetired: boolean = false
  ): Promise<IDocumentLoadResult> {
    const libraryName = this.getLibraryName(center);
    const result = await this._sp.getListItems<ISPDocumentItem>(
      libraryName,
      '$select=Id,Title,Category,RequiredStatus,DocVersion,DocOwner,ApprovalDate,SortOrder,IsRetired,OnlineFormUrl,SecureSendUrl,ESignUrl,Notes,File/Name,File/ServerRelativeUrl&$expand=File&$orderby=SortOrder asc'
    );

    if (result.accessDenied) {
      return {
        documents: [],
        fromSharePoint: true,
        accessDenied: true,
        error: result.error
      };
    }

    if (result.listMissing || result.items.length === 0) {
      const defaults =
        center === 'ClientOnboarding'
          ? DEFAULT_CLIENT_ONBOARDING_DOCUMENTS
          : DEFAULT_CAREGIVER_ONBOARDING_DOCUMENTS;
      return {
        documents: defaults.filter((d) => includeRetired || !d.isRetired),
        fromSharePoint: false,
        accessDenied: false
      };
    }

    const origin = new URL(this._sp.webUrl).origin;
    const documents: IDocumentTemplate[] = result.items
      .map((item) => ({
        id: `doc-${item.Id}`,
        spItemId: item.Id,
        title: item.Title || item.File?.Name || `Document #${item.Id}`,
        center,
        category: item.Category || 'General',
        requiredStatus: item.RequiredStatus || 'Required',
        version: item.DocVersion || '1.0',
        owner: item.DocOwner || 'Administration',
        approvalDate: item.ApprovalDate ? item.ApprovalDate.split('T')[0] : 'Pending',
        sortOrder: item.SortOrder ?? 99,
        isRetired: Boolean(item.IsRetired),
        fileName: item.File?.Name,
        fileUrl: item.File?.ServerRelativeUrl ? `${origin}${item.File.ServerRelativeUrl}` : undefined,
        onlineFormUrl: item.OnlineFormUrl,
        secureSendUrl: item.SecureSendUrl,
        eSignUrl: item.ESignUrl,
        notes: item.Notes,
        isSample: false
      }))
      .filter((d) => includeRetired || !d.isRetired)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    return {
      documents,
      fromSharePoint: true,
      accessDenied: false
    };
  }

  public async uploadTemplate(
    center: OnboardingCenterType,
    file: File,
    doc: Partial<IDocumentTemplate>
  ): Promise<void> {
    const libraryName = this.getLibraryName(center);
    await this._sp.uploadFileToLibrary(libraryName, file, {
      Title: doc.title || file.name,
      Category: doc.category || 'General',
      RequiredStatus: doc.requiredStatus || 'Required',
      DocVersion: doc.version || '1.0',
      DocOwner: doc.owner || 'Administration',
      ApprovalDate: doc.approvalDate || new Date().toISOString().split('T')[0],
      SortOrder: doc.sortOrder ?? 10,
      IsRetired: Boolean(doc.isRetired),
      OnlineFormUrl: doc.onlineFormUrl || '',
      SecureSendUrl: doc.secureSendUrl || '',
      ESignUrl: doc.eSignUrl || '',
      Notes: doc.notes || ''
    });
  }

  public async updateTemplateMetadata(
    center: OnboardingCenterType,
    spItemId: number,
    updates: Partial<IDocumentTemplate>
  ): Promise<void> {
    const libraryName = this.getLibraryName(center);
    const payload: Record<string, unknown> = {};
    if (updates.title !== undefined) payload.Title = updates.title;
    if (updates.category !== undefined) payload.Category = updates.category;
    if (updates.requiredStatus !== undefined) payload.RequiredStatus = updates.requiredStatus;
    if (updates.version !== undefined) payload.DocVersion = updates.version;
    if (updates.owner !== undefined) payload.DocOwner = updates.owner;
    if (updates.approvalDate !== undefined) payload.ApprovalDate = updates.approvalDate;
    if (updates.sortOrder !== undefined) payload.SortOrder = updates.sortOrder;
    if (updates.isRetired !== undefined) payload.IsRetired = updates.isRetired;
    if (updates.notes !== undefined) payload.Notes = updates.notes;

    await this._sp.updateListItem(libraryName, spItemId, payload);
  }
}
