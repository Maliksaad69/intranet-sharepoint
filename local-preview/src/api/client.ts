const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:4000/api';
const TOKEN_KEY = 'be_erc_jwt_token';

export interface IApiRoleGroup {
  id: string;
  name: string;
  allowedCategoryKeys: string[];
  allowedResourceKeys: string[];
  canAccessClientOnboarding: boolean;
  canAccessCaregiverOnboarding: boolean;
  isAdminRole: boolean;
}

export interface IApiUser {
  id: string;
  email: string;
  fullName: string;
  isActive?: boolean;
  roleId?: string;
  role: IApiRoleGroup;
}

export interface IApiCategory {
  id: string;
  key: string;
  name: string;
  description: string;
  iconName: string;
  sortOrder: number;
  isDefaultExpanded: boolean;
  isEnabled: boolean;
}

export interface IApiApplication {
  id: string;
  key: string;
  name: string;
  categoryKey: string;
  url: string;
  isPendingUrl: boolean;
  pendingNote: string;
  description: string;
  iconName: string;
  logoUrl: string;
  sortOrder: number;
  isEnabled: boolean;
  isExternal: boolean;
}

export interface IApiAnnouncement {
  id: string;
  title: string;
  shortDescription: string;
  fullBody: string;
  publishedDate: string;
  authorName: string;
  thumbnailUrl: string;
  linkUrl: string;
  isPinned: boolean;
}

export interface IApiCoreValue {
  id: string;
  title: string;
  description: string;
}

export interface IApiCulture {
  id: string;
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  coreValuesTitle: string;
  coreValuesJson: IApiCoreValue[];
  isPlaceholder: boolean;
  updatedBy: string;
}

export interface IApiResource {
  id: string;
  key: string;
  title: string;
  description: string;
  url: string;
  isPlaceholderUrl: boolean;
  iconName: string;
  sortOrder: number;
  isExternal: boolean;
}

export interface IApiDocument {
  id: string;
  center: string;
  category: string;
  title: string;
  requiredStatus: string;
  version: string;
  owner: string;
  approvalDate: string;
  sortOrder: number;
  isRetired: boolean;
  fileUrl: string;
  onlineFormUrl: string;
  secureSendUrl: string;
  eSignUrl: string;
  notes: string;
}

export interface IBootstrapResponse {
  user: IApiUser;
  categories: IApiCategory[];
  applications: IApiApplication[];
  favoriteAppIds: string[];
  culture: IApiCulture | null;
  announcements: IApiAnnouncement[];
  resources: IApiResource[];
}

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined)
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errBody = (await res.json()) as { message?: string | string[] };
      if (Array.isArray(errBody.message)) {
        message = errBody.message.join(', ');
      } else if (errBody.message) {
        message = errBody.message;
      }
    } catch {
      // ignore json parse failure
    }
    throw new Error(message);
  }

  return (await res.json()) as T;
}

export const apiClient = {
  login: async (email: string, password: string) => {
    const data = await request<{ accessToken: string; user: IApiUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    setStoredToken(data.accessToken);
    return data;
  },
  logout: () => {
    setStoredToken(null);
  },
  getBootstrap: () => request<IBootstrapResponse>('/intranet/bootstrap'),
  toggleFavorite: (appId: string) =>
    request<{ favoriteAppIds: string[] }>(`/intranet/favorites/${appId}/toggle`, {
      method: 'POST'
    }),
  getDocuments: (center: string) => request<IApiDocument[]>(`/intranet/documents/${center}`),

  // Admin endpoints
  listUsers: () => request<IApiUser[]>('/admin/users'),
  createUser: (payload: { email: string; fullName: string; password: string; roleId: string }) =>
    request<IApiUser>('/admin/users', { method: 'POST', body: JSON.stringify(payload) }),
  updateUser: (id: string, payload: Record<string, unknown>) =>
    request<IApiUser>(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteUser: (id: string) => request<{ deleted: boolean }>(`/admin/users/${id}`, { method: 'DELETE' }),

  listRoles: () => request<IApiRoleGroup[]>('/admin/roles'),
  updateRole: (id: string, payload: Partial<IApiRoleGroup>) =>
    request<IApiRoleGroup>(`/admin/roles/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),

  listCategories: () => request<IApiCategory[]>('/admin/categories'),
  createCategory: (payload: Partial<IApiCategory>) =>
    request<IApiCategory>('/admin/categories', { method: 'POST', body: JSON.stringify(payload) }),
  updateCategory: (id: string, payload: Partial<IApiCategory>) =>
    request<IApiCategory>(`/admin/categories/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),

  listApplications: () => request<IApiApplication[]>('/admin/applications'),
  createApplication: (payload: Partial<IApiApplication>) =>
    request<IApiApplication>('/admin/applications', { method: 'POST', body: JSON.stringify(payload) }),
  updateApplication: (id: string, payload: Partial<IApiApplication>) =>
    request<IApiApplication>(`/admin/applications/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteApplication: (id: string) =>
    request<{ deleted: boolean }>(`/admin/applications/${id}`, { method: 'DELETE' }),

  updateCulture: (payload: Partial<IApiCulture>) =>
    request<IApiCulture>('/admin/culture', { method: 'PUT', body: JSON.stringify(payload) }),

  createAnnouncement: (payload: Partial<IApiAnnouncement>) =>
    request<IApiAnnouncement>('/admin/announcements', { method: 'POST', body: JSON.stringify(payload) }),
  updateAnnouncement: (id: string, payload: Partial<IApiAnnouncement>) =>
    request<IApiAnnouncement>(`/admin/announcements/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteAnnouncement: (id: string) =>
    request<{ deleted: boolean }>(`/admin/announcements/${id}`, { method: 'DELETE' }),

  updateResource: (id: string, payload: Partial<IApiResource>) =>
    request<IApiResource>(`/admin/resources/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),

  listAllDocuments: () => request<IApiDocument[]>('/admin/documents'),
  createDocument: (payload: Partial<IApiDocument>) =>
    request<IApiDocument>('/admin/documents', { method: 'POST', body: JSON.stringify(payload) }),
  updateDocument: (id: string, payload: Partial<IApiDocument>) =>
    request<IApiDocument>(`/admin/documents/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteDocument: (id: string) =>
    request<{ deleted: boolean }>(`/admin/documents/${id}`, { method: 'DELETE' })
};
