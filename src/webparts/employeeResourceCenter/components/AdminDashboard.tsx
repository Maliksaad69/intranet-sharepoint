import * as React from 'react';
import {
  Checkbox,
  DefaultButton,
  Dropdown,
  Icon,
  IDropdownOption,
  MessageBar,
  MessageBarType,
  Pivot,
  PivotItem,
  PrimaryButton,
  TextField,
  Toggle
} from '@fluentui/react';
import { IAnnouncement } from '../models/Announcement';
import { IApplication } from '../models/Application';
import { ICategory } from '../models/Category';
import { ICultureContent, IEmployeeResourceLink } from '../models/CultureContent';
import { IEmployeeContext, IRoleMapping } from '../models/Employee';
import { AnnouncementService } from '../services/AnnouncementService';
import { ApplicationService } from '../services/ApplicationService';
import { CultureService } from '../services/CultureService';
import { PermissionService } from '../services/PermissionService';
import { IProvisioningItemStatus, SharePointService } from '../services/SharePointService';
import styles from './EmployeeResourceCenter.module.scss';

export interface IAdminDashboardProps {
  employee: IEmployeeContext;
  categories: ICategory[];
  applications: IApplication[];
  announcements: IAnnouncement[];
  culture: ICultureContent;
  cultureSpItemId?: number;
  resources: IEmployeeResourceLink[];
  roleMappings: IRoleMapping[];
  spService: SharePointService;
  appService: ApplicationService;
  announcementService: AnnouncementService;
  cultureService: CultureService;
  permissionService: PermissionService;
  onRefreshAll: () => Promise<void>;
}

