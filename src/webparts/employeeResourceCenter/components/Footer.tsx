import * as React from 'react';
import { Icon } from '@fluentui/react';
import logoImg from '../assets/B&E LOGO.png';
import type { ActivePage } from './Header';
import styles from './EmployeeResourceCenter.module.scss';

export interface IFooterProps {
  onNavigate: (page: ActivePage) => void;
}

export const Footer: React.FC<IFooterProps> = ({ onNavigate }) => {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <img src={logoImg} alt="B&E Home Care logo" className={styles.footerLogo} />
          <div>
            <div className={styles.footerCompanyName}>B&amp;E Home Care</div>
            <div className={styles.footerTagline}>Employee Resource Center • Microsoft 365 Intranet</div>
          </div>
        </div>

        <div className={styles.footerColumn}>
          <h3 className={styles.footerHeading}>Employee Centers</h3>
          <ul className={styles.footerLinks}>
            <li>
              <button type="button" className={styles.footerLinkBtn} onClick={() => onNavigate('home')}>
                Intranet Homepage
              </button>
            </li>
            <li>
              <button type="button" className={styles.footerLinkBtn} onClick={() => onNavigate('client-onboarding')}>
                Client Onboarding Center
              </button>
            </li>
            <li>
              <button type="button" className={styles.footerLinkBtn} onClick={() => onNavigate('caregiver-onboarding')}>
                Caregiver Recruitment &amp; Onboarding
              </button>
            </li>
          </ul>
        </div>

        <div className={styles.footerColumn}>
          <h3 className={styles.footerHeading}>Company &amp; Support</h3>
          <ul className={styles.footerLinks}>
            <li>
              <a
                href="https://www.besolutionshomecare.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon iconName="Globe" /> besolutionshomecare.com
              </a>
            </li>
            <li>
              <a href="mailto:care@besolutionshomecare.com">
                <Icon iconName="Mail" /> care@besolutionshomecare.com
              </a>
              <span className={styles.footerNote}> (Confirm before production)</span>
            </li>
            <li>
              <a
                href="https://id.atlassian.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon iconName="Headset" /> IT Support (Jira)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>&copy; {new Date().getFullYear()} B&amp;E Home Care. All rights reserved.</span>
        <span>Internal use only • Protected by Microsoft 365 &amp; SharePoint permissions</span>
      </div>
    </footer>
  );
};
