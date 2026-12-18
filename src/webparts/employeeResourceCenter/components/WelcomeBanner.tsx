import * as React from 'react';
import { Icon } from '@fluentui/react';
import type { ActivePage } from './Header';
import styles from './EmployeeResourceCenter.module.scss';

export interface IWelcomeBannerProps {
  userDisplayName: string;
  onNavigate: (page: ActivePage) => void;
}

export const WelcomeBanner: React.FC<IWelcomeBannerProps> = ({ userDisplayName, onNavigate }) => {
  return (
    <section className={styles.welcomeBanner} aria-labelledby="welcome-heading">
      <div className={styles.welcomeContent}>
        <span className={styles.welcomeEyebrow}>
          Signed in as {userDisplayName}
        </span>
        <h1 id="welcome-heading" className={styles.welcomeTitle}>
          Welcome to B&amp;E Home Care
        </h1>
        <p className={styles.welcomeSubtitle}>
          Your central place for company tools, employee resources, announcements, and essential information.
        </p>
      </div>

      <div className={styles.welcomeQuickLinks}>
        <button
          type="button"
          className={styles.primaryCtaButton}
          onClick={() => onNavigate('client-onboarding')}
        >
          <Icon iconName="ContactCard" />
          <span>Client Onboarding Center</span>
        </button>
        <button
          type="button"
          className={styles.secondaryCtaButton}
          onClick={() => onNavigate('caregiver-onboarding')}
        >
          <Icon iconName="PeopleAdd" />
          <span>Caregiver Onboarding</span>
        </button>
      </div>
    </section>
  );
};
