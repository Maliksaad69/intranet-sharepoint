import { SharePointService, SP_LIST_NAMES } from './SharePointService';

interface ISPFavoriteItem {
  Id: number;
  Title: string;
  UserLogin: string;
  FavoriteAppIds?: string;
}

const LOCAL_FAVORITES_PREFIX = 'be_erc_favorites_';

export class FavoritesService {
  private readonly _sp: SharePointService;

  constructor(spService: SharePointService) {
    this._sp = spService;
  }

  public async loadFavorites(userLogin: string): Promise<{ favoriteIds: string[]; persistedInSharePoint: boolean }> {
    const safeLogin = userLogin.replace(/'/g, "''");
    const result = await this._sp.getListItems<ISPFavoriteItem>(
      SP_LIST_NAMES.FAVORITES,
      `$select=Id,Title,UserLogin,FavoriteAppIds&$filter=UserLogin eq '${safeLogin}'&$top=1`
    );

    if (result.listMissing) {
      return {
        favoriteIds: this._readLocalFavorites(userLogin),
        persistedInSharePoint: false
      };
    }

    if (result.items.length === 0) {
      return {
        favoriteIds: [],
        persistedInSharePoint: true
      };
    }

    const raw = result.items[0].FavoriteAppIds || '';
    const favoriteIds = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      favoriteIds,
      persistedInSharePoint: true
    };
  }

  public async saveFavorites(userLogin: string, favoriteIds: string[]): Promise<{ persistedInSharePoint: boolean }> {
    const safeLogin = userLogin.replace(/'/g, "''");
    const existing = await this._sp.getListItems<ISPFavoriteItem>(
      SP_LIST_NAMES.FAVORITES,
      `$select=Id,UserLogin&$filter=UserLogin eq '${safeLogin}'&$top=1`
    );

    if (existing.listMissing) {
      this._writeLocalFavorites(userLogin, favoriteIds);
      return { persistedInSharePoint: false };
    }

    const payload = {
      Title: userLogin,
      UserLogin: userLogin,
      FavoriteAppIds: favoriteIds.join(',')
    };

    if (existing.items.length > 0) {
      await this._sp.updateListItem(SP_LIST_NAMES.FAVORITES, existing.items[0].Id, payload);
    } else {
      await this._sp.addListItem(SP_LIST_NAMES.FAVORITES, payload);
    }

    return { persistedInSharePoint: true };
  }

  private _readLocalFavorites(userLogin: string): string[] {
    try {
      const raw = window.localStorage.getItem(`${LOCAL_FAVORITES_PREFIX}${userLogin}`);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  }

  private _writeLocalFavorites(userLogin: string, ids: string[]): void {
    try {
      window.localStorage.setItem(`${LOCAL_FAVORITES_PREFIX}${userLogin}`, JSON.stringify(ids));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }
}
