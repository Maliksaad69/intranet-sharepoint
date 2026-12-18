import * as React from 'react';
import { DEFAULT_APPLICATIONS, DEFAULT_CATEGORIES, DEFAULT_ROLE_MAPPINGS } from '../data/defaultApplications';
import { DEFAULT_CULTURE_CONTENT, DEFAULT_EMPLOYEE_RESOURCES, SAMPLE_ANNOUNCEMENTS } from '../data/defaultCulture';
import { IAnnouncement } from '../models/Announcement';
import { IApplication } from '../models/Application';
import { ICategory } from '../models/Category';
import { ICultureContent, IEmployeeResourceLink } from '../models/CultureContent';
import { IEmployeeContext, IRoleMapping } from '../models/Employee';
import { AnnouncementService } from '../services/AnnouncementService';
import { ApplicationService } from '../services/ApplicationService';
import { CultureService } from '../services/CultureService';
import { DocumentService } from '../services/DocumentService';
import { FavoritesService } from '../services/FavoritesService';
import { PermissionService } from '../services/PermissionService';
import { SharePointService } from '../services/SharePointService';
import { AdminDashboard } from './AdminDashboard';
import { Announcements } from './Announcements';
import { ApplicationDirectory } from './ApplicationDirectory';
import { CaregiverOnboardingCenter } from './CaregiverOnboardingCenter';
import { ClientOnboardingCenter } from './ClientOnboardingCenter';
import { CoreValues } from './CoreValues';
import styles from './EmployeeResourceCenter.module.scss';
import { EmployeeResources } from './EmployeeResources';
import { Footer } from './Footer';
import { ActivePage, Header } from './Header';
import type { IEmployeeResourceCenterProps } from './IEmployeeResourceCenterProps';
import { MissionVision } from './MissionVision';
import { WelcomeBanner } from './WelcomeBanner';

