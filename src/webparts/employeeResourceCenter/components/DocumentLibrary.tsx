import * as React from 'react';
import {
  DefaultButton,
  Dialog,
  DialogFooter,
  DialogType,
  Dropdown,
  Icon,
  IDropdownOption,
  MessageBar,
  MessageBarType,
  PrimaryButton,
  SearchBox,
  Spinner,
  SpinnerSize,
  TextField
} from '@fluentui/react';
import {
  DocumentRequiredStatus,
  IDocumentTemplate,
  OnboardingCenterType
} from '../models/Document';
import { DocumentService } from '../services/DocumentService';
import styles from './EmployeeResourceCenter.module.scss';

export interface IDocumentLibraryProps {
  center: OnboardingCenterType;
  title: string;
  subtitle: string;
  categories: string[];
  documentService: DocumentService;
  canAdminister: boolean;
  complianceNotice?: string;
}

export const DocumentLibrary: React.FC<IDocumentLibraryProps> = ({
  center,
  title,
  subtitle,
  categories,
  documentService,
  canAdminister,
  complianceNotice
}) => {
  const [documents, setDocuments] = React.useState<IDocumentTemplate[]>([]);
  const [fromSharePoint, setFromSharePoint] = React.useState<boolean>(false);
  const [accessDenied, setAccessDenied] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [expandedCategories, setExpandedCategories] = React.useState<Set<string>>(
    () => new Set(categories.length > 0 ? [categories[0]] : [])
  );

  // Upload / Replace modal state
  const [isUploadOpen, setIsUploadOpen] = React.useState<boolean>(false);
  const [uploadFile, setUploadFile] = React.useState<File | undefined>(undefined);
  const [uploadTitle, setUploadTitle] = React.useState<string>('');
  const [uploadCategory, setUploadCategory] = React.useState<string>(categories[0] || '');
  const [uploadRequired, setUploadRequired] = React.useState<DocumentRequiredStatus>('Required');
  const [uploadVersion, setUploadVersion] = React.useState<string>('1.0');
  const [uploadOwner, setUploadOwner] = React.useState<string>('');
  const [isUploading, setIsUploading] = React.useState<boolean>(false);
  const [uploadMessage, setUploadMessage] = React.useState<string | undefined>(undefined);

  const loadDocs = React.useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(undefined);
    try {
      const result = await documentService.loadDocuments(center, false);
      setDocuments(result.documents);
      setFromSharePoint(result.fromSharePoint);
      setAccessDenied(result.accessDenied);
      if (result.error && !result.accessDenied) {
        setError(result.error);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load document templates.');
    } finally {
      setIsLoading(false);
    }
  }, [center, documentService]);

  React.useEffect(() => {
    loadDocs().catch(() => undefined);
  }, [loadDocs]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDocs = React.useMemo(() => {
    if (!normalizedQuery) return documents;
    return documents.filter(
      (doc) =>
        doc.title.toLowerCase().includes(normalizedQuery) ||
        doc.owner.toLowerCase().includes(normalizedQuery) ||
        doc.category.toLowerCase().includes(normalizedQuery)
    );
  }, [documents, normalizedQuery]);

  const docsByCategory = React.useMemo(() => {
    const map = new Map<string, IDocumentTemplate[]>();
    for (const cat of categories) {
      map.set(cat, []);
    }
    for (const doc of filteredDocs) {
      const existing = map.get(doc.category);
      if (existing) {
        existing.push(doc);
      } else {
        map.set(doc.category, [doc]);
      }
    }
    return map;
  }, [categories, filteredDocs]);

  const toggleCategory = (cat: string): void => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) {
        next.delete(cat);
      } else {
        next.add(cat);
      }
      return next;
    });
  };

  const openUploadForDoc = (doc?: IDocumentTemplate): void => {
    setUploadMessage(undefined);
    setUploadFile(undefined);
    setUploadTitle(doc?.title || '');
    setUploadCategory(doc?.category || categories[0] || '');
    setUploadRequired(doc?.requiredStatus || 'Required');
    setUploadVersion(doc?.version && !doc.isSample ? doc.version : '1.0');
    setUploadOwner(doc?.owner || '');
    setIsUploadOpen(true);
  };

  const handleUploadSubmit = async (): Promise<void> => {
    if (!uploadFile) {
      setUploadMessage('Please select a document file to upload.');
      return;
    }
    setIsUploading(true);
    setUploadMessage(undefined);
    try {
      await documentService.uploadTemplate(center, uploadFile, {
        title: uploadTitle || uploadFile.name,
        category: uploadCategory,
        requiredStatus: uploadRequired,
        version: uploadVersion,
        owner: uploadOwner || 'Administration',
        approvalDate: new Date().toISOString().split('T')[0]
      });
      setIsUploadOpen(false);
      await loadDocs();
    } catch (err) {
      setUploadMessage(
        err instanceof Error
          ? err.message
          : 'Upload failed. Ensure the SharePoint Document Library is provisioned.'
      );
    } finally {
      setIsUploading(false);
    }
  };

  const categoryOptions: IDropdownOption[] = categories.map((c) => ({ key: c, text: c }));
  const requiredOptions: IDropdownOption[] = [
    { key: 'Required', text: 'Required' },
    { key: 'Optional', text: 'Optional' },
    { key: 'As Applicable', text: 'As Applicable' }
  ];

  return (
    <div className={styles.pageContainer}>
      <section className={styles.sectionCard} aria-labelledby="doc-center-heading">
        <div className={styles.sectionHeader}>
          <div>
            <h1 id="doc-center-heading" className={styles.pageTitle}>
              {title}
            </h1>
            <p className={styles.sectionSubtitle}>{subtitle}</p>
          </div>
          <div className={styles.headerMetaActions}>
            <span className={styles.metaCaption}>
              {fromSharePoint
                ? `Connected to ${documentService.getLibraryName(center)}`
                : `Sample catalog (${documentService.getLibraryName(center)} pending provisioning)`}
            </span>
            {canAdminister && (
              <PrimaryButton
                text="Upload Template"
                iconProps={{ iconName: 'Upload' }}
                onClick={() => openUploadForDoc()}
              />
            )}
          </div>
        </div>

        {complianceNotice && (
          <MessageBar messageBarType={MessageBarType.info} className={styles.alertBar}>
            {complianceNotice}
          </MessageBar>
        )}

        {accessDenied && (
          <MessageBar messageBarType={MessageBarType.severeWarning} className={styles.alertBar}>
            Access Denied: Your SharePoint account does not have permission to view documents in this library. Contact Management or IT if you require access.
          </MessageBar>
        )}

        {error && (
          <MessageBar messageBarType={MessageBarType.warning} className={styles.alertBar}>
            {error}
          </MessageBar>
        )}

        <div className={styles.directoryControls}>
          <div className={styles.directorySearchBox}>
            <SearchBox
              placeholder="Search documents by title, category, or owner..."
              ariaLabel="Search onboarding documents"
              value={searchQuery}
              onChange={(_, val) => setSearchQuery(val || '')}
              onClear={() => setSearchQuery('')}
            />
          </div>
          <div className={styles.expandControls}>
            <DefaultButton
              text="Expand All"
              iconProps={{ iconName: 'DoubleChevronDown' }}
              onClick={() => setExpandedCategories(new Set(categories))}
              className={styles.outlineButton}
            />
            <DefaultButton
              text="Collapse All"
              iconProps={{ iconName: 'DoubleChevronUp' }}
              onClick={() => setExpandedCategories(new Set())}
              className={styles.outlineButton}
            />
          </div>
        </div>

        {isLoading ? (
          <div className={styles.loadingState}>
            <Spinner size={SpinnerSize.large} label="Loading document templates..." />
          </div>
        ) : accessDenied ? null : (
          <div className={styles.accordionStack}>
            {categories.map((cat) => {
              const catDocs = docsByCategory.get(cat) || [];
              if (normalizedQuery && catDocs.length === 0) {
                return null;
              }
              const isExpanded = normalizedQuery ? true : expandedCategories.has(cat);

              return (
                <div key={cat} className={styles.categoryAccordion}>
                  <button
                    type="button"
                    className={styles.categoryHeader}
                    aria-expanded={isExpanded}
                    onClick={() => toggleCategory(cat)}
                  >
                    <div className={styles.categoryHeaderLeft}>
                      <span className={styles.categoryIcon} aria-hidden="true">
                        <Icon iconName="DocumentSet" />
                      </span>
                      <span className={styles.categoryName}>{cat}</span>
                    </div>
                    <div className={styles.categoryHeaderRight}>
                      <span className={styles.countBadge}>{catDocs.length}</span>
                      <Icon
                        iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
                        className={styles.chevronIcon}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className={styles.categoryBody}>
                      {catDocs.length === 0 ? (
                        <div className={styles.emptyCategory}>No documents in this category.</div>
                      ) : (
                        <div className={styles.docTableWrapper}>
                          <table className={styles.docTable}>
                            <thead>
                              <tr>
                                <th>Document Title</th>
                                <th>Status</th>
                                <th>Version</th>
                                <th>Owner</th>
                                <th>Approval Date</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {catDocs.map((doc) => (
                                <tr key={doc.id}>
                                  <td>
                                    <div className={styles.docTitleCell}>
                                      <Icon iconName="Page" className={styles.docRowIcon} />
                                      <div>
                                        <div className={styles.docTitleText}>
                                          {doc.title}
                                          {doc.isSample && (
                                            <span className={styles.placeholderTag}>Sample</span>
                                          )}
                                        </div>
                                        {doc.notes && (
                                          <div className={styles.docNotes}>{doc.notes}</div>
                                        )}
                                      </div>
                                    </div>
                                  </td>
                                  <td>
                                    <span
                                      className={`${styles.statusPill} ${
                                        doc.requiredStatus === 'Required'
                                          ? styles.statusRequired
                                          : doc.requiredStatus === 'Optional'
                                          ? styles.statusOptional
                                          : styles.statusApplicable
                                      }`}
                                    >
                                      {doc.requiredStatus}
                                    </span>
                                  </td>
                                  <td>{doc.version}</td>
                                  <td>{doc.owner}</td>
                                  <td>{doc.approvalDate}</td>
                                  <td>
                                    <div className={styles.docActions}>
                                      {doc.fileUrl ? (
                                        <>
                                          <a
                                            href={doc.fileUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.docActionBtn}
                                            title="View document in SharePoint"
                                          >
                                            <Icon iconName="View" /> View
                                          </a>
                                          <a
                                            href={`${doc.fileUrl}?download=1`}
                                            download={doc.fileName || true}
                                            className={styles.docActionBtn}
                                            title="Download template"
                                          >
                                            <Icon iconName="Download" /> Download
                                          </a>
                                        </>
                                      ) : (
                                        <span className={styles.docActionDisabled} title="Template file not yet uploaded to SharePoint library">
                                          Awaiting File
                                        </span>
                                      )}

                                      {doc.onlineFormUrl && (
                                        <a
                                          href={doc.onlineFormUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className={styles.docActionBtn}
                                        >
                                          <Icon iconName="Edit" /> Complete Online
                                        </a>
                                      )}

                                      {doc.secureSendUrl && (
                                        <a
                                          href={doc.secureSendUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className={styles.docActionBtn}
                                        >
                                          <Icon iconName="Send" /> Secure Send
                                        </a>
                                      )}

                                      {doc.eSignUrl && (
                                        <a
                                          href={doc.eSignUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className={styles.docActionBtn}
                                        >
                                          <Icon iconName="InsertSignatureLine" /> E-Sign
                                        </a>
                                      )}

                                      {canAdminister && (
                                        <button
                                          type="button"
                                          className={styles.docActionBtn}
                                          onClick={() => openUploadForDoc(doc)}
                                          title="Upload or replace template in SharePoint"
                                        >
                                          <Icon iconName="Upload" /> Upload
                                        </button>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className={styles.phase2Banner}>
          <Icon iconName="Info" />
          <span>
            <strong>Phase 1 Template Catalog:</strong> Online completion, secure send, and e-signature actions appear only when a verified integration URL is configured on the SharePoint library item. Phase 2 per-person document tracking, expiration alerts, and activation approvals are architecturally separated for the next release.
          </span>
        </div>
      </section>

      <Dialog
        hidden={!isUploadOpen}
        onDismiss={() => setIsUploadOpen(false)}
        dialogContentProps={{
          type: DialogType.normal,
          title: 'Upload / Replace Document Template',
          subText: `Target SharePoint Library: ${documentService.getLibraryName(center)}`
        }}
        minWidth={460}
      >
        {uploadMessage && (
          <MessageBar messageBarType={MessageBarType.error} className={styles.alertBar}>
            {uploadMessage}
          </MessageBar>
        )}
        <div className={styles.formStack}>
          <TextField
            label="Document Title"
            value={uploadTitle}
            onChange={(_, v) => setUploadTitle(v || '')}
            required
          />
          <Dropdown
            label="Category"
            selectedKey={uploadCategory}
            options={categoryOptions}
            onChange={(_, opt) => opt && setUploadCategory(String(opt.key))}
          />
          <Dropdown
            label="Required Status"
            selectedKey={uploadRequired}
            options={requiredOptions}
            onChange={(_, opt) => opt && setUploadRequired(opt.key as DocumentRequiredStatus)}
          />
          <TextField
            label="Version"
            value={uploadVersion}
            onChange={(_, v) => setUploadVersion(v || '1.0')}
          />
          <TextField
            label="Document Owner"
            value={uploadOwner}
            onChange={(_, v) => setUploadOwner(v || '')}
          />
          <div>
            <label htmlFor="erc-template-file" className={styles.fileLabel}>
              Select Template File (PDF, DOCX, XLSX)
            </label>
            <input
              id="erc-template-file"
              type="file"
              onChange={(e) => setUploadFile(e.target.files?.[0])}
              className={styles.fileInput}
            />
          </div>
        </div>
        <DialogFooter>
          <PrimaryButton
            onClick={() => { handleUploadSubmit().catch(() => undefined); }}
            text={isUploading ? 'Uploading...' : 'Upload to SharePoint'}
            disabled={isUploading}
          />
          <DefaultButton onClick={() => setIsUploadOpen(false)} text="Cancel" disabled={isUploading} />
        </DialogFooter>
      </Dialog>
    </div>
  );
};
