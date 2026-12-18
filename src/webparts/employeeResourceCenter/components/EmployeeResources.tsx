import * as React from 'react';
import { Icon } from '@fluentui/react';
import { IEmployeeResourceLink } from '../models/CultureContent';
import styles from './EmployeeResourceCenter.module.scss';

export interface IEmployeeResourcesProps {
  resources: IEmployeeResourceLink[];
}

export const EmployeeResources: React.FC<IEmployeeResourcesProps> = ({ resources }) => {
  return (
    <section className={styles.sectionCard} aria-labelledby="resources-heading">
      <div className={styles.sectionHeader}>
        <div>
          <h2 id="resources-heading" className={styles.sectionTitle}>
            Employee Resources
          </h2>
          <p className={styles.sectionSubtitle}>
            Quick shortcuts to training, policies, internal directories, and support.
          </p>
        </div>
      </div>

      <div className={styles.resourcesGrid}>
        {resources.map((res) => {
          const hasUrl = Boolean(res.url && res.url.trim().length > 0 && !res.isPlaceholderUrl);
          const isAnchor = Boolean(res.url && res.url.startsWith('#'));

          if (!hasUrl) {
            return (
              <div key={res.id} className={`${styles.resourceTile} ${styles.resourceTilePending}`}>
                <span className={styles.resourceIconBadge} aria-hidden="true">
                  <Icon iconName={res.iconName || 'Link'} />
                </span>
                <div className={styles.resourceContent}>
                  <div className={styles.resourceTitleRow}>
                    <span className={styles.resourceTitle}>{res.title}</span>
                    <span className={styles.pendingBadge}>URL Pending</span>
                  </div>
                  <p className={styles.resourceDesc}>{res.description}</p>
                </div>
              </div>
            );
          }

          return (
            <a
              key={res.id}
              href={res.url}
              target={res.isExternal && !isAnchor ? '_blank' : undefined}
              rel={res.isExternal && !isAnchor ? 'noopener noreferrer' : undefined}
              className={styles.resourceTile}
            >
              <span className={styles.resourceIconBadge} aria-hidden="true">
                <Icon iconName={res.iconName || 'Link'} />
              </span>
              <div className={styles.resourceContent}>
                <div className={styles.resourceTitleRow}>
                  <span className={styles.resourceTitle}>{res.title}</span>
                  {res.isExternal && !isAnchor && (
                    <Icon iconName="NavigateExternalInline" className={styles.externalIcon} />
                  )}
                </div>
                <p className={styles.resourceDesc}>{res.description}</p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
