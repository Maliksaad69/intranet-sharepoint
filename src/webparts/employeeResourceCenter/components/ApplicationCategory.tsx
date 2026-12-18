import * as React from 'react';
import { Icon } from '@fluentui/react';
import { IApplication } from '../models/Application';
import { ICategory } from '../models/Category';
import { ApplicationItem } from './ApplicationItem';
import styles from './EmployeeResourceCenter.module.scss';

export interface IApplicationCategoryProps {
  category: ICategory;
  applications: IApplication[];
  isExpanded: boolean;
  onToggle: (categoryId: string) => void;
  favoriteIds: Set<string>;
  onToggleFavorite: (appId: string) => void;
}

export const ApplicationCategory: React.FC<IApplicationCategoryProps> = ({
  category,
  applications,
  isExpanded,
  onToggle,
  favoriteIds,
  onToggleFavorite
}) => {
  const panelId = `category-panel-${category.id}`;
  const headerId = `category-header-${category.id}`;

  return (
    <div className={styles.categoryAccordion}>
      <button
        id={headerId}
        type="button"
        className={styles.categoryHeader}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={() => onToggle(category.id)}
      >
        <div className={styles.categoryHeaderLeft}>
          <span className={styles.categoryIcon} aria-hidden="true">
            <Icon iconName={category.iconName || 'AppIconDefault'} />
          </span>
          <div className={styles.categoryTitleGroup}>
            <span className={styles.categoryName}>{category.name}</span>
            {category.description && (
              <span className={styles.categoryDescription}>{category.description}</span>
            )}
          </div>
        </div>

        <div className={styles.categoryHeaderRight}>
          <span className={styles.countBadge} aria-label={`${applications.length} applications`}>
            {applications.length}
          </span>
          <Icon
            iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
            className={styles.chevronIcon}
            aria-hidden="true"
          />
        </div>
      </button>

      {isExpanded && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          className={styles.categoryBody}
        >
          {applications.length === 0 ? (
            <div className={styles.emptyCategory}>
              No matching applications in this category.
            </div>
          ) : (
            <div className={styles.appList}>
              {applications.map((app) => (
                <ApplicationItem
                  key={app.id}
                  app={app}
                  isFavorite={favoriteIds.has(app.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
