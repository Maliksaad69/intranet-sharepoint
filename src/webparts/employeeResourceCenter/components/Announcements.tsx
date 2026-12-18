import * as React from 'react';
import { DefaultButton, Dialog, DialogFooter, DialogType, Icon } from '@fluentui/react';
import { IAnnouncement } from '../models/Announcement';
import styles from './EmployeeResourceCenter.module.scss';

export interface IAnnouncementsProps {
  announcements: IAnnouncement[];
  fromSharePoint: boolean;
}

export const Announcements: React.FC<IAnnouncementsProps> = ({ announcements, fromSharePoint }) => {
  const [selectedAnnouncement, setSelectedAnnouncement] = React.useState<IAnnouncement | undefined>(undefined);

  return (
    <section id="erc-announcements" className={styles.sectionCard} aria-labelledby="announcements-heading">
      <div className={styles.sectionHeader}>
        <div>
          <h2 id="announcements-heading" className={styles.sectionTitle}>
            Company Announcements
          </h2>
          <p className={styles.sectionSubtitle}>
            Latest updates, operational notices, and leadership communications.
          </p>
        </div>
        <span className={styles.metaCaption}>
          {fromSharePoint ? 'Live from ERCAnnouncements list' : 'Sample announcements (provision ERCAnnouncements list)'}
        </span>
      </div>

      {announcements.length === 0 ? (
        <div className={styles.emptyState}>
          <Icon iconName="Megaphone" className={styles.emptyStateIcon} />
          <p>No announcements have been published yet.</p>
        </div>
      ) : (
        <div className={styles.announcementsGrid}>
          {announcements.map((item) => (
            <article key={item.id} className={styles.announcementCard}>
              {item.thumbnailUrl && (
                <div className={styles.announcementThumbWrap}>
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className={styles.announcementThumb}
                  />
                </div>
              )}
              <div className={styles.announcementBody}>
                <div className={styles.announcementMeta}>
                  {item.isPinned && (
                    <span className={styles.pinnedBadge}>
                      <Icon iconName="Pin" /> Pinned
                    </span>
                  )}
                  {item.isSample && (
                    <span className={styles.placeholderTag}>Sample</span>
                  )}
                  <span className={styles.announcementDate}>{item.publishedDate}</span>
                </div>

                <h3 className={styles.announcementTitle}>{item.title}</h3>
                <p className={styles.announcementDesc}>{item.shortDescription}</p>

                <div className={styles.announcementFooter}>
                  <span className={styles.announcementAuthor}>By {item.authorName}</span>
                  {item.linkUrl ? (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.readMoreLink}
                    >
                      Read announcement <Icon iconName="NavigateExternalInline" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className={styles.readMoreButton}
                      onClick={() => setSelectedAnnouncement(item)}
                    >
                      Read more <Icon iconName="ChevronRight" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Dialog
        hidden={!selectedAnnouncement}
        onDismiss={() => setSelectedAnnouncement(undefined)}
        dialogContentProps={{
          type: DialogType.largeHeader,
          title: selectedAnnouncement?.title || '',
          subText: selectedAnnouncement
            ? `Published ${selectedAnnouncement.publishedDate} by ${selectedAnnouncement.authorName}`
            : ''
        }}
        minWidth={480}
      >
        <p className={styles.modalBodyText}>
          {selectedAnnouncement?.fullBody || selectedAnnouncement?.shortDescription}
        </p>
        <DialogFooter>
          <DefaultButton onClick={() => setSelectedAnnouncement(undefined)} text="Close" />
        </DialogFooter>
      </Dialog>
    </section>
  );
};
