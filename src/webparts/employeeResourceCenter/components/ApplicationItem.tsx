import * as React from 'react';
import { Icon } from '@fluentui/react';
import { IApplication } from '../models/Application';
import styles from './EmployeeResourceCenter.module.scss';

export interface IApplicationItemProps {
  app: IApplication;
  isFavorite: boolean;
  onToggleFavorite: (appId: string) => void;
}

export const ApplicationItem: React.FC<IApplicationItemProps> = ({
  app,
  isFavorite,
  onToggleFavorite
}) => {
  const hasValidUrl = Boolean(app.url && app.url.trim().length > 0 && !app.isPendingUrl);

  return (
    <div className={styles.appRow}>
      <div className={styles.appMain}>
        <span className={styles.appIconWrapper} aria-hidden="true">
          {app.logoUrl ? (
            <img src={app.logoUrl} alt="" className={styles.appCustomLogo} />
          ) : (
            <Icon iconName={app.iconName || 'Globe'} />
          )}
        </span>

        <div className={styles.appInfo}>
          {hasValidUrl ? (
            <a
              href={app.url}
              target={app.isExternal ? '_blank' : undefined}
              rel={app.isExternal ? 'noopener noreferrer' : undefined}
              className={styles.appLink}
            >
              <span className={styles.appName}>{app.name}</span>
              {app.isExternal && (
                <Icon
                  iconName="NavigateExternalInline"
                  className={styles.externalIcon}
                  aria-label="Opens in a new tab"
                />
              )}
            </a>
          ) : (
            <span className={styles.appNamePending}>
              {app.name}
              <span className={styles.pendingBadge}>URL Pending Confirmation</span>
            </span>
          )}

          {(app.description || app.pendingNote) && (
            <span className={styles.appDescription}>
              {app.description}
              {app.pendingNote ? ` • ${app.pendingNote}` : ''}
            </span>
          )}
        </div>
      </div>

      <div className={styles.appRowActions}>
        <button
          type="button"
          className={`${styles.favoriteBtn} ${isFavorite ? styles.favoriteBtnActive : ''}`}
          onClick={() => onToggleFavorite(app.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${app.name} from favorites` : `Pin ${app.name} to favorites`}
          title={isFavorite ? 'Remove from favorites' : 'Pin to favorites'}
        >
          <Icon iconName={isFavorite ? 'FavoriteStarFill' : 'FavoriteStar'} />
        </button>
      </div>
    </div>
  );
};
