import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  FileText,
  Globe,
  Heart,
  Home,
  Info,
  Lightbulb,
  Lock,
  LogOut,
  Mail,
  Megaphone,
  Search,
  Settings,
  Shield,
  Star,
  UserCheck,
  Users
} from 'lucide-react';
import beLogo from '../../src/webparts/employeeResourceCenter/assets/B&E LOGO.png';
import {
  DEFAULT_APPLICATIONS,
  DEFAULT_CATEGORIES,
  DEFAULT_ROLE_MAPPINGS
} from '../../src/webparts/employeeResourceCenter/data/defaultApplications';
import {
  DEFAULT_CULTURE_CONTENT,
  DEFAULT_EMPLOYEE_RESOURCES,
  SAMPLE_ANNOUNCEMENTS
} from '../../src/webparts/employeeResourceCenter/data/defaultCulture';
import {
  CAREGIVER_ONBOARDING_CATEGORIES,
  CLIENT_ONBOARDING_CATEGORIES,
  DEFAULT_CAREGIVER_ONBOARDING_DOCUMENTS,
  DEFAULT_CLIENT_ONBOARDING_DOCUMENTS
} from '../../src/webparts/employeeResourceCenter/data/defaultDocuments';
import type { RoleGroupName } from '../../src/webparts/employeeResourceCenter/models/Employee';
import {
  apiClient,
  getStoredToken,
  type IApiAnnouncement,
  type IApiApplication,
  type IApiCategory,
  type IApiCulture,
  type IApiDocument,
  type IApiResource,
  type IApiUser
} from './api/client';
import { AdminPanel } from './components/AdminPanel';
import './App.css';

type PageView = 'home' | 'client-onboarding' | 'caregiver-onboarding' | 'admin';