const EmployeeResourceCenter: React.FC<IEmployeeResourceCenterProps> = ({
  userDisplayName,
  context
}) => {
  const spService = React.useMemo(() => new SharePointService(context), [context]);
  const appService = React.useMemo(() => new ApplicationService(spService), [spService]);
  const favoritesService = React.useMemo(() => new FavoritesService(spService), [spService]);
  const announcementService = React.useMemo(() => new AnnouncementService(spService), [spService]);
  const cultureService = React.useMemo(() => new CultureService(spService), [spService]);
  const documentService = React.useMemo(() => new DocumentService(spService), [spService]);
  const permissionService = React.useMemo(() => new PermissionService(spService), [spService]);

  const [activePage, setActivePage] = React.useState<ActivePage>('home');
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [directoryError, setDirectoryError] = React.useState<string | undefined>(undefined);

  const [employee, setEmployee] = React.useState<IEmployeeContext>({
    displayName: userDisplayName || 'Employee',
    email: '',
    loginName: userDisplayName || 'employee',
    isSiteAdmin: false,
    sharePointGroups: [],
    roles: ['Office Staff']
  });
  const [roleMappings, setRoleMappings] = React.useState<IRoleMapping[]>(DEFAULT_ROLE_MAPPINGS);

  const [categories, setCategories] = React.useState<ICategory[]>(DEFAULT_CATEGORIES);
  const [applications, setApplications] = React.useState<IApplication[]>(DEFAULT_APPLICATIONS);
  const [favoriteIds, setFavoriteIds] = React.useState<Set<string>>(new Set());
  const [favoritesPersistedInSP, setFavoritesPersistedInSP] = React.useState<boolean>(false);

  const [announcements, setAnnouncements] = React.useState<IAnnouncement[]>(SAMPLE_ANNOUNCEMENTS);
  const [announcementsFromSP, setAnnouncementsFromSP] = React.useState<boolean>(false);

  const [culture, setCulture] = React.useState<ICultureContent>(DEFAULT_CULTURE_CONTENT);
  const [cultureSpItemId, setCultureSpItemId] = React.useState<number | undefined>(undefined);

  const [resources, setResources] = React.useState<IEmployeeResourceLink[]>(DEFAULT_EMPLOYEE_RESOURCES);

  const loadAllData = React.useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setDirectoryError(undefined);
    try {
      const [
        empCtx,
        roleRes,
        dirRes,
        annRes,
        cultRes,
        resLinks
      ] = await Promise.all([
        permissionService.getEmployeeContext(),
        permissionService.getRoleMappings(),
        appService.loadDirectoryData(false),
        announcementService.loadAnnouncements(6),
        cultureService.loadCultureContent(),
        appService.loadEmployeeResources()
      ]);

      setEmployee(empCtx);
      setRoleMappings(roleRes.mappings);
      setCategories(dirRes.categories);
      setApplications(dirRes.applications);
      if (dirRes.error) {
        setDirectoryError(dirRes.error);
      }
      setAnnouncements(annRes.announcements);
      setAnnouncementsFromSP(annRes.fromSharePoint);
      setCulture(cultRes.content);
      setCultureSpItemId(cultRes.spItemId);
      setResources(resLinks.resources);

      const favRes = await favoritesService.loadFavorites(empCtx.loginName);
      setFavoriteIds(new Set(favRes.favoriteIds));
      setFavoritesPersistedInSP(favRes.persistedInSharePoint);
    } catch (err) {
      setDirectoryError(
        err instanceof Error ? err.message : 'Unable to load SharePoint intranet data.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [
    announcementService,
    appService,
    cultureService,
    favoritesService,
    permissionService
  ]);

  React.useEffect(() => {
    loadAllData().catch(() => undefined);
  }, [loadAllData]);

  const canAdminister = React.useMemo(
    () => permissionService.canUserAdminister(employee, roleMappings),
    [employee, permissionService, roleMappings]
  );

  const visibleCategories = React.useMemo(() => {
    const allowedIds = permissionService.getAllowedCategoryIds(employee, roleMappings);
    if (allowedIds.size === 0) {
      return categories;
    }
    return categories.filter((c) => allowedIds.has(c.id));
  }, [categories, employee, permissionService, roleMappings]);

  const handleToggleFavorite = async (appId: string): Promise<void> => {
    const next = new Set(favoriteIds);
    if (next.has(appId)) {
      next.delete(appId);
    } else {
      next.add(appId);
    }
    setFavoriteIds(next);

    try {
      const saveResult = await favoritesService.saveFavorites(
        employee.loginName,
        Array.from(next)
      );
      setFavoritesPersistedInSP(saveResult.persistedInSharePoint);
    } catch {
      // Keep UI responsive; SharePoint write error will be surfaced on next sync if needed
    }
  };

  return (
    <div className={styles.employeeResourceCenter}>
      <Header
        activePage={activePage}
        onNavigate={setActivePage}
        employee={employee}
        canAdminister={canAdminister}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className={styles.mainContainer}>
        {activePage === 'home' && (
          <>
            <WelcomeBanner
              userDisplayName={employee.displayName}
              onNavigate={setActivePage}
            />
            <MissionVision culture={culture} />
            <CoreValues culture={culture} />
            <ApplicationDirectory
              categories={visibleCategories}
              applications={applications}
              favoriteIds={favoriteIds}
              onToggleFavorite={(id) => { handleToggleFavorite(id).catch(() => undefined); }}
              persistedInSharePoint={favoritesPersistedInSP}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              isLoading={isLoading}
              error={directoryError}
            />
            <Announcements
              announcements={announcements}
              fromSharePoint={announcementsFromSP}
            />
            <EmployeeResources resources={resources} />
          </>
        )}

        {activePage === 'client-onboarding' && (
          <ClientOnboardingCenter
            documentService={documentService}
            canAdminister={canAdminister}
          />
        )}

        {activePage === 'caregiver-onboarding' && (
          <CaregiverOnboardingCenter
            documentService={documentService}
            canAdminister={canAdminister}
          />
        )}

        {activePage === 'admin' && canAdminister && (
          <AdminDashboard
            employee={employee}
            categories={categories}
            applications={applications}
            announcements={announcements}
            culture={culture}
            cultureSpItemId={cultureSpItemId}
            resources={resources}
            roleMappings={roleMappings}
            spService={spService}
            appService={appService}
            announcementService={announcementService}
            cultureService={cultureService}
            permissionService={permissionService}
            onRefreshAll={loadAllData}
          />
        )}
      </main>

      <Footer onNavigate={setActivePage} />
    </div>
  );
};

export default EmployeeResourceCenter;
