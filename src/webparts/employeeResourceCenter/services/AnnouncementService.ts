import { SAMPLE_ANNOUNCEMENTS } from '../data/defaultCulture';
import { IAnnouncement } from '../models/Announcement';
import { SharePointService, SP_LIST_NAMES } from './SharePointService';

interface ISPAnnouncementItem {
  Id: number;
  Title: string;
  ShortDescription?: string;
  FullBody?: string;
  PublishedDate?: string;
  AuthorName?: string;
  ThumbnailUrl?: string;
  LinkUrl?: string;
  IsPinned?: boolean;
  Author?: { Title?: string };
}

export class AnnouncementService {
  private readonly _sp: SharePointService;

  constructor(spService: SharePointService) {
    this._sp = spService;
  }

  public async loadAnnouncements(top: number = 10): Promise<{ announcements: IAnnouncement[]; fromSharePoint: boolean }> {
    const result = await this._sp.getListItems<ISPAnnouncementItem>(
      SP_LIST_NAMES.ANNOUNCEMENTS,
      `$select=Id,Title,ShortDescription,FullBody,PublishedDate,AuthorName,ThumbnailUrl,LinkUrl,IsPinned,Author/Title&$expand=Author&$orderby=IsPinned desc,PublishedDate desc&$top=${top}`
    );

    if (result.listMissing || result.items.length === 0) {
      return { announcements: SAMPLE_ANNOUNCEMENTS, fromSharePoint: false };
    }

    const announcements: IAnnouncement[] = result.items.map((item) => ({
      id: `ann-${item.Id}`,
      spItemId: item.Id,
      title: item.Title,
      shortDescription: item.ShortDescription || '',
      fullBody: item.FullBody || item.ShortDescription || '',
      publishedDate: item.PublishedDate ? item.PublishedDate.split('T')[0] : '',
      authorName: item.AuthorName || item.Author?.Title || 'B&E Home Care',
      thumbnailUrl: item.ThumbnailUrl,
      linkUrl: item.LinkUrl,
      isPinned: Boolean(item.IsPinned),
      isSample: false
    }));

    return { announcements, fromSharePoint: true };
  }

  public async saveAnnouncement(announcement: IAnnouncement): Promise<void> {
    const payload = {
      Title: announcement.title,
      ShortDescription: announcement.shortDescription,
      FullBody: announcement.fullBody || announcement.shortDescription,
      PublishedDate: announcement.publishedDate || new Date().toISOString().split('T')[0],
      AuthorName: announcement.authorName,
      ThumbnailUrl: announcement.thumbnailUrl || '',
      LinkUrl: announcement.linkUrl || '',
      IsPinned: Boolean(announcement.isPinned)
    };

    if (announcement.spItemId) {
      await this._sp.updateListItem(SP_LIST_NAMES.ANNOUNCEMENTS, announcement.spItemId, payload);
    } else {
      await this._sp.addListItem(SP_LIST_NAMES.ANNOUNCEMENTS, payload);
    }
  }

  public async deleteAnnouncement(spItemId: number): Promise<void> {
    await this._sp.deleteListItem(SP_LIST_NAMES.ANNOUNCEMENTS, spItemId);
  }
}
