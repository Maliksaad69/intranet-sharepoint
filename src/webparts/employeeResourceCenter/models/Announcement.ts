export interface IAnnouncement {
  id: string;
  spItemId?: number;
  title: string;
  shortDescription: string;
  fullBody?: string;
  publishedDate: string;
  authorName: string;
  thumbnailUrl?: string;
  linkUrl?: string;
  isPinned?: boolean;
  isSample?: boolean;
}
