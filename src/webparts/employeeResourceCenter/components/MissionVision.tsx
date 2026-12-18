import * as React from 'react';
import { Icon } from '@fluentui/react';
import { ICultureContent } from '../models/CultureContent';
import styles from './EmployeeResourceCenter.module.scss';

export interface IMissionVisionProps {
  culture: ICultureContent;
}

export const MissionVision: React.FC<IMissionVisionProps> = ({ culture }) => {
  return (
    <div className={styles.missionVisionRow}>
      <article className={styles.cultureCard} aria-labelledby="mission-heading">
        <div className={styles.cultureCardHeader}>
          <span className={styles.cultureIconBadge}>
            <Icon iconName="CompassNW" />
          </span>
          <h2 id="mission-heading" className={styles.cultureCardTitle}>
            {culture.missionTitle}
          </h2>
          {culture.isPlaceholder && (
            <span className={styles.placeholderTag}>Placeholder</span>
          )}
        </div>
        <p className={styles.cultureCardBody}>{culture.missionText}</p>
      </article>

      <article className={styles.cultureCard} aria-labelledby="vision-heading">
        <div className={styles.cultureCardHeader}>
          <span className={styles.cultureIconBadge}>
            <Icon iconName="Lightbulb" />
          </span>
          <h2 id="vision-heading" className={styles.cultureCardTitle}>
            {culture.visionTitle}
          </h2>
          {culture.isPlaceholder && (
            <span className={styles.placeholderTag}>Placeholder</span>
          )}
        </div>
        <p className={styles.cultureCardBody}>{culture.visionText}</p>
      </article>
    </div>
  );
};
