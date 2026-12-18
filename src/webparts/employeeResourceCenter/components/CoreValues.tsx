import * as React from 'react';
import { Icon } from '@fluentui/react';
import { ICultureContent } from '../models/CultureContent';
import styles from './EmployeeResourceCenter.module.scss';

export interface ICoreValuesProps {
  culture: ICultureContent;
}

export const CoreValues: React.FC<ICoreValuesProps> = ({ culture }) => {
  return (
    <section className={styles.coreValuesSection} aria-labelledby="core-values-heading">
      <div className={styles.coreValuesHeader}>
        <div className={styles.cultureCardHeader}>
          <span className={`${styles.cultureIconBadge} ${styles.cultureIconAccent}`}>
            <Icon iconName="Heart" />
          </span>
          <h2 id="core-values-heading" className={styles.cultureCardTitle}>
            {culture.coreValuesTitle}
          </h2>
          {culture.isPlaceholder && (
            <span className={styles.placeholderTag}>Placeholder</span>
          )}
        </div>
        {culture.lastUpdated && (
          <span className={styles.metaCaption}>Updated {culture.lastUpdated}</span>
        )}
      </div>

      <div className={styles.coreValuesGrid}>
        {culture.coreValues.map((val, index) => (
          <div key={val.id} className={styles.coreValueItem}>
            <span className={styles.coreValueIndex} aria-hidden="true">
              0{index + 1}
            </span>
            <div>
              <h3 className={styles.coreValueTitle}>{val.title}</h3>
              <p className={styles.coreValueDesc}>{val.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