export const AdminDashboard: React.FC<IAdminDashboardProps> = ({
  employee,
  categories,
  applications,
  announcements,
  culture,
  cultureSpItemId,
  resources,
  roleMappings,
  spService,
  appService,
  announcementService,
  cultureService,
  permissionService,
  onRefreshAll
}) => {
  const [statusMessage, setStatusMessage] = React.useState<{
    type: MessageBarType;
    text: string;
  } | undefined>(undefined);
  const [isSaving, setIsSaving] = React.useState<boolean>(false);
  const [provisioningStatus, setProvisioningStatus] = React.useState<IProvisioningItemStatus[]>([]);

  // Application editor state
  const [editingApp, setEditingApp] = React.useState<IApplication>({
    id: '',
    name: '',
    categoryId: categories[0]?.id || 'daily-operations',
    url: '',
    isPendingUrl: false,
    pendingNote: '',
    description: '',
    iconName: 'Globe',
    logoUrl: '',
    sortOrder: applications.length + 1,
    isEnabled: true,
    isExternal: true
  });

  // Culture editor state
  const [cultureForm, setCultureForm] = React.useState<ICultureContent>(culture);

  // Announcement editor state
  const [annForm, setAnnForm] = React.useState<IAnnouncement>({
    id: '',
    title: '',
    shortDescription: '',
    fullBody: '',
    publishedDate: new Date().toISOString().split('T')[0],
    authorName: employee.displayName,
    thumbnailUrl: '',
    linkUrl: '',
    isPinned: false
  });

  // Resource URL editor state
  const [resourceList, setResourceList] = React.useState<IEmployeeResourceLink[]>(resources);

  // Role mapping editor state
  const [roleList, setRoleList] = React.useState<IRoleMapping[]>(roleMappings);

  React.useEffect(() => {
    setCultureForm(culture);
  }, [culture]);

  React.useEffect(() => {
    setResourceList(resources);
  }, [resources]);

  React.useEffect(() => {
    setRoleList(roleMappings);
  }, [roleMappings]);

  React.useEffect(() => {
    spService.checkProvisioningStatus().then(setProvisioningStatus).catch(() => undefined);
  }, [spService]);

  const handleSaveApp = async (): Promise<void> => {
    if (!editingApp.name.trim()) {
      setStatusMessage({ type: MessageBarType.error, text: 'Application name is required.' });
      return;
    }
    setIsSaving(true);
    setStatusMessage(undefined);
    try {
      const appToSave: IApplication = {
        ...editingApp,
        id: editingApp.id || editingApp.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
      };
      await appService.saveApplication(appToSave);
      setStatusMessage({
        type: MessageBarType.success,
        text: `Saved "${appToSave.name}" to ERCApplications.`
      });
      await onRefreshAll();
    } catch (err) {
      setStatusMessage({
        type: MessageBarType.error,
        text: err instanceof Error ? err.message : 'Failed to save application.'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveCulture = async (): Promise<void> => {
    setIsSaving(true);
    setStatusMessage(undefined);
    try {
      await cultureService.saveCultureContent(cultureForm, cultureSpItemId);
      setStatusMessage({
        type: MessageBarType.success,
        text: 'Updated Mission, Vision, and Core Values in ERCCultureContent.'
      });
      await onRefreshAll();
    } catch (err) {
      setStatusMessage({
        type: MessageBarType.error,
        text: err instanceof Error ? err.message : 'Failed to save culture content.'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAnnouncement = async (): Promise<void> => {
    if (!annForm.title.trim()) {
      setStatusMessage({ type: MessageBarType.error, text: 'Announcement title is required.' });
      return;
    }
    setIsSaving(true);
    setStatusMessage(undefined);
    try {
      await announcementService.saveAnnouncement(annForm);
      setStatusMessage({
        type: MessageBarType.success,
        text: `Saved announcement "${annForm.title}" to ERCAnnouncements.`
      });
      setAnnForm({
        id: '',
        title: '',
        shortDescription: '',
        fullBody: '',
        publishedDate: new Date().toISOString().split('T')[0],
        authorName: employee.displayName,
        thumbnailUrl: '',
        linkUrl: '',
        isPinned: false
      });
      await onRefreshAll();
    } catch (err) {
      setStatusMessage({
        type: MessageBarType.error,
        text: err instanceof Error ? err.message : 'Failed to save announcement.'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveResource = async (res: IEmployeeResourceLink): Promise<void> => {
    setIsSaving(true);
    setStatusMessage(undefined);
    try {
      await appService.saveEmployeeResource({
        ...res,
        isPlaceholderUrl: !res.url || res.url.trim().length === 0
      });
      setStatusMessage({
        type: MessageBarType.success,
        text: `Saved resource link "${res.title}" to ERCResources.`
      });
      await onRefreshAll();
    } catch (err) {
      setStatusMessage({
        type: MessageBarType.error,
        text: err instanceof Error ? err.message : 'Failed to save resource link.'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveRoleMapping = async (mapping: IRoleMapping): Promise<void> => {
    setIsSaving(true);
    setStatusMessage(undefined);
    try {
      await permissionService.saveRoleMapping(mapping);
      setStatusMessage({
        type: MessageBarType.success,
        text: `Saved role mapping for "${mapping.roleName}" to ERCRoleMappings.`
      });
      await onRefreshAll();
    } catch (err) {
      setStatusMessage({
        type: MessageBarType.error,
        text: err instanceof Error ? err.message : 'Failed to save role mapping.'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const categoryOptions: IDropdownOption[] = categories.map((c) => ({
    key: c.id,
    text: c.name
  }));

  return (
    <div className={styles.pageContainer}>
      <section className={styles.sectionCard} aria-labelledby="admin-heading">
        <div className={styles.sectionHeader}>
          <div>
            <h1 id="admin-heading" className={styles.pageTitle}>
              Employee Resource Center — Admin Center
            </h1>
            <p className={styles.sectionSubtitle}>
              Manage directory applications, culture content, announcements, internal resource links, and role mappings without modifying code.
            </p>
          </div>
          <span className={styles.metaCaption}>
            Signed in as {employee.displayName} ({employee.isSiteAdmin ? 'Site Admin' : employee.roles.join(', ')})
          </span>
        </div>

        {statusMessage && (
          <MessageBar
            messageBarType={statusMessage.type}
            onDismiss={() => setStatusMessage(undefined)}
            className={styles.alertBar}
          >
            {statusMessage.text}
          </MessageBar>
        )}

        <Pivot aria-label="Admin configuration sections">
          <PivotItem headerText="Provisioning Status" itemIcon="Database">
            <div className={styles.adminTabBody}>
              <p className={styles.adminHelpText}>
                SharePoint Lists &amp; Document Libraries on this site ({spService.webUrl}). Run the provisioning script or create missing lists to enable live SharePoint persistence.
              </p>
              <div className={styles.docTableWrapper}>
                <table className={styles.docTable}>
                  <thead>
                    <tr>
                      <th>SharePoint List / Library</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Item Count</th>
                    </tr>
                  </thead>
                  <tbody>
                    {provisioningStatus.map((item) => (
                      <tr key={item.name}>
                        <td><strong>{item.name}</strong></td>
                        <td>{item.type}</td>
                        <td>
                          <span
                            className={`${styles.statusPill} ${
                              item.exists ? styles.statusRequired : styles.statusOptional
                            }`}
                          >
                            {item.exists ? 'Provisioned' : 'Not Provisioned'}
                          </span>
                        </td>
                        <td>{item.exists ? item.itemCount ?? 0 : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </PivotItem>

          <PivotItem headerText="Applications" itemIcon="AppIconDefault">
            <div className={styles.adminTabBody}>
              <div className={styles.adminSplit}>
                <div className={styles.formStack}>
                  <h3 className={styles.adminSubheading}>Add or Edit Application</h3>
                  <TextField
                    label="Application Name"
                    value={editingApp.name}
                    onChange={(_, v) => setEditingApp({ ...editingApp, name: v || '' })}
                    required
                  />
                  <Dropdown
                    label="Category"
                    selectedKey={editingApp.categoryId}
                    options={categoryOptions}
                    onChange={(_, opt) =>
                      opt && setEditingApp({ ...editingApp, categoryId: String(opt.key) })
                    }
                  />
                  <TextField
                    label="Application URL"
                    value={editingApp.url || ''}
                    onChange={(_, v) => setEditingApp({ ...editingApp, url: v || '' })}
                    placeholder="https://..."
                  />
                  <TextField
                    label="Custom Logo URL (optional)"
                    value={editingApp.logoUrl || ''}
                    onChange={(_, v) => setEditingApp({ ...editingApp, logoUrl: v || '' })}
                    placeholder="https://.../SiteAssets/logo.png"
                  />
                  <TextField
                    label="Description"
                    value={editingApp.description || ''}
                    onChange={(_, v) => setEditingApp({ ...editingApp, description: v || '' })}
                  />
                  <TextField
                    label="Sort Order"
                    type="number"
                    value={String(editingApp.sortOrder)}
                    onChange={(_, v) =>
                      setEditingApp({ ...editingApp, sortOrder: Number(v) || 1 })
                    }
                  />
                  <Toggle
                    label="URL Pending Confirmation"
                    checked={Boolean(editingApp.isPendingUrl)}
                    onChange={(_, checked) =>
                      setEditingApp({ ...editingApp, isPendingUrl: Boolean(checked) })
                    }
                  />
                  <Toggle
                    label="Enabled in Directory"
                    checked={editingApp.isEnabled}
                    onChange={(_, checked) =>
                      setEditingApp({ ...editingApp, isEnabled: Boolean(checked) })
                    }
                  />
                  <PrimaryButton
                    text={isSaving ? 'Saving...' : 'Save Application'}
                    onClick={() => { handleSaveApp().catch(() => undefined); }}
                    disabled={isSaving}
                  />
                </div>

                <div>
                  <h3 className={styles.adminSubheading}>Existing Applications ({applications.length})</h3>
                  <div className={styles.adminListScroll}>
                    {applications.map((app) => (
                      <div key={app.id} className={styles.adminListRow}>
                        <div>
                          <strong>{app.name}</strong>
                          <div className={styles.metaCaption}>
                            {app.url || 'Pending URL'} • Order {app.sortOrder} •{' '}
                            {app.isEnabled ? 'Enabled' : 'Disabled'}
                          </div>
                        </div>
                        <DefaultButton
                          text="Edit"
                          onClick={() => setEditingApp(app)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </PivotItem>

          <PivotItem headerText="Mission, Vision & Values" itemIcon="Heart">
            <div className={styles.adminTabBody}>
              <div className={styles.formStack}>
                <Toggle
                  label="Mark content as placeholder (until management approves final wording)"
                  checked={cultureForm.isPlaceholder}
                  onChange={(_, checked) =>
                    setCultureForm({ ...cultureForm, isPlaceholder: Boolean(checked) })
                  }
                />
                <TextField
                  label="Mission Statement"
                  multiline
                  rows={3}
                  value={cultureForm.missionText}
                  onChange={(_, v) => setCultureForm({ ...cultureForm, missionText: v || '' })}
                />
                <TextField
                  label="Vision Statement"
                  multiline
                  rows={3}
                  value={cultureForm.visionText}
                  onChange={(_, v) => setCultureForm({ ...cultureForm, visionText: v || '' })}
                />
                <h3 className={styles.adminSubheading}>Core Values</h3>
                {cultureForm.coreValues.map((cv, idx) => (
                  <div key={cv.id} className={styles.coreValueEditRow}>
                    <TextField
                      label={`Value ${idx + 1} Title`}
                      value={cv.title}
                      onChange={(_, v) => {
                        const updated = [...cultureForm.coreValues];
                        updated[idx] = { ...cv, title: v || '' };
                        setCultureForm({ ...cultureForm, coreValues: updated });
                      }}
                    />
                    <TextField
                      label={`Value ${idx + 1} Description`}
                      value={cv.description}
                      onChange={(_, v) => {
                        const updated = [...cultureForm.coreValues];
                        updated[idx] = { ...cv, description: v || '' };
                        setCultureForm({ ...cultureForm, coreValues: updated });
                      }}
                    />
                  </div>
                ))}
                <PrimaryButton
                  text={isSaving ? 'Saving...' : 'Save Culture Content'}
                  onClick={() => { handleSaveCulture().catch(() => undefined); }}
                  disabled={isSaving}
                />
              </div>
            </div>
          </PivotItem>

          <PivotItem headerText="Announcements" itemIcon="Megaphone">
            <div className={styles.adminTabBody}>
              <div className={styles.adminSplit}>
                <div className={styles.formStack}>
                  <h3 className={styles.adminSubheading}>Publish / Edit Announcement</h3>
                  <TextField
                    label="Title"
                    value={annForm.title}
                    onChange={(_, v) => setAnnForm({ ...annForm, title: v || '' })}
                    required
                  />
                  <TextField
                    label="Short Description"
                    multiline
                    rows={2}
                    value={annForm.shortDescription}
                    onChange={(_, v) => setAnnForm({ ...annForm, shortDescription: v || '' })}
                  />
                  <TextField
                    label="Full Announcement Body"
                    multiline
                    rows={4}
                    value={annForm.fullBody || ''}
                    onChange={(_, v) => setAnnForm({ ...annForm, fullBody: v || '' })}
                  />
                  <TextField
                    label="Publication Date (YYYY-MM-DD)"
                    value={annForm.publishedDate}
                    onChange={(_, v) => setAnnForm({ ...annForm, publishedDate: v || '' })}
                  />
                  <TextField
                    label="Author Name"
                    value={annForm.authorName}
                    onChange={(_, v) => setAnnForm({ ...annForm, authorName: v || '' })}
                  />
                  <TextField
                    label="External/Page Link URL (optional)"
                    value={annForm.linkUrl || ''}
                    onChange={(_, v) => setAnnForm({ ...annForm, linkUrl: v || '' })}
                  />
                  <Toggle
                    label="Pin to top"
                    checked={Boolean(annForm.isPinned)}
                    onChange={(_, checked) =>
                      setAnnForm({ ...annForm, isPinned: Boolean(checked) })
                    }
                  />
                  <PrimaryButton
                    text={isSaving ? 'Publishing...' : 'Save Announcement'}
                    onClick={() => { handleSaveAnnouncement().catch(() => undefined); }}
                    disabled={isSaving}
                  />
                </div>

                <div>
                  <h3 className={styles.adminSubheading}>Current Announcements ({announcements.length})</h3>
                  <div className={styles.adminListScroll}>
                    {announcements.map((ann) => (
                      <div key={ann.id} className={styles.adminListRow}>
                        <div>
                          <strong>{ann.title}</strong>
                          <div className={styles.metaCaption}>
                            {ann.publishedDate} • {ann.authorName}
                          </div>
                        </div>
                        <DefaultButton
                          text="Edit"
                          onClick={() => setAnnForm(ann)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </PivotItem>

          <PivotItem headerText="Employee Resources" itemIcon="Link">
            <div className={styles.adminTabBody}>
              <p className={styles.adminHelpText}>
                Configure internal SharePoint URLs for Employee Resources shortcuts.
              </p>
              <div className={styles.formStack}>
                {resourceList.map((res, idx) => (
                  <div key={res.id} className={styles.adminResourceRow}>
                    <div className={styles.adminResourceTitle}>
                      <Icon iconName={res.iconName} /> <strong>{res.title}</strong>
                    </div>
                    <TextField
                      placeholder="https://tenant.sharepoint.com/sites/..."
                      value={res.url || ''}
                      onChange={(_, v) => {
                        const updated = [...resourceList];
                        updated[idx] = { ...res, url: v || '' };
                        setResourceList(updated);
                      }}
                    />
                    <PrimaryButton
                      text="Save"
                      onClick={() => { handleSaveResource(resourceList[idx]).catch(() => undefined); }}
                      disabled={isSaving}
                    />
                  </div>
                ))}
              </div>
            </div>
          </PivotItem>

          <PivotItem headerText="Role Visibility" itemIcon="Permissions">
            <div className={styles.adminTabBody}>
              <MessageBar messageBarType={MessageBarType.info} className={styles.alertBar}>
                Security Reminder: Role visibility controls UI presentation. Enforce actual access restrictions using SharePoint Site, List, and Library permissions (broken inheritance per SharePoint Group) so unauthorized users cannot retrieve restricted documents directly.
              </MessageBar>
              <div className={styles.formStack}>
                {roleList.map((mapping, idx) => (
                  <div key={mapping.id} className={styles.roleMappingCard}>
                    <div className={styles.roleMappingHeader}>
                      <strong>{mapping.roleName}</strong>
                      <PrimaryButton
                        text="Save Role"
                        onClick={() => { handleSaveRoleMapping(roleList[idx]).catch(() => undefined); }}
                        disabled={isSaving}
                      />
                    </div>
                    <div className={styles.roleCheckboxes}>
                      {categories.map((cat) => (
                        <Checkbox
                          key={cat.id}
                          label={cat.name}
                          checked={mapping.allowedCategoryIds.indexOf(cat.id) !== -1}
                          onChange={(_, checked) => {
                            const updated = [...roleList];
                            const set = new Set(mapping.allowedCategoryIds);
                            if (checked) {
                              set.add(cat.id);
                            } else {
                              set.delete(cat.id);
                            }
                            updated[idx] = {
                              ...mapping,
                              allowedCategoryIds: Array.from(set)
                            };
                            setRoleList(updated);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </PivotItem>
        </Pivot>
      </section>
    </div>
  );
};
