import * as React from 'react';
import {
  DefaultButton,
  Icon,
  MessageBar,
  MessageBarType,
  SearchBox,
  Spinner,
  SpinnerSize
} from '@fluentui/react';
import { IApplication } from '../models/Application';
import { ICategory } from '../models/Category';
import { ApplicationCategory } from './ApplicationCategory';
import { Favorites } from './Favorites';
import styles from './EmployeeResourceCenter.module.scss';

export interface IApplicationDirectoryProps {
  categories: ICategory[];
  applications: IApplication[];
  favoriteIds: Set<string>;
  onToggleFavorite: (appId: string) => void;
  persistedInSharePoint: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isLoading: boolean;
  error?: string;
}

export const ApplicationDirectory: React.FC<IApplicationDirectoryProps> = ({
  categories,
  applications,
  favoriteIds,
  onToggleFavorite,
  persistedInSharePoint,
  searchQuery,
  onSearchChange,
  isLoading,
  error
}) => {
  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(() => {
    const initial = new Set<string>();
    for (const cat of categories) {
      if (cat.isDefaultExpanded) {
        initial.add(cat.id);
      }
    }
    return initial;
  });

  const [viewMode, setViewMode] = React.useState<'all' | 'favorites'>('all');

  // Ensure default expanded category is initialized when categories load asynchronously
  React.useEffect(() => {
    setExpandedIds((prev) => {
      if (prev.size > 0) return prev;
      const next = new Set<string>();
      for (const cat of categories) {
        if (cat.isDefaultExpanded) {
          next.add(cat.id);
        }
      }
      return next;
    });
  }, [categories]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredApps = React.useMemo(() => {
    return applications.filter((app) => {
      if (!app.isEnabled) return false;
      if (!normalizedQuery) return true;
      return (
        app.name.toLowerCase().includes(normalizedQuery) ||
        (app.description ? app.description.toLowerCase().includes(normalizedQuery) : false)
      );
    });
  }, [applications, normalizedQuery]);

  const favoriteApps = React.useMemo(() => {
    return filteredApps.filter((app) => favoriteIds.has(app.id));
  }, [filteredApps, favoriteIds]);

  const appsByCategory = React.useMemo(() => {
    const map = new Map<string, IApplication[]>();
    for (const cat of categories) {
      map.set(cat.id, []);
    }
    for (const app of filteredApps) {
      const list = map.get(app.categoryId);
      if (list) {
        list.push(app);
      }
    }
    return map;
  }, [categories, filteredApps]);

  const visibleCategories = React.useMemo(() => {
    if (!normalizedQuery) return categories;
    return categories.filter((cat) => (appsByCategory.get(cat.id)?.length || 0) > 0);
  }, [categories, appsByCategory, normalizedQuery]);

  const handleToggleCategory = (categoryId: string): void => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  const handleExpandAll = (): void => {
    setExpandedIds(new Set(categories.map((c) => c.id)));
  };

  const handleCollapseAll = (): void => {
    setExpandedIds(new Set());
  };

  return (
    <section className={styles.sectionCard} aria-labelledby="directory-heading">
      <div className={styles.sectionHeader}>
        <div>
          <h2 id="directory-heading" className={styles.sectionTitle}>
            Employee Application Directory
          </h2>
          <p className={styles.sectionSubtitle}>
            Launch daily operations, HR, payer, compliance, and administration portals.
          </p>
        </div>

        <div className={styles.directoryToolbar}>
          <div className={styles.viewTabs} role="tablist" aria-label="Directory view filter">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'all'}
              className={`${styles.viewTab} ${viewMode === 'all' ? styles.viewTabActive : ''}`}
              onClick={() => setViewMode('all')}
            >
              <Icon iconName="AppIconDefaultList" />
              <span>All Categories ({filteredApps.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'favorites'}
              className={`${styles.viewTab} ${viewMode === 'favorites' ? styles.viewTabActive : ''}`}
              onClick={() => setViewMode('favorites')}
            >
              <Icon iconName="FavoriteStarFill" />
              <span>Favorites ({favoriteApps.length})</span>
            </button>
          </div>
        </div>
      </div>

      <div className={styles.directoryControls}>
        <div className={styles.directorySearchBox}>
          <SearchBox
            placeholder="Filter applications by name (e.g., SwyftOps, VA, Viventium, Jira)..."
            ariaLabel="Filter applications by name"
            value={searchQuery}
            onChange={(_, newValue) => onSearchChange(newValue || '')}
            onClear={() => onSearchChange('')}
          />
        </div>

        {viewMode === 'all' && (
          <div className={styles.expandControls}>
            <DefaultButton
              text="Expand All"
              iconProps={{ iconName: 'DoubleChevronDown' }}
              onClick={handleExpandAll}
              className={styles.outlineButton}
            />
            <DefaultButton
              text="Collapse All"
              iconProps={{ iconName: 'DoubleChevronUp' }}
              onClick={handleCollapseAll}
              className={styles.outlineButton}
            />
          </div>
        )}
      </div>

      {error && (
        <MessageBar messageBarType={MessageBarType.warning} isMultiline={false} className={styles.alertBar}>
          {error}
        </MessageBar>
      )}

      {isLoading ? (
        <div className={styles.loadingState}>
          <Spinner size={SpinnerSize.large} label="Loading B&E Home Care application directory..." />
        </div>
      ) : viewMode === 'favorites' ? (
        <Favorites
          favoriteApps={favoriteApps}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          persistedInSharePoint={persistedInSharePoint}
        />
      ) : visibleCategories.length === 0 ? (
        <div className={styles.emptyState}>
          <Icon iconName="Search" className={styles.emptyStateIcon} />
          <p>
            No applications matched &ldquo;{searchQuery}&rdquo;. Try a different keyword or clear the search filter.
          </p>
        </div>
      ) : (
        <div className={styles.accordionStack}>
          {visibleCategories.map((category) => {
            const catApps = appsByCategory.get(category.id) || [];
            // Auto-expand matching categories while searching
            const isExpanded = normalizedQuery ? true : expandedIds.has(category.id);

            return (
              <ApplicationCategory
                key={category.id}
                category={category}
                applications={catApps}
                isExpanded={isExpanded}
                onToggle={handleToggleCategory}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};
