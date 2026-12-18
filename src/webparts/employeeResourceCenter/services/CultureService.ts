import { DEFAULT_CULTURE_CONTENT } from '../data/defaultCulture';
import { ICoreValueItem, ICultureContent } from '../models/CultureContent';
import { SharePointService, SP_LIST_NAMES } from './SharePointService';

interface ISPCultureItem {
  Id: number;
  Title: string;
  MissionTitle?: string;
  MissionText?: string;
  VisionTitle?: string;
  VisionText?: string;
  CoreValuesTitle?: string;
  CoreValuesJson?: string;
  IsPlaceholder?: boolean;
  Modified?: string;
}

export class CultureService {
  private readonly _sp: SharePointService;

  constructor(spService: SharePointService) {
    this._sp = spService;
  }

  public async loadCultureContent(): Promise<{ content: ICultureContent; spItemId?: number; fromSharePoint: boolean }> {
    const result = await this._sp.getListItems<ISPCultureItem>(
      SP_LIST_NAMES.CULTURE_CONTENT,
      '$select=Id,Title,MissionTitle,MissionText,VisionTitle,VisionText,CoreValuesTitle,CoreValuesJson,IsPlaceholder,Modified&$top=1'
    );

    if (result.listMissing || result.items.length === 0) {
      return { content: DEFAULT_CULTURE_CONTENT, fromSharePoint: false };
    }

    const item = result.items[0];
    let coreValues: ICoreValueItem[] = DEFAULT_CULTURE_CONTENT.coreValues;
    if (item.CoreValuesJson) {
      try {
        const parsed = JSON.parse(item.CoreValuesJson) as ICoreValueItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          coreValues = parsed;
        }
      } catch {
        // Keep default core values if JSON is malformed
      }
    }

    return {
      spItemId: item.Id,
      fromSharePoint: true,
      content: {
        missionTitle: item.MissionTitle || DEFAULT_CULTURE_CONTENT.missionTitle,
        missionText: item.MissionText || DEFAULT_CULTURE_CONTENT.missionText,
        visionTitle: item.VisionTitle || DEFAULT_CULTURE_CONTENT.visionTitle,
        visionText: item.VisionText || DEFAULT_CULTURE_CONTENT.visionText,
        coreValuesTitle: item.CoreValuesTitle || DEFAULT_CULTURE_CONTENT.coreValuesTitle,
        coreValues,
        isPlaceholder: Boolean(item.IsPlaceholder),
        lastUpdated: item.Modified ? item.Modified.split('T')[0] : undefined
      }
    };
  }

  public async saveCultureContent(content: ICultureContent, spItemId?: number): Promise<void> {
    const payload = {
      Title: 'B&E Home Care Mission, Vision, and Core Values',
      MissionTitle: content.missionTitle,
      MissionText: content.missionText,
      VisionTitle: content.visionTitle,
      VisionText: content.visionText,
      CoreValuesTitle: content.coreValuesTitle,
      CoreValuesJson: JSON.stringify(content.coreValues),
      IsPlaceholder: content.isPlaceholder
    };

    if (spItemId) {
      await this._sp.updateListItem(SP_LIST_NAMES.CULTURE_CONTENT, spItemId, payload);
    } else {
      await this._sp.addListItem(SP_LIST_NAMES.CULTURE_CONTENT, payload);
    }
  }
}
