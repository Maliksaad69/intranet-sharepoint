import * as React from 'react';
import { Icon } from '@fluentui/react';
import { IApplication } from '../models/Application';
import { ApplicationItem } from './ApplicationItem';
import styles from './EmployeeResourceCenter.module.scss';

export interface IFavoritesProps {
  favoriteApps: IApplication[];
  favoriteIds: Set<string>;
  onToggleFavorite: (appId: string) => void;
  persistedInSharePoint: boolean;
}

export const Favorites: React.FC<IFavoritesProps> = ({
  favoriteApps,
  favoriteIds,
  onToggleFavorite,
  persistedInSharePoint
}) => {
  return (
    <div className={styles.favoritesPanel} aria-label="Pinned favorite applications">
      <div className={styles.favoritesHeader}>
        <div className={styles.favoritesTitleGroup}>
          <Icon iconName="FavoriteStarFill" className={styles.favoritesStarIcon} />
          <h3 className={styles.favoritesTitle}>Your Pinned Applications</h3>
          <span className={styles.countBadge}>{favoriteApps.length}</span>
        </div>
        <span className={styles.metaCaption}>
          {persistedInSharePoint
            ? 'Saved to your SharePoint profile'
            : 'Saved locally (ERCFavorites list pending provisioning)'}
        </span>
      </div>

      {favoriteApps.length === 0 ? (
        <div className={styles.emptyState}>
          <Icon iconName="FavoriteStar" className={styles.emptyStateIcon} />
          <p>
            You have no pinned applications yet. Click the star icon next to any application to pin it here for quick access.
          </p>
        </div>
      ) : (
        <div className={styles.appList}>
          {favoriteApps.map((app) => (
            <ApplicationItem
              key={`fav-${app.id}`}
              app={app}
              isFavorite={favoriteIds.has(app.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};