export function App() {
  const [authMode, setAuthMode] = useState<'loading' | 'login' | 'authenticated' | 'offline'>(
    () => (getStoredToken() ? 'loading' : 'login')
  );
  const [loginEmail, setLoginEmail] = useState('admin@besolutionshomecare.com');
  const [loginPassword, setLoginPassword] = useState('BEAdmin!2026');
  const [loginError, setLoginError] = useState<string | null>(null);

  const [currentUser, setCurrentUser] = useState<IApiUser | null>(null);
  const [categories, setCategories] = useState<IApiCategory[]>([]);
  const [applications, setApplications] = useState<IApiApplication[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [culture, setCulture] = useState<IApiCulture | null>(null);
  const [announcements, setAnnouncements] = useState<IApiAnnouncement[]>([]);
  const [resources, setResources] = useState<IApiResource[]>([]);
  const [documents, setDocuments] = useState<IApiDocument[]>([]);
  const [docError, setDocError] = useState<string | null>(null);

  // Offline preview fallback state
  const [offlineRole, setOfflineRole] = useState<RoleGroupName>('Management');
  const [offlineFavorites, setOfflineFavorites] = useState<Set<string>>(
    () => new Set(['swyftops', 'outlook', 'jira'])
  );

  const [activePage, setActivePage] = useState<PageView>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'all' | 'favorites'>('all');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    () => new Set(['daily-operations'])
  );
  const [expandedDocCats, setExpandedDocCats] = useState<Set<string>>(
    () => new Set(['Intake & Referral', 'Application'])
  );

  const loadFromBackend = useCallback(async () => {
    try {
      const data = await apiClient.getBootstrap();
      setCurrentUser(data.user);
      setCategories(data.categories);
      setApplications(data.applications);
      setFavoriteIds(new Set(data.favoriteAppIds));
      setCulture(data.culture);
      setAnnouncements(data.announcements);
      setResources(data.resources);
      setAuthMode('authenticated');
    } catch {
      apiClient.logout();
      setAuthMode('login');
    }
  }, []);

  useEffect(() => {
    if (getStoredToken()) {
      void loadFromBackend();
    }
  }, [loadFromBackend]);

  useEffect(() => {
    if (authMode !== 'authenticated') return;
    if (activePage !== 'client-onboarding' && activePage !== 'caregiver-onboarding') return;
    const center = activePage === 'client-onboarding' ? 'ClientOnboarding' : 'CaregiverOnboarding';
    setDocError(null);
    apiClient
      .getDocuments(center)
      .then(setDocuments)
      .catch((err) => {
        setDocuments([]);
        setDocError(err instanceof Error ? err.message : 'Access denied.');
      });
  }, [activePage, authMode]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      await apiClient.login(loginEmail, loginPassword);
      await loadFromBackend();
    } catch (err) {
      setLoginError(
        err instanceof Error
          ? err.message
          : 'Unable to reach NestJS API. Make sure PostgreSQL & server are running, or use Offline Preview.'
      );
    }
  };

  const handleLogout = () => {
    apiClient.logout();
    setCurrentUser(null);
    setActivePage('home');
    setAuthMode('login');
  };

  // Unified data selectors (live PostgreSQL when authenticated, static defaults in offline mode)
  const displayCategories = useMemo<IApiCategory[]>(() => {
    if (authMode === 'authenticated') return categories;
    const mapping =
      DEFAULT_ROLE_MAPPINGS.find((m) => m.roleName === offlineRole) ?? DEFAULT_ROLE_MAPPINGS[0];
    return DEFAULT_CATEGORIES.filter((c) => mapping.allowedCategoryIds.indexOf(c.id) !== -1).map(
      (c) => ({
        id: c.id,
        key: c.id,
        name: c.name,
        description: c.description || '',
        iconName: c.iconName,
        sortOrder: c.sortOrder,
        isDefaultExpanded: c.isDefaultExpanded,
        isEnabled: c.isEnabled
      })
    );
  }, [authMode, categories, offlineRole]);

  const displayApps = useMemo<IApiApplication[]>(() => {
    if (authMode === 'authenticated') return applications;
    return DEFAULT_APPLICATIONS.map((a) => ({
      id: a.id,
      key: a.id,
      name: a.name,
      categoryKey: a.categoryId,
      url: a.url || '',
      isPendingUrl: Boolean(a.isPendingUrl),
      pendingNote: a.pendingNote || '',
      description: a.description || '',
      iconName: a.iconName,
      logoUrl: a.logoUrl || '',
      sortOrder: a.sortOrder,
      isEnabled: a.isEnabled,
      isExternal: a.isExternal
    }));
  }, [applications, authMode]);

  const activeFavorites = authMode === 'authenticated' ? favoriteIds : offlineFavorites;

  const toggleFavorite = async (appId: string) => {
    if (authMode === 'authenticated') {
      const res = await apiClient.toggleFavorite(appId);
      setFavoriteIds(new Set(res.favoriteAppIds));
      return;
    }
    setOfflineFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(appId)) next.delete(appId);
      else next.add(appId);
      return next;
    });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredApps = useMemo(
    () =>
      displayApps.filter((app) => {
        if (!normalizedQuery) return true;
        return (
          app.name.toLowerCase().includes(normalizedQuery) ||
          app.description.toLowerCase().includes(normalizedQuery)
        );
      }),
    [displayApps, normalizedQuery]
  );

  const favoriteApps = useMemo(
    () => filteredApps.filter((app) => activeFavorites.has(app.id)),
    [filteredApps, activeFavorites]
  );

  const displayCulture: IApiCulture = culture ?? {
    id: 'default',
    missionTitle: DEFAULT_CULTURE_CONTENT.missionTitle,
    missionText: DEFAULT_CULTURE_CONTENT.missionText,
    visionTitle: DEFAULT_CULTURE_CONTENT.visionTitle,
    visionText: DEFAULT_CULTURE_CONTENT.visionText,
    coreValuesTitle: DEFAULT_CULTURE_CONTENT.coreValuesTitle,
    coreValuesJson: DEFAULT_CULTURE_CONTENT.coreValues,
    isPlaceholder: DEFAULT_CULTURE_CONTENT.isPlaceholder,
    updatedBy: 'Default'
  };

  const displayAnnouncements: IApiAnnouncement[] =
    authMode === 'authenticated'
      ? announcements
      : SAMPLE_ANNOUNCEMENTS.map((a) => ({
          id: a.id,
          title: a.title,
          shortDescription: a.shortDescription,
          fullBody: a.fullBody || '',
          publishedDate: a.publishedDate,
          authorName: a.authorName,
          thumbnailUrl: a.thumbnailUrl || '',
          linkUrl: a.linkUrl || '',
          isPinned: Boolean(a.isPinned)
        }));

  const displayResources: IApiResource[] =
    authMode === 'authenticated'
      ? resources
      : DEFAULT_EMPLOYEE_RESOURCES.map((r) => ({
          id: r.id,
          key: r.key,
          title: r.title,
          description: r.description,
          url: r.url || '',
          isPlaceholderUrl: r.isPlaceholderUrl,
          iconName: r.iconName,
          sortOrder: r.sortOrder,
          isExternal: r.isExternal
        }));

  const canAccessAdmin = authMode === 'authenticated' && Boolean(currentUser?.role?.isAdminRole);
  const userName = authMode === 'authenticated' ? currentUser?.fullName || 'Employee' : 'Preview Employee';
  const userRoleName = authMode === 'authenticated' ? currentUser?.role?.name || 'Staff' : offlineRole;

  if (authMode === 'loading') {
    return (
      <div className="erc-root" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p>Connecting to B&amp;E Home Care Employee Resource Center...</p>
      </div>
    );
  }

  if (authMode === 'login') {
    return (
      <div
        className="erc-root"
        style={{ alignItems: 'center', justifyContent: 'center', padding: 20 }}
      >
        <div
          className="section-card"
          style={{ width: '100%', maxWidth: 440, borderTop: '5px solid #1975AA' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
            <img src={beLogo} alt="B&E Home Care logo" className="erc-logo" />
            <div>
              <h1 style={{ margin: 0, fontSize: 20, color: '#1975AA' }}>B&amp;E Home Care</h1>
              <div style={{ fontSize: 13, color: '#64858D', fontWeight: 600 }}>
                Employee Resource Center Sign In
              </div>
            </div>
          </div>

          {loginError && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 6,
                background: '#FEE2E2',
                color: '#B91C1C',
                fontSize: 13,
                marginBottom: 14
              }}
            >
              {loginError}
            </div>
          )}

          <form
            onSubmit={(e) => void handleLogin(e)}
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <label style={{ fontSize: 13, fontWeight: 600 }}>
              Email
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12, marginTop: 4 }}
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </label>
            <label style={{ fontSize: 13, fontWeight: 600 }}>
              Password
              <input
                className="erc-search-input"
                style={{ paddingLeft: 12, marginTop: 4 }}
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
              <Lock size={15} /> Sign In with PostgreSQL Account
            </button>
          </form>

          <div
            style={{
              marginTop: 16,
              padding: 12,
              borderRadius: 6,
              background: '#F4F5F6',
              fontSize: 12,
              color: '#475569'
            }}
          >
            <strong>Seeded Dev Accounts:</strong>
            <div>Admin: admin@besolutionshomecare.com / BEAdmin!2026</div>
            <div>Staff: staff@besolutionshomecare.com / BEStaff!2026</div>
          </div>

          <button
            type="button"
            className="btn-outline"
            style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}
            onClick={() => setAuthMode('offline')}
          >
            Continue in Offline UI Preview (No Database)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="erc-root">
      <div className="preview-banner">
        <span>
          {authMode === 'authenticated'
            ? `Connected to NestJS + PostgreSQL • Signed in as ${currentUser?.email} (${userRoleName})`
            : 'Offline UI Preview Mode (Start NestJS + PostgreSQL for live Admin & Auth)'}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {authMode === 'offline' && (
            <select
              className="preview-role-select"
              value={offlineRole}
              onChange={(e) => setOfflineRole(e.target.value as RoleGroupName)}
            >
              {DEFAULT_ROLE_MAPPINGS.map((r) => (
                <option key={r.id} value={r.roleName}>
                  {r.roleName}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            className="preview-role-select"
            style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
            onClick={handleLogout}
          >
            <LogOut size={12} /> {authMode === 'authenticated' ? 'Sign Out' : 'Sign In'}
          </button>
        </div>
      </div>

      <header className="erc-header">
        <div className="erc-header-top">
          <button type="button" className="erc-logo-btn" onClick={() => setActivePage('home')}>
            <img src={beLogo} alt="B&E Home Care official logo" className="erc-logo" />
            <div>
              <span className="erc-company-name">B&amp;E Home Care</span>
              <span className="erc-portal-sub">Employee Resource Center</span>
            </div>
          </button>

          <div className="erc-search-wrap">
            <Search size={16} className="erc-search-icon" />
            <input
              type="search"
              className="erc-search-input"
              placeholder="Search applications..."
              aria-label="Search applications across all categories"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activePage !== 'home' && e.target.value.trim()) {
                  setActivePage('home');
                }
              }}
            />
          </div>

          <div className="erc-header-actions">
            <a
              href="https://outlook.office.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="erc-action-link"
            >
              <Mail size={14} /> Outlook
            </a>
            <a
              href="https://www.besolutionshomecare.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="erc-action-link"
            >
              <Globe size={14} /> Website
            </a>
            <div className="erc-avatar">
              <div className="erc-avatar-circle">
                {userName
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{userName}</div>
                <div style={{ fontSize: 11, color: '#64748B' }}>{userRoleName}</div>
              </div>
            </div>
          </div>
        </div>

        <nav className="erc-nav" aria-label="Primary intranet navigation">
          <div className="erc-nav-list">
            <button
              type="button"
              className={`erc-nav-btn ${activePage === 'home' ? 'active' : ''}`}
              onClick={() => setActivePage('home')}
            >
              <Home size={15} /> Homepage
            </button>
            <button
              type="button"
              className={`erc-nav-btn ${activePage === 'client-onboarding' ? 'active' : ''}`}
              onClick={() => setActivePage('client-onboarding')}
            >
              <FileText size={15} /> Client Onboarding Center
            </button>
            <button
              type="button"
              className={`erc-nav-btn ${activePage === 'caregiver-onboarding' ? 'active' : ''}`}
              onClick={() => setActivePage('caregiver-onboarding')}
            >
              <UserCheck size={15} /> Caregiver Recruitment &amp; Onboarding
            </button>
            {canAccessAdmin && (
              <button
                type="button"
                className={`erc-nav-btn ${activePage === 'admin' ? 'active' : ''}`}
                onClick={() => setActivePage('admin')}
              >
                <Settings size={15} /> Admin Panel
              </button>
            )}
          </div>
        </nav>
      </header>

      <main className="erc-main">
        {activePage === 'home' && (
          <>
            <section className="erc-welcome">
              <div>
                <span className="erc-eyebrow">
                  Signed in as {userName} ({userRoleName})
                </span>
                <h1>Welcome to B&amp;E Home Care</h1>
                <p>
                  Your central place for company tools, employee resources, announcements, and essential information.
                </p>
              </div>
              <div className="erc-cta-row">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setActivePage('client-onboarding')}
                >
                  <FileText size={16} /> Client Onboarding Center
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setActivePage('caregiver-onboarding')}
                >
                  <Users size={16} /> Caregiver Onboarding
                </button>
              </div>
            </section>

            <div className="mv-grid">
              <article className="culture-card">
                <div className="culture-header">
                  <span className="icon-badge">
                    <Compass size={18} />
                  </span>
                  <h2 style={{ margin: 0, fontSize: 18 }}>{displayCulture.missionTitle}</h2>
                  {displayCulture.isPlaceholder && (
                    <span className="placeholder-pill">Placeholder</span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: 14, color: '#475569' }}>
                  {displayCulture.missionText}
                </p>
              </article>

              <article className="culture-card">
                <div className="culture-header">
                  <span className="icon-badge">
                    <Lightbulb size={18} />
                  </span>
                  <h2 style={{ margin: 0, fontSize: 18 }}>{displayCulture.visionTitle}</h2>
                  {displayCulture.isPlaceholder && (
                    <span className="placeholder-pill">Placeholder</span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: 14, color: '#475569' }}>
                  {displayCulture.visionText}
                </p>
              </article>
            </div>

            <section className="culture-card values">
              <div className="culture-header">
                <span className="icon-badge accent">
                  <Heart size={18} />
                </span>
                <h2 style={{ margin: 0, fontSize: 18 }}>{displayCulture.coreValuesTitle}</h2>
                {displayCulture.isPlaceholder && (
                  <span className="placeholder-pill">Placeholder</span>
                )}
              </div>
              <div className="cv-grid">
                {displayCulture.coreValuesJson.map((cv, idx) => (
                  <div key={cv.id} className="cv-item">
                    <span className="cv-idx">0{idx + 1}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: '#1975AA', marginBottom: 4 }}>
                        {cv.title}
                      </div>
                      <div style={{ fontSize: 13, color: '#475569' }}>{cv.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="section-card">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Employee Application Directory</h2>
                  <p className="section-sub">
                    Launch daily operations, HR, payer, compliance, and administration portals.
                  </p>
                </div>
                <div className="view-tabs">
                  <button
                    type="button"
                    className={`view-tab ${viewMode === 'all' ? 'active' : ''}`}
                    onClick={() => setViewMode('all')}
                  >
                    All Categories ({filteredApps.length})
                  </button>
                  <button
                    type="button"
                    className={`view-tab ${viewMode === 'favorites' ? 'active' : ''}`}
                    onClick={() => setViewMode('favorites')}
                  >
                    <Star size={14} /> Favorites ({favoriteApps.length})
                  </button>
                </div>
              </div>

              <div className="dir-controls">
                <div className="erc-search-wrap" style={{ maxWidth: 440 }}>
                  <Search size={16} className="erc-search-icon" />
                  <input
                    type="search"
                    className="erc-search-input"
                    placeholder="Filter applications by name (e.g., SwyftOps, VA, Viventium, Jira)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                {viewMode === 'all' && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setExpandedCategories(new Set(displayCategories.map((c) => c.key)))}
                    >
                      Expand All
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setExpandedCategories(new Set())}
                    >
                      Collapse All
                    </button>
                  </div>
                )}
              </div>

              {viewMode === 'favorites' ? (
                <div className="app-grid">
                  {favoriteApps.map((app) => (
                    <div key={app.id} className="app-row">
                      <div>
                        {app.url && !app.isPendingUrl ? (
                          <a
                            href={app.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="app-link"
                          >
                            {app.name} <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span style={{ fontWeight: 600, fontSize: 14 }}>
                            {app.name} <span className="pending-badge">URL Pending Confirmation</span>
                          </span>
                        )}
                        <div style={{ fontSize: 12, color: '#64748B' }}>{app.description}</div>
                      </div>
                      <button
                        type="button"
                        className={`star-btn ${activeFavorites.has(app.id) ? 'active' : ''}`}
                        onClick={() => void toggleFavorite(app.id)}
                        aria-label={`Toggle favorite for ${app.name}`}
                      >
                        <Star size={16} fill={activeFavorites.has(app.id) ? '#F39A32' : 'none'} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="accordion-stack">
                  {displayCategories.map((cat) => {
                    const apps = filteredApps.filter((a) => a.categoryKey === cat.key);
                    if (normalizedQuery && apps.length === 0) return null;
                    const isExpanded = normalizedQuery ? true : expandedCategories.has(cat.key);
                    return (
                      <div key={cat.key} className="cat-box">
                        <button
                          type="button"
                          className="cat-header"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setExpandedCategories((prev) => {
                              const next = new Set(prev);
                              if (next.has(cat.key)) next.delete(cat.key);
                              else next.add(cat.key);
                              return next;
                            })
                          }
                        >
                          <div className="cat-left">
                            <span className="cat-icon">
                              <Shield size={16} />
                            </span>
                            <div>
                              <div style={{ fontWeight: 700, fontSize: 16 }}>{cat.name}</div>
                              <div style={{ fontSize: 12, color: '#475569' }}>{cat.description}</div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span className="count-pill">{apps.length}</span>
                            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </div>
                        </button>
                        {isExpanded && (
                          <div className="cat-body">
                            <div className="app-grid">
                              {apps.map((app) => (
                                <div key={app.id} className="app-row">
                                  <div>
                                    {app.url && !app.isPendingUrl ? (
                                      <a
                                        href={app.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="app-link"
                                      >
                                        {app.name} <ExternalLink size={12} />
                                      </a>
                                    ) : (
                                      <span style={{ fontWeight: 600, fontSize: 14 }}>
                                        {app.name}{' '}
                                        <span className="pending-badge">URL Pending Confirmation</span>
                                      </span>
                                    )}
                                    <div style={{ fontSize: 12, color: '#64748B' }}>
                                      {app.description}
                                      {app.pendingNote ? ` • ${app.pendingNote}` : ''}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    className={`star-btn ${activeFavorites.has(app.id) ? 'active' : ''}`}
                                    onClick={() => void toggleFavorite(app.id)}
                                    aria-label={`Toggle favorite for ${app.name}`}
                                  >
                                    <Star
                                      size={16}
                                      fill={activeFavorites.has(app.id) ? '#F39A32' : 'none'}
                                    />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section id="erc-announcements" className="section-card">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Company Announcements</h2>
                  <p className="section-sub">
                    Latest updates, operational notices, and leadership communications.
                  </p>
                </div>
              </div>
              <div className="ann-grid">
                {displayAnnouncements.map((ann) => (
                  <article key={ann.id} className="ann-card">
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <Megaphone size={14} color="#1975AA" />
                      <span style={{ fontSize: 12, color: '#64748B' }}>{ann.publishedDate}</span>
                    </div>
                    <h3 style={{ margin: 0, fontSize: 16 }}>{ann.title}</h3>
                    <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>{ann.shortDescription}</p>
                    <div style={{ fontSize: 12, color: '#64748B' }}>By {ann.authorName}</div>
                  </article>
                ))}
              </div>
            </section>

            <section className="section-card">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Employee Resources</h2>
                  <p className="section-sub">
                    Quick shortcuts to training, policies, internal directories, and support.
                  </p>
                </div>
              </div>
              <div className="res-grid">
                {displayResources.map((res) => {
                  const hasUrl = Boolean(res.url && !res.isPlaceholderUrl);
                  return hasUrl ? (
                    <a
                      key={res.id}
                      href={res.url}
                      target={res.isExternal ? '_blank' : undefined}
                      rel={res.isExternal ? 'noopener noreferrer' : undefined}
                      className="res-tile"
                    >
                      <span className="icon-badge">
                        <ExternalLink size={16} />
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, color: '#1975AA' }}>{res.title}</div>
                        <div style={{ fontSize: 12, color: '#475569' }}>{res.description}</div>
                      </div>
                    </a>
                  ) : (
                    <div key={res.id} className="res-tile pending">
                      <span className="icon-badge">
                        <Info size={16} />
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, color: '#1975AA' }}>
                          {res.title} <span className="pending-badge">URL Pending</span>
                        </div>
                        <div style={{ fontSize: 12, color: '#475569' }}>{res.description}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {(activePage === 'client-onboarding' || activePage === 'caregiver-onboarding') && (
          <section className="section-card">
            <div className="section-header">
              <div>
                <h1 className="section-title" style={{ fontSize: 24 }}>
                  {activePage === 'client-onboarding'
                    ? 'Client Onboarding Center'
                    : 'Caregiver Recruitment & Onboarding Center'}
                </h1>
                <p className="section-sub">
                  {activePage === 'client-onboarding'
                    ? 'Approved intake, admission, private pay, start-of-care, and payer-specific templates.'
                    : 'Approved application, credentialing, agreement, orientation, and activation templates.'}
                </p>
              </div>
            </div>

            {docError && (
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: 6,
                  background: '#FEE2E2',
                  color: '#B91C1C',
                  marginBottom: 14
                }}
              >
                {docError}
              </div>
            )}

            <div className="accordion-stack">
              {(activePage === 'client-onboarding'
                ? CLIENT_ONBOARDING_CATEGORIES
                : CAREGIVER_ONBOARDING_CATEGORIES
              ).map((cat) => {
                const sourceDocs =
                  authMode === 'authenticated'
                    ? documents
                    : (activePage === 'client-onboarding'
                        ? DEFAULT_CLIENT_ONBOARDING_DOCUMENTS
                        : DEFAULT_CAREGIVER_ONBOARDING_DOCUMENTS
                      ).map((d) => ({
                        ...d,
                        fileUrl: d.fileUrl || '',
                        onlineFormUrl: d.onlineFormUrl || '',
                        secureSendUrl: d.secureSendUrl || '',
                        eSignUrl: d.eSignUrl || '',
                        notes: d.notes || ''
                      }));

                const docs = sourceDocs.filter((d) => d.category === cat);
                const isExpanded = expandedDocCats.has(cat);

                return (
                  <div key={cat} className="cat-box">
                    <button
                      type="button"
                      className="cat-header"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedDocCats((prev) => {
                          const next = new Set(prev);
                          if (next.has(cat)) next.delete(cat);
                          else next.add(cat);
                          return next;
                        })
                      }
                    >
                      <div className="cat-left">
                        <span className="cat-icon">
                          <FileText size={16} />
                        </span>
                        <span style={{ fontWeight: 700, fontSize: 16 }}>{cat}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span className="count-pill">{docs.length}</span>
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </div>
                    </button>
                    {isExpanded && (
                      <div className="cat-body" style={{ overflowX: 'auto' }}>
                        <table className="doc-table">
                          <thead>
                            <tr>
                              <th>Document Title</th>
                              <th>Status</th>
                              <th>Version</th>
                              <th>Owner</th>
                              <th>Approval Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {docs.map((doc) => (
                              <tr key={doc.id}>
                                <td>
                                  <strong>{doc.title}</strong>
                                  {doc.notes && (
                                    <div style={{ fontSize: 12, color: '#B45309' }}>{doc.notes}</div>
                                  )}
                                </td>
                                <td>{doc.requiredStatus}</td>
                                <td>{doc.version}</td>
                                <td>{doc.owner}</td>
                                <td>{doc.approvalDate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activePage === 'admin' && canAccessAdmin && (
          <AdminPanel
            categories={displayCategories}
            applications={displayApps}
            announcements={displayAnnouncements}
            culture={displayCulture}
            resources={displayResources}
            onRefresh={loadFromBackend}
          />
        )}
      </main>

      <footer className="erc-footer">
        <div className="footer-grid">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={beLogo} alt="B&E Home Care logo" style={{ height: 40, width: 'auto' }} />
            <div>
              <div style={{ fontWeight: 700, color: '#1975AA' }}>B&amp;E Home Care</div>
              <div style={{ fontSize: 12, color: '#64748B' }}>Employee Resource Center</div>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Employee Centers</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
              <button type="button" className="btn-outline" onClick={() => setActivePage('home')}>
                Homepage
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setActivePage('client-onboarding')}
              >
                Client Onboarding Center
              </button>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Company &amp; Support</div>
            <div style={{ fontSize: 13, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <a
                href="https://www.besolutionshomecare.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                besolutionshomecare.com
              </a>
              <a href="mailto:care@besolutionshomecare.com">
                care@besolutionshomecare.com (confirm before production)
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} B&amp;E Home Care. All rights reserved.</span>
          <span>Powered by NestJS + PostgreSQL</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
