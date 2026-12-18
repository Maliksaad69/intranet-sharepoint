import * as React from 'react';
import { Icon, Persona, PersonaSize, SearchBox } from '@fluentui/react';
import logoImg from '../assets/B&E LOGO.png';
import { IEmployeeContext } from '../models/Employee';
import styles from './EmployeeResourceCenter.module.scss';

export type ActivePage = 'home' | 'client-onboarding' | 'caregiver-onboarding' | 'admin';

export interface IHeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  employee: IEmployeeContext;
  canAdminister: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Header: React.FC<IHeaderProps> = ({
  activePage,
  onNavigate,
  employee,
  canAdminister,
  searchQuery,
  onSearchChange
}) => {
  const handleLogoClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    onNavigate('home');
  };

  const handleHeaderSearch = (value?: string): void => {
    onSearchChange(value || '');
    if (activePage !== 'home' && value && value.trim().length > 0) {
      onNavigate('home');
    }
  };

  return (
    <header className={styles.header} role="banner">
      <div className={styles.headerTop}>
        <div className={styles.brandBlock}>
          <button
            type="button"
            className={styles.logoButton}
            onClick={handleLogoClick}
            aria-label="B&E Home Care Employee Resource Center Home"
          >
            <img
              src={logoImg}
              alt="B&E Home Care official logo"
              className={styles.brandLogo}
            />
            <div className={styles.brandText}>
              <span className={styles.companyName}>B&amp;E Home Care</span>
              <span className={styles.portalSubtitle}>Employee Resource Center</span>
            </div>
          </button>
        </div>

        <div className={styles.headerSearch}>
          <SearchBox
            placeholder="Search applications..."
            ariaLabel="Search applications across all categories"
            value={searchQuery}
            onChange={(_, newValue) => handleHeaderSearch(newValue)}
            onClear={() => handleHeaderSearch('')}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.headerActions}>
          <a
            href="https://outlook.office.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.headerActionLink}
            aria-label="Open Outlook in a new tab"
          >
            <Icon iconName="OutlookLogo" className={styles.actionIcon} />
            <span className={styles.actionLabel}>Outlook</span>
          </a>

          <a
            href="https://www.besolutionshomecare.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.headerActionLink}
            aria-label="Open B&E Home Care public website in a new tab"
          >
            <Icon iconName="Globe" className={styles.actionIcon} />
            <span className={styles.actionLabel}>Website</span>
          </a>

          <div className={styles.userPersona} title={`${employee.displayName} (${employee.roles.join(', ')})`}>
            <Persona
              text={employee.displayName}
              secondaryText={employee.roles[0] || 'Employee'}
              size={PersonaSize.size32}
              hidePersonaDetails={false}
            />
          </div>
        </div>
      </div>

      <nav className={styles.navBar} aria-label="Primary intranet navigation">
        <ul className={styles.navList}>
          <li>
            <button
              type="button"
              className={`${styles.navItem} ${activePage === 'home' ? styles.navItemActive : ''}`}
              onClick={() => onNavigate('home')}
              aria-current={activePage === 'home' ? 'page' : undefined}
            >
              <Icon iconName="Home" />
              <span>Homepage</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`${styles.navItem} ${activePage === 'client-onboarding' ? styles.navItemActive : ''}`}
              onClick={() => onNavigate('client-onboarding')}
              aria-current={activePage === 'client-onboarding' ? 'page' : undefined}
            >
              <Icon iconName="ContactCard" />
              <span>Client Onboarding Center</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`${styles.navItem} ${activePage === 'caregiver-onboarding' ? styles.navItemActive : ''}`}
              onClick={() => onNavigate('caregiver-onboarding')}
              aria-current={activePage === 'caregiver-onboarding' ? 'page' : undefined}
            >
              <Icon iconName="PeopleAdd" />
              <span>Caregiver Recruitment &amp; Onboarding</span>
            </button>
          </li>
          {canAdminister && (
            <li>
              <button
                type="button"
                className={`${styles.navItem} ${activePage === 'admin' ? styles.navItemActive : ''}`}
                onClick={() => onNavigate('admin')}
                aria-current={activePage === 'admin' ? 'page' : undefined}
              >
                <Icon iconName="Admin" />
                <span>Admin Center</span>
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};
