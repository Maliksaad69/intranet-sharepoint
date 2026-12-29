'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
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
import {
  apiClient,
  type IApiAnnouncement,
  type IApiApplication,
  type IApiCategory,
  type IApiCulture,
  type IApiDocument,
  type IApiResource,
  type IApiUser
} from '@/lib/apiClient';
import { AdminPanel } from '@/components/AdminPanel';

type PageView = 'home' | 'client-onboarding' | 'caregiver-onboarding' | 'management-kpi' | 'admin';

const CLIENT_CATEGORIES = [
  'Client Agreement Forms',
  'Intake & Referral',
  'Admission',
  'Private Pay',
  'Start of Care',
  'Payer-Specific'
];

const CAREGIVER_CATEGORIES = [
  'Job Application',
  'Application',
  'Credentials',
  'Agreements',
  'Orientation',
  'Activation'
];

export default function HomePage() {
  const [authState, setAuthState] = useState<'loading' | 'login' | 'authenticated'>('loading');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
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

  const [activePage, setActivePage] = useState<PageView>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'all' | 'favorites'>('all');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    () => new Set(['daily-operations'])
  );
  const [expandedDocCats, setExpandedDocCats] = useState<Set<string>>(
    () => new Set(['Client Agreement Forms', 'Job Application', 'Intake & Referral', 'Application'])
  );

  const loadBootstrap = useCallback(async () => {
    try {
      const data = await apiClient.getBootstrap();
      setCurrentUser(data.user);
      setCategories(data.categories);
      setApplications(data.applications);
      setFavoriteIds(new Set(data.favoriteAppIds));
      setCulture(data.culture);
      setAnnouncements(data.announcements);
      setResources(data.resources);
      setAuthState('authenticated');
    } catch {
      setAuthState('login');
    }
  }, []);

  useEffect(() => {
    void loadBootstrap();
  }, [loadBootstrap]);

  useEffect(() => {
    if (authState !== 'authenticated') return;
    apiClient.heartbeat().catch(() => undefined);
    const interval = window.setInterval(() => {
      apiClient.heartbeat().catch(() => undefined);
    }, 20000);
    return () => window.clearInterval(interval);
  }, [authState]);

  useEffect(() => {
    if (authState !== 'authenticated') return;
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
  }, [activePage, authState]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      await apiClient.login(loginEmail, loginPassword);
      await loadBootstrap();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Sign-in failed.');
    }
  };

  const handleLogout = async () => {
    await apiClient.logout();
    setCurrentUser(null);
    setActivePage('home');
    setAuthState('login');
  };

  const openDailyOperations = () => {
    setActivePage('home');
    setViewMode('all');
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      next.add('daily-operations');
      return next;
    });
    window.setTimeout(() => {
      const el = document.getElementById('category-daily-operations');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const toggleFavorite = async (appId: string) => {
    const res = await apiClient.toggleFavorite(appId);
    setFavoriteIds(new Set(res.favoriteAppIds));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredApps = useMemo(
    () =>
      applications.filter((app) => {
        if (!normalizedQuery) return true;
        return (
          app.name.toLowerCase().includes(normalizedQuery) ||
          app.description.toLowerCase().includes(normalizedQuery)
        );
      }),
    [applications, normalizedQuery]
  );

  const favoriteApps = useMemo(
    () => filteredApps.filter((app) => favoriteIds.has(app.id)),
    [filteredApps, favoriteIds]
  );

  if (authState === 'loading') {
    return (
      <div className="erc-root" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p>Loading B&amp;E Home Care Employee Resource Center...</p>
      </div>
    );
  }

  if (authState === 'login') {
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
            <img src="/be-logo.png" alt="B&E Home Care logo" className="erc-logo" />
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
                placeholder="name@besolutionshomecare.com"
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
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
              <Lock size={15} /> Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  const canAccessAdmin = Boolean(currentUser?.role?.isAdminRole);
  const userName = currentUser?.fullName || 'Employee';
  const userRoleName = currentUser?.role?.name || 'Staff';

  return (
    <div className="erc-root">
      <div className="preview-banner">
        <span>
          B&amp;E Home Care Intranet • Signed in as {currentUser?.email} ({userRoleName})
        </span>
        <button
          type="button"
          className="preview-role-select"
          style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          onClick={() => void handleLogout()}
        >
          <LogOut size={12} /> Sign Out
        </button>
      </div>

      <header className="erc-header">
        <div className="erc-header-top">
          <button type="button" className="erc-logo-btn" onClick={() => setActivePage('home')}>
            <img src="/be-logo.png" alt="B&E Home Care official logo" className="erc-logo" />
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
              className="erc-nav-btn"
              onClick={openDailyOperations}
            >
              <Shield size={15} /> Daily Operations &amp; Communication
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
            {(canAccessAdmin || categories.some((c) => c.key === 'management-kpi')) && (
              <button
                type="button"
                className={`erc-nav-btn ${activePage === 'management-kpi' ? 'active' : ''}`}
                onClick={() => setActivePage('management-kpi')}
              >
                <BarChart3 size={15} /> Management KPI
              </button>
            )}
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

            {culture && (
              <>
                <div className="mv-grid">
                  <article className="culture-card">
                    <div className="culture-header">
                      <span className="icon-badge">
                        <Compass size={18} />
                      </span>
                      <h2 style={{ margin: 0, fontSize: 18 }}>{culture.missionTitle}</h2>
                      {culture.isPlaceholder && (
                        <span className="placeholder-pill">Placeholder</span>
                      )}
                    </div>
                    <p style={{ margin: 0, fontSize: 14, color: '#475569' }}>
                      {culture.missionText}
                    </p>
                  </article>

                  <article className="culture-card">
                    <div className="culture-header">
                      <span className="icon-badge">
                        <Lightbulb size={18} />
                      </span>
                      <h2 style={{ margin: 0, fontSize: 18 }}>{culture.visionTitle}</h2>
                      {culture.isPlaceholder && (
                        <span className="placeholder-pill">Placeholder</span>
                      )}
                    </div>
                    <p style={{ margin: 0, fontSize: 14, color: '#475569' }}>
                      {culture.visionText}
                    </p>
                  </article>
                </div>

                <section className="culture-card values">
                  <div className="culture-header">
                    <span className="icon-badge accent">
                      <Heart size={18} />
                    </span>
                    <h2 style={{ margin: 0, fontSize: 18 }}>{culture.coreValuesTitle}</h2>
                    {culture.isPlaceholder && (
                      <span className="placeholder-pill">Placeholder</span>
                    )}
                  </div>
                  <div className="cv-grid">
                    {culture.coreValuesJson.map((cv, idx) => (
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
              </>
            )}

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
                      onClick={() => setExpandedCategories(new Set(categories.map((c) => c.key)))}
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
                        className={`star-btn ${favoriteIds.has(app.id) ? 'active' : ''}`}
                        onClick={() => void toggleFavorite(app.id)}
                        aria-label={`Toggle favorite for ${app.name}`}
                      >
                        <Star size={16} fill={favoriteIds.has(app.id) ? '#F39A32' : 'none'} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="accordion-stack">
                  {categories.map((cat) => {
                    const apps = filteredApps.filter((a) => a.categoryKey === cat.key);
                    if (normalizedQuery && apps.length === 0) return null;
                    const isExpanded = normalizedQuery ? true : expandedCategories.has(cat.key);
                    return (
                      <div
                        key={cat.key}
                        id={`category-${cat.key}`}
                        className="cat-box"
                        style={{ scrollMarginTop: 120 }}
                      >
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
                                    className={`star-btn ${favoriteIds.has(app.id) ? 'active' : ''}`}
                                    onClick={() => void toggleFavorite(app.id)}
                                    aria-label={`Toggle favorite for ${app.name}`}
                                  >
                                    <Star
                                      size={16}
                                      fill={favoriteIds.has(app.id) ? '#F39A32' : 'none'}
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
                {announcements.map((ann) => (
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
                {resources.map((res) => {
                  const hasUrl = Boolean(res.url && !res.isPlaceholderUrl);
                  if (res.url === '#caregiver-onboarding') {
                    return (
                      <button
                        key={res.id}
                        type="button"
                        className="res-tile"
                        style={{ background: '#FFFFFF', textAlign: 'left', cursor: 'pointer' }}
                        onClick={() => setActivePage('caregiver-onboarding')}
                      >
                        <span className="icon-badge">
                          <ExternalLink size={16} />
                        </span>
                        <div>
                          <div style={{ fontWeight: 700, color: '#1975AA' }}>{res.title}</div>
                          <div style={{ fontSize: 12, color: '#475569' }}>{res.description}</div>
                        </div>
                      </button>
                    );
                  }
                  if (res.url === '#client-onboarding') {
                    return (
                      <button
                        key={res.id}
                        type="button"
                        className="res-tile"
                        style={{ background: '#FFFFFF', textAlign: 'left', cursor: 'pointer' }}
                        onClick={() => setActivePage('client-onboarding')}
                      >
                        <span className="icon-badge">
                          <ExternalLink size={16} />
                        </span>
                        <div>
                          <div style={{ fontWeight: 700, color: '#1975AA' }}>{res.title}</div>
                          <div style={{ fontSize: 12, color: '#475569' }}>{res.description}</div>
                        </div>
                      </button>
                    );
                  }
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
              {(() => {
                const baseCats =
                  activePage === 'client-onboarding' ? CLIENT_CATEGORIES : CAREGIVER_CATEGORIES;
                const extraCats = Array.from(
                  new Set(documents.map((d) => d.category))
                ).filter((c) => baseCats.indexOf(c) === -1);
                return [...baseCats, ...extraCats];
              })().map(
                (cat) => {
                  const docs = documents.filter((d) => d.category === cat);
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
                                <th>Link / Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {docs.map((doc) => {
                                const primaryUrl = doc.onlineFormUrl || doc.fileUrl || doc.eSignUrl || doc.secureSendUrl;
                                const isProtocolLink = primaryUrl.startsWith('tel:') || primaryUrl.startsWith('mailto:');
                                return (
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
                                  <td>
                                    {primaryUrl ? (
                                      <a
                                        href={primaryUrl}
                                        target={isProtocolLink ? undefined : '_blank'}
                                        rel={isProtocolLink ? undefined : 'noopener noreferrer'}
                                        className="app-link"
                                        style={{ whiteSpace: 'nowrap' }}
                                      >
                                        {doc.eSignUrl && !doc.fileUrl ? 'Open Form / Sign' : 'Open Link'}{' '}
                                        <ExternalLink size={12} />
                                      </a>
                                    ) : (
                                      <span style={{ fontSize: 12, color: '#64748B' }}>—</span>
                                    )}
                                  </td>
                                </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  );
                }
              )}
            </div>
          </section>
        )}

        {activePage === 'management-kpi' && (
          <section className="section-card">
            <div className="section-header">
              <div>
                <h1 className="section-title" style={{ fontSize: 24 }}>
                  Management KPI
                </h1>
                <p className="section-sub">
                  Executive dashboards, operational metrics, and management KPI reports.
                </p>
              </div>
              {canAccessAdmin && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setActivePage('admin')}
                >
                  <Settings size={15} /> Manage KPI Links
                </button>
              )}
            </div>

            {(() => {
              const kpiApps = applications.filter((a) => a.categoryKey === 'management-kpi');
              if (kpiApps.length === 0) {
                return (
                  <div
                    style={{
                      padding: 28,
                      textAlign: 'center',
                      border: '1px dashed #DDE2E5',
                      borderRadius: 10,
                      color: '#64748B',
                      fontSize: 14
                    }}
                  >
                    No Management KPI links have been added yet.
                    {canAccessAdmin && (
                      <div style={{ marginTop: 8 }}>
                        Go to <strong>Admin Panel → Application Links</strong> and choose category{' '}
                        <strong>Management KPI</strong> to add links here.
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <div className="app-grid">
                  {kpiApps.map((app) => (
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
                        <div style={{ fontSize: 12, color: '#64748B' }}>
                          {app.description}
                          {app.pendingNote ? ` • ${app.pendingNote}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`star-btn ${favoriteIds.has(app.id) ? 'active' : ''}`}
                        onClick={() => void toggleFavorite(app.id)}
                        aria-label={`Toggle favorite for ${app.name}`}
                      >
                        <Star size={16} fill={favoriteIds.has(app.id) ? '#F39A32' : 'none'} />
                      </button>
                    </div>
                  ))}
                </div>
              );
            })()}
          </section>
        )}

        {activePage === 'admin' && canAccessAdmin && (
          <AdminPanel
            categories={categories}
            applications={applications}
            announcements={announcements}
            culture={culture}
            resources={resources}
            onRefresh={loadBootstrap}
          />
        )}
      </main>

      <footer className="erc-footer">
        <div className="footer-grid">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="/be-logo.png" alt="B&E Home Care logo" style={{ height: 40, width: 'auto' }} />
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
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Offices &amp; Support</div>
            <div style={{ fontSize: 13, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <a
                href="https://www.besolutionshomecare.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                besolutionshomecare.com
              </a>
              <a href="mailto:care@besolutionshomecare.com">care@besolutionshomecare.com</a>
              <span style={{ color: '#475569' }}>
                Jacksonville: 10175 Fortune Pkwy, Unit 1103 • (904) 222-0644
              </span>
              <span style={{ color: '#475569' }}>
                Gainesville: 300 E University Ave, Ste 180 • (352) 244-8809
              </span>
              <span style={{ color: '#64748B', fontSize: 12 }}>FL License #299995182</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} B&amp;E Home Care. All rights reserved.</span>
          <span>B&amp;E Home Care Employee Resource Center</span>
        </div>
      </footer>
    </div>
  );
}
