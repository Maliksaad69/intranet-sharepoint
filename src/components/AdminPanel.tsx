'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  apiClient,
  type IApiAnnouncement,
  type IApiApplication,
  type IApiCategory,
  type IApiCulture,
  type IApiDocument,
  type IApiResource,
  type IApiRoleGroup,
  type IApiUser
} from '@/lib/apiClient';

interface IAdminPanelProps {
  categories: IApiCategory[];
  applications: IApiApplication[];
  announcements: IApiAnnouncement[];
  culture: IApiCulture | null;
  resources: IApiResource[];
  onRefresh: () => Promise<void>;
}

type AdminTab = 'users' | 'links' | 'culture' | 'announcements' | 'resources' | 'roles' | 'documents';

export function AdminPanel({
  categories,
  applications,
  announcements,
  culture,
  resources,
  onRefresh
}: IAdminPanelProps) {
  const [tab, setTab] = useState<AdminTab>('users');
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [users, setUsers] = useState<IApiUser[]>([]);
  const [roles, setRoles] = useState<IApiRoleGroup[]>([]);
  const [allApps, setAllApps] = useState<IApiApplication[]>(applications);
  const [allDocs, setAllDocs] = useState<IApiDocument[]>([]);

  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserRoleId, setNewUserRoleId] = useState('');

  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [appForm, setAppForm] = useState({
    name: '',
    categoryKey: categories[0]?.key || 'daily-operations',
    url: '',
    description: '',
    pendingNote: '',
    sortOrder: 1,
    isPendingUrl: false,
    isEnabled: true
  });

  const [cultureForm, setCultureForm] = useState<IApiCulture | null>(culture);
  const [savedField, setSavedField] = useState<string | null>(null);
  const [annForm, setAnnForm] = useState({
    title: '',
    shortDescription: '',
    fullBody: '',
    publishedDate: new Date().toISOString().split('T')[0],
    authorName: 'B&E Home Care Administration',
    isPinned: false
  });
  const [resourceEdits, setResourceEdits] = useState<IApiResource[]>(resources);

  const [docForm, setDocForm] = useState({
    center: 'ClientOnboarding',
    category: 'Client Agreement Forms',
    title: '',
    url: '',
    requiredStatus: 'Required',
    owner: 'Intake Team',
    notes: ''
  });

  useEffect(() => {
    setAllApps(applications);
  }, [applications]);

  useEffect(() => {
    setCultureForm(culture);
  }, [culture]);

  useEffect(() => {
    setResourceEdits(resources);
  }, [resources]);

  const loadAdminData = async () => {
    try {
      const [u, r, a, d] = await Promise.all([
        apiClient.listUsers(),
        apiClient.listRoles(),
        apiClient.listApplications(),
        apiClient.listAllDocuments()
      ]);
      setUsers(u);
      setRoles(r);
      setAllApps(a);
      setAllDocs(d);
      if (!newUserRoleId && r.length > 0) {
        setNewUserRoleId(r[0].id);
      }
    } catch (err) {
      setStatus({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to load admin data.'
      });
    }
  };

  useEffect(() => {
    void loadAdminData();
    const interval = window.setInterval(() => {
      apiClient
        .listUsers()
        .then(setUsers)
        .catch(() => undefined);
    }, 10000);
    return () => window.clearInterval(interval);
  }, []);

  const onlineCount = users.filter((u) => u.isOnline).length;

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await apiClient.createUser({
        email: newUserEmail,
        fullName: newUserName,
        password: newUserPassword,
        roleId: newUserRoleId
      });
      setNewUserEmail('');
      setNewUserName('');
      setNewUserPassword('');
      setStatus({ type: 'ok', text: 'User created successfully.' });
      await loadAdminData();
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : 'Failed to create user.' });
    }
  };

  const handleToggleUserActive = async (u: IApiUser) => {
    setStatus(null);
    try {
      await apiClient.updateUser(u.id, { isActive: !u.isActive });
      setStatus({ type: 'ok', text: `Updated status for ${u.email}.` });
      await loadAdminData();
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : 'Failed to update user.' });
    }
  };

  const handleSaveApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      if (editingAppId) {
        await apiClient.updateApplication(editingAppId, appForm);
        setStatus({ type: 'ok', text: `Updated application "${appForm.name}".` });
      } else {
        await apiClient.createApplication(appForm);
        setStatus({ type: 'ok', text: `Added application "${appForm.name}".` });
      }
      setEditingAppId(null);
      setAppForm({
        name: '',
        categoryKey: categories[0]?.key || 'daily-operations',
        url: '',
        description: '',
        pendingNote: '',
        sortOrder: 1,
        isPendingUrl: false,
        isEnabled: true
      });
      await loadAdminData();
      await onRefresh();
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save application.' });
    }
  };

  const handleDeleteApp = async (app: IApiApplication) => {
    setStatus(null);
    try {
      await apiClient.deleteApplication(app.id);
      setStatus({ type: 'ok', text: `Deleted "${app.name}".` });
      await loadAdminData();
      await onRefresh();
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : 'Failed to delete application.' });
    }
  };

  const saveCultureField = async (nextCulture: IApiCulture, fieldKey: string, label: string) => {
    setStatus(null);
    try {
      await apiClient.updateCulture(nextCulture);
      setSavedField(fieldKey);
      window.setTimeout(() => setSavedField((cur) => (cur === fieldKey ? null : cur)), 2000);
      setStatus({ type: 'ok', text: `Saved ${label}.` });
      await onRefresh();
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : `Failed to save ${label}.` });
    }
  };

  const handleSaveCulture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cultureForm) return;
    await saveCultureField(cultureForm, 'all', 'Mission, Vision & Core Values');
  };

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await apiClient.createAnnouncement(annForm);
      setAnnForm({
        title: '',
        shortDescription: '',
        fullBody: '',
        publishedDate: new Date().toISOString().split('T')[0],
        authorName: 'B&E Home Care Administration',
        isPinned: false
      });
      setStatus({ type: 'ok', text: 'Announcement published successfully.' });
      await onRefresh();
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : 'Failed to publish announcement.' });
    }
  };

  const handleSaveResource = async (res: IApiResource) => {
    setStatus(null);
    try {
      await apiClient.updateResource(res.id, {
        url: res.url,
        isPlaceholderUrl: !res.url.trim()
      });
      setStatus({ type: 'ok', text: `Saved resource "${res.title}".` });
      await onRefresh();
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : 'Failed to update resource.' });
    }
  };

  const handleSaveRole = async (role: IApiRoleGroup) => {
    setStatus(null);
    try {
      await apiClient.updateRole(role.id, {
        allowedCategoryKeys: role.allowedCategoryKeys,
        canAccessClientOnboarding: role.canAccessClientOnboarding,
        canAccessCaregiverOnboarding: role.canAccessCaregiverOnboarding,
        isAdminRole: role.isAdminRole
      });
      setStatus({ type: 'ok', text: `Updated role "${role.name}".` });
      await loadAdminData();
      await onRefresh();
    } catch (err) {
      setStatus({ type: 'err', text: err instanceof Error ? err.message : 'Failed to update role.' });
    }
  };

  const handleCreateDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await apiClient.createDocument({
        center: docForm.center,
        category: docForm.category,
        title: docForm.title,
        fileUrl: docForm.url,
        onlineFormUrl: docForm.url,
        requiredStatus: docForm.requiredStatus,
        owner: docForm.owner,
        notes: docForm.notes
      });
      setDocForm({
        ...docForm,
        title: '',
        url: '',
        notes: ''
      });
      setStatus({ type: 'ok', text: `Added "${docForm.title}" to ${docForm.center}.` });
      await loadAdminData();
    } catch (err) {
      setStatus({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to add document link.'
      });
    }
  };

  return (
    <section className="section-card">
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: 24 }}>
            Admin Center
          </h1>
          <p className="section-sub">
            Manage users, roles, application links, culture content, announcements, resources, and onboarding documents.
          </p>
        </div>
      </div>

      {status && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: 6,
            marginBottom: 16,
            fontSize: 13,
            fontWeight: 600,
            backgroundColor: status.type === 'ok' ? '#DCFCE7' : '#FEE2E2',
            color: status.type === 'ok' ? '#15803D' : '#B91C1C'
          }}
        >
          {status.text}
        </div>
      )}

      <div className="view-tabs" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
        {(['users', 'links', 'culture', 'announcements', 'resources', 'roles', 'documents'] as AdminTab[]).map(
          (t) => (
            <button
              key={t}
              type="button"
              className={`view-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'users' && `Users (${onlineCount} online)`}
              {t === 'links' && 'Application Links'}
              {t === 'culture' && 'Mission & Values'}
              {t === 'announcements' && 'Announcements'}
              {t === 'resources' && 'Employee Resources'}
              {t === 'roles' && 'Roles & Permissions'}
              {t === 'documents' && 'Documents'}
            </button>
          )
        )}
      </div>

      {tab === 'users' && (
        <div className="mv-grid">
          <form onSubmit={(e) => void handleCreateUser(e)} className="culture-card">
            <h3 style={{ marginTop: 0 }}>Create Employee Account</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="Full Name"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                required
              />
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="email"
                placeholder="Email address"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                required
              />
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="password"
                placeholder="Initial Password (min 6 chars)"
                value={newUserPassword}
                onChange={(e) => setNewUserPassword(e.target.value)}
                minLength={6}
                required
              />
              <select
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                value={newUserRoleId}
                onChange={(e) => setNewUserRoleId(e.target.value)}
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn-primary">
                Create User
              </button>
            </div>
          </form>

          <div className="culture-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 8, flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0 }}>Existing Users ({users.length})</h3>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: 999,
                  backgroundColor: onlineCount > 0 ? '#DCFCE7' : '#F4F5F6',
                  color: onlineCount > 0 ? '#15803D' : '#64748B'
                }}
              >
                ● {onlineCount} Online Now
              </span>
            </div>
            <div style={{ fontSize: 11, color: '#64748B', marginBottom: 10 }}>
              Live status refreshes automatically every 10 seconds.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 360, overflowY: 'auto' }}>
              {users.map((u) => (
                <div key={u.id} className="app-row">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <strong>{u.fullName}</strong> ({u.role?.name})
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '1px 8px',
                          borderRadius: 999,
                          backgroundColor: u.isOnline ? '#DCFCE7' : '#F4F5F6',
                          color: u.isOnline ? '#15803D' : '#64748B'
                        }}
                      >
                        {u.isOnline ? '● Online' : '● Offline'}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: '#64748B' }}>
                      {u.email} • {u.isActive ? 'Active' : 'Disabled'}
                      {u.lastSeenAt
                        ? ` • Last seen ${new Date(u.lastSeenAt).toLocaleString()}`
                        : ' • Never logged in'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => void handleToggleUserActive(u)}
                  >
                    {u.isActive ? 'Disable' : 'Enable'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'links' && (
        <div className="mv-grid">
          <form onSubmit={(e) => void handleSaveApp(e)} className="culture-card">
            <h3 style={{ marginTop: 0 }}>
              {editingAppId ? 'Edit Application Link' : 'Add Application Link'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="Application Name"
                value={appForm.name}
                onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                required
              />
              <select
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                value={appForm.categoryKey}
                onChange={(e) => setAppForm({ ...appForm, categoryKey: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.name}
                  </option>
                ))}
                {!categories.some((c) => c.key === 'management-kpi') && (
                  <option value="management-kpi">Management KPI</option>
                )}
              </select>
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="https://..."
                value={appForm.url}
                onChange={(e) => setAppForm({ ...appForm, url: e.target.value })}
              />
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="Description"
                value={appForm.description}
                onChange={(e) => setAppForm({ ...appForm, description: e.target.value })}
              />
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="number"
                placeholder="Sort Order"
                value={appForm.sortOrder}
                onChange={(e) => setAppForm({ ...appForm, sortOrder: Number(e.target.value) || 1 })}
              />
              <label style={{ fontSize: 13 }}>
                <input
                  type="checkbox"
                  checked={appForm.isPendingUrl}
                  onChange={(e) => setAppForm({ ...appForm, isPendingUrl: e.target.checked })}
                />{' '}
                URL Pending Confirmation
              </label>
              <label style={{ fontSize: 13 }}>
                <input
                  type="checkbox"
                  checked={appForm.isEnabled}
                  onChange={(e) => setAppForm({ ...appForm, isEnabled: e.target.checked })}
                />{' '}
                Enabled
              </label>
              <button type="submit" className="btn-primary">
                {editingAppId ? 'Update Application' : 'Add Application'}
              </button>
            </div>
          </form>

          <div className="culture-card">
            <h3 style={{ marginTop: 0 }}>Directory Links ({allApps.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 420, overflowY: 'auto' }}>
              {allApps.map((app) => (
                <div key={app.id} className="app-row">
                  <div style={{ minWidth: 0 }}>
                    <strong>{app.name}</strong>
                    <div style={{ fontSize: 12, color: '#64748B', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {app.url || 'Pending URL'} • {app.isEnabled ? 'Enabled' : 'Disabled'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => {
                        setEditingAppId(app.id);
                        setAppForm({
                          name: app.name,
                          categoryKey: app.categoryKey,
                          url: app.url,
                          description: app.description,
                          pendingNote: app.pendingNote,
                          sortOrder: app.sortOrder,
                          isPendingUrl: app.isPendingUrl,
                          isEnabled: app.isEnabled
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => void handleDeleteApp(app)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'culture' && cultureForm && (
        <form onSubmit={(e) => void handleSaveCulture(e)} className="culture-card">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label style={{ fontSize: 13 }}>
              <input
                type="checkbox"
                checked={cultureForm.isPlaceholder}
                onChange={(e) => {
                  const next = { ...cultureForm, isPlaceholder: e.target.checked };
                  setCultureForm(next);
                  void saveCultureField(next, 'placeholder', 'placeholder flag');
                }}
              />{' '}
              Mark as placeholder wording
            </label>

            <div>
              <strong>Mission Heading</strong>
              <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'center' }}>
                <input
                  className="erc-search-input"
                  style={{ paddingLeft: 12, flex: 1 }}
                  type="text"
                  value={cultureForm.missionTitle}
                  onChange={(e) => setCultureForm({ ...cultureForm, missionTitle: e.target.value })}
                />
                <button
                  type="button"
                  className="btn-primary"
                  style={{ padding: '8px 10px', background: savedField === 'missionTitle' ? '#15803D' : undefined, borderColor: savedField === 'missionTitle' ? '#15803D' : undefined }}
                  title="Save Mission Heading"
                  aria-label="Save Mission Heading"
                  onClick={() => void saveCultureField(cultureForm, 'missionTitle', 'Mission Heading')}
                >
                  <Check size={16} />
                </button>
              </div>
            </div>
            <div>
              <strong>Mission Statement</strong>
              <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'flex-start' }}>
                <textarea
                  className="erc-search-input"
                  style={{ paddingLeft: 12, minHeight: 80, flex: 1 }}
                  value={cultureForm.missionText}
                  onChange={(e) => setCultureForm({ ...cultureForm, missionText: e.target.value })}
                />
                <button
                  type="button"
                  className="btn-primary"
                  style={{ padding: '8px 10px', background: savedField === 'missionText' ? '#15803D' : undefined, borderColor: savedField === 'missionText' ? '#15803D' : undefined }}
                  title="Save Mission Statement"
                  aria-label="Save Mission Statement"
                  onClick={() => void saveCultureField(cultureForm, 'missionText', 'Mission Statement')}
                >
                  <Check size={16} />
                </button>
              </div>
            </div>

            <div>
              <strong>Vision Heading</strong>
              <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'center' }}>
                <input
                  className="erc-search-input"
                  style={{ paddingLeft: 12, flex: 1 }}
                  type="text"
                  value={cultureForm.visionTitle}
                  onChange={(e) => setCultureForm({ ...cultureForm, visionTitle: e.target.value })}
                />
                <button
                  type="button"
                  className="btn-primary"
                  style={{ padding: '8px 10px', background: savedField === 'visionTitle' ? '#15803D' : undefined, borderColor: savedField === 'visionTitle' ? '#15803D' : undefined }}
                  title="Save Vision Heading"
                  aria-label="Save Vision Heading"
                  onClick={() => void saveCultureField(cultureForm, 'visionTitle', 'Vision Heading')}
                >
                  <Check size={16} />
                </button>
              </div>
            </div>
            <div>
              <strong>Vision Statement</strong>
              <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'flex-start' }}>
                <textarea
                  className="erc-search-input"
                  style={{ paddingLeft: 12, minHeight: 80, flex: 1 }}
                  value={cultureForm.visionText}
                  onChange={(e) => setCultureForm({ ...cultureForm, visionText: e.target.value })}
                />
                <button
                  type="button"
                  className="btn-primary"
                  style={{ padding: '8px 10px', background: savedField === 'visionText' ? '#15803D' : undefined, borderColor: savedField === 'visionText' ? '#15803D' : undefined }}
                  title="Save Vision Statement"
                  aria-label="Save Vision Statement"
                  onClick={() => void saveCultureField(cultureForm, 'visionText', 'Vision Statement')}
                >
                  <Check size={16} />
                </button>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #DDE2E5', paddingTop: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10, gap: 10, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <strong>Core Values Section Heading</strong>
                  <div style={{ display: 'flex', gap: 8, marginTop: 4, alignItems: 'center' }}>
                    <input
                      className="erc-search-input"
                      style={{ paddingLeft: 12, flex: 1 }}
                      type="text"
                      value={cultureForm.coreValuesTitle}
                      onChange={(e) =>
                        setCultureForm({ ...cultureForm, coreValuesTitle: e.target.value })
                      }
                    />
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: '8px 10px', background: savedField === 'coreValuesTitle' ? '#15803D' : undefined, borderColor: savedField === 'coreValuesTitle' ? '#15803D' : undefined }}
                      title="Save Core Values Heading"
                      aria-label="Save Core Values Heading"
                      onClick={() => void saveCultureField(cultureForm, 'coreValuesTitle', 'Core Values Heading')}
                    >
                      <Check size={16} />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() =>
                    setCultureForm({
                      ...cultureForm,
                      coreValuesJson: [
                        ...cultureForm.coreValuesJson,
                        { id: `cv-${Date.now()}`, title: '', description: '' }
                      ]
                    })
                  }
                >
                  + Add Core Value
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {cultureForm.coreValuesJson.map((cv, idx) => (
                  <div
                    key={cv.id}
                    style={{
                      border: '1px solid #DDE2E5',
                      borderRadius: 6,
                      padding: 12,
                      background: '#F4F5F6',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <strong style={{ fontSize: 13, color: '#1975AA' }}>Value #{idx + 1}</strong>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <button
                          type="button"
                          className="btn-primary"
                          style={{ padding: '6px 10px', background: savedField === cv.id ? '#15803D' : undefined, borderColor: savedField === cv.id ? '#15803D' : undefined }}
                          title={`Save Value #${idx + 1}`}
                          aria-label={`Save Value #${idx + 1}`}
                          onClick={() => void saveCultureField(cultureForm, cv.id, `Value #${idx + 1}`)}
                        >
                          <Check size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={() => {
                            const next = {
                              ...cultureForm,
                              coreValuesJson: cultureForm.coreValuesJson.filter((_, i) => i !== idx)
                            };
                            setCultureForm(next);
                            void saveCultureField(next, 'removed', `removal of Value #${idx + 1}`);
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <input
                      className="erc-search-input"
                      style={{ paddingLeft: 12 }}
                      type="text"
                      placeholder="Core Value Title"
                      value={cv.title}
                      onChange={(e) => {
                        const updated = [...cultureForm.coreValuesJson];
                        updated[idx] = { ...cv, title: e.target.value };
                        setCultureForm({ ...cultureForm, coreValuesJson: updated });
                      }}
                    />
                    <textarea
                      className="erc-search-input"
                      style={{ paddingLeft: 12, minHeight: 60 }}
                      placeholder="Core Value Description"
                      value={cv.description}
                      onChange={(e) => {
                        const updated = [...cultureForm.coreValuesJson];
                        updated[idx] = { ...cv, description: e.target.value };
                        setCultureForm({ ...cultureForm, coreValuesJson: updated });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </form>
      )}

      {tab === 'announcements' && (
        <div className="mv-grid">
          <form onSubmit={(e) => void handleCreateAnnouncement(e)} className="culture-card">
            <h3 style={{ marginTop: 0 }}>Publish Announcement</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="Announcement Title"
                value={annForm.title}
                onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
                required
              />
              <textarea
                className="erc-search-input"
                style={{ paddingLeft: 12, minHeight: 70 }}
                placeholder="Short Description"
                value={annForm.shortDescription}
                onChange={(e) => setAnnForm({ ...annForm, shortDescription: e.target.value })}
                required
              />
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="Author Name"
                value={annForm.authorName}
                onChange={(e) => setAnnForm({ ...annForm, authorName: e.target.value })}
              />
              <button type="submit" className="btn-primary">
                Publish Announcement
              </button>
            </div>
          </form>

          <div className="culture-card">
            <h3 style={{ marginTop: 0 }}>Announcements ({announcements.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {announcements.map((a) => (
                <div key={a.id} className="app-row">
                  <div>
                    <strong>{a.title}</strong>
                    <div style={{ fontSize: 12, color: '#64748B' }}>
                      {a.publishedDate} • {a.authorName}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => void apiClient.deleteAnnouncement(a.id).then(onRefresh)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'resources' && (
        <div className="culture-card">
          <h3 style={{ marginTop: 0 }}>Employee Resource Links</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {resourceEdits.map((res, idx) => (
              <div key={res.id} className="app-row">
                <strong style={{ minWidth: 180 }}>{res.title}</strong>
                <input
                  className="erc-search-input"
                  style={{ paddingLeft: 12 }}
                  type="text"
                  placeholder="https://..."
                  value={res.url}
                  onChange={(e) => {
                    const copy = [...resourceEdits];
                    copy[idx] = { ...res, url: e.target.value };
                    setResourceEdits(copy);
                  }}
                />
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => void handleSaveResource(resourceEdits[idx])}
                >
                  Save
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'roles' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {roles.map((role, idx) => (
            <div key={role.id} className="culture-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <strong>{role.name}</strong>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => void handleSaveRole(roles[idx])}
                >
                  Save Role
                </button>
              </div>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13 }}>
                <label>
                  <input
                    type="checkbox"
                    checked={role.canAccessClientOnboarding}
                    onChange={(e) => {
                      const copy = [...roles];
                      copy[idx] = { ...role, canAccessClientOnboarding: e.target.checked };
                      setRoles(copy);
                    }}
                  />{' '}
                  Client Onboarding Access
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={role.canAccessCaregiverOnboarding}
                    onChange={(e) => {
                      const copy = [...roles];
                      copy[idx] = { ...role, canAccessCaregiverOnboarding: e.target.checked };
                      setRoles(copy);
                    }}
                  />{' '}
                  Caregiver Onboarding Access
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={role.isAdminRole}
                    onChange={(e) => {
                      const copy = [...roles];
                      copy[idx] = { ...role, isAdminRole: e.target.checked };
                      setRoles(copy);
                    }}
                  />{' '}
                  Admin Panel Access
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'documents' && (
        <div className="mv-grid" style={{ gridTemplateColumns: '1fr' }}>
          <form onSubmit={(e) => void handleCreateDocument(e)} className="culture-card">
            <h3 style={{ marginTop: 0 }}>Add Onboarding Document / Link</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
              <select
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                value={docForm.center}
                onChange={(e) =>
                  setDocForm({
                    ...docForm,
                    center: e.target.value,
                    category:
                      e.target.value === 'ClientOnboarding'
                        ? 'Client Agreement Forms'
                        : 'Job Application'
                  })
                }
              >
                <option value="ClientOnboarding">Client Onboarding Center</option>
                <option value="CaregiverOnboarding">Caregiver Recruitment &amp; Onboarding</option>
              </select>
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="Category (e.g. Client Agreement Forms, Job Application)"
                value={docForm.category}
                onChange={(e) => setDocForm({ ...docForm, category: e.target.value })}
                required
              />
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="Document / Link Title"
                value={docForm.title}
                onChange={(e) => setDocForm({ ...docForm, title: e.target.value })}
                required
              />
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="https://... or tel:... or mailto:..."
                value={docForm.url}
                onChange={(e) => setDocForm({ ...docForm, url: e.target.value })}
                required
              />
              <select
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                value={docForm.requiredStatus}
                onChange={(e) => setDocForm({ ...docForm, requiredStatus: e.target.value })}
              >
                <option value="Required">Required</option>
                <option value="Optional">Optional</option>
                <option value="As Applicable">As Applicable</option>
              </select>
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12 }}
                type="text"
                placeholder="Owner (e.g. Intake Team, HR)"
                value={docForm.owner}
                onChange={(e) => setDocForm({ ...docForm, owner: e.target.value })}
              />
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12, flex: 1, minWidth: 220 }}
                type="text"
                placeholder="Notes (optional)"
                value={docForm.notes}
                onChange={(e) => setDocForm({ ...docForm, notes: e.target.value })}
              />
              <button type="submit" className="btn-primary">
                Add Link / Document
              </button>
            </div>
          </form>

          <div className="culture-card">
            <h3 style={{ marginTop: 0 }}>Onboarding Document Templates ({allDocs.length})</h3>
            <div style={{ overflowX: 'auto', maxHeight: 420 }}>
              <table className="doc-table">
                <thead>
                  <tr>
                    <th>Center</th>
                    <th>Category</th>
                    <th>Title</th>
                    <th>Link</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allDocs.map((doc) => {
                    const url = doc.onlineFormUrl || doc.fileUrl || doc.eSignUrl || doc.secureSendUrl;
                    return (
                    <tr key={doc.id}>
                      <td>{doc.center}</td>
                      <td>{doc.category}</td>
                      <td>{doc.title}</td>
                      <td>
                        {url ? (
                          <a href={url} target="_blank" rel="noopener noreferrer" className="app-link">
                            Open
                          </a>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td>{doc.requiredStatus}</td>
                      <td style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={() =>
                            void apiClient
                              .updateDocument(doc.id, { isRetired: !doc.isRetired })
                              .then(loadAdminData)
                          }
                        >
                          {doc.isRetired ? 'Restore' : 'Retire'}
                        </button>
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={() =>
                            void apiClient.deleteDocument(doc.id).then(loadAdminData)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
