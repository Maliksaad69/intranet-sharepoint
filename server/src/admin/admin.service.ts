import { BadRequestException, Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  // ---- USERS ----
  public async listUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        fullName: true,
        isActive: true,
        roleId: true,
        role: true,
        createdAt: true
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  public async createUser(data: {
    email: string;
    fullName: string;
    password: string;
    roleId: string;
  }) {
    const email = data.email.trim().toLowerCase();
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new BadRequestException('A user with this email already exists.');
    }
    const passwordHash = await argon2.hash(data.password);
    return this.prisma.user.create({
      data: {
        email,
        fullName: data.fullName.trim(),
        passwordHash,
        roleId: data.roleId,
        isActive: true
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        isActive: true,
        roleId: true,
        role: true
      }
    });
  }

  public async updateUser(
    id: string,
    data: { fullName?: string; roleId?: string; isActive?: boolean; password?: string }
  ) {
    const updateData: Record<string, unknown> = {};
    if (data.fullName !== undefined) updateData.fullName = data.fullName.trim();
    if (data.roleId !== undefined) updateData.roleId = data.roleId;
    if (data.isActive !== undefined) updateData.isActive = data.isActive;
    if (data.password && data.password.length >= 6) {
      updateData.passwordHash = await argon2.hash(data.password);
    }

    return this.prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        email: true,
        fullName: true,
        isActive: true,
        roleId: true,
        role: true
      }
    });
  }

  public async deleteUser(id: string) {
    await this.prisma.user.delete({ where: { id } });
    return { deleted: true };
  }

  // ---- ROLES ----
  public async listRoles() {
    return this.prisma.roleGroup.findMany({ orderBy: { name: 'asc' } });
  }

  public async updateRole(
    id: string,
    data: {
      allowedCategoryKeys?: string[];
      allowedResourceKeys?: string[];
      canAccessClientOnboarding?: boolean;
      canAccessCaregiverOnboarding?: boolean;
      isAdminRole?: boolean;
    }
  ) {
    return this.prisma.roleGroup.update({ where: { id }, data });
  }

  // ---- CATEGORIES ----
  public async listCategories() {
    return this.prisma.category.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  public async createCategory(data: {
    key: string;
    name: string;
    description?: string;
    iconName?: string;
    sortOrder?: number;
    isDefaultExpanded?: boolean;
    isEnabled?: boolean;
  }) {
    return this.prisma.category.create({ data });
  }

  public async updateCategory(id: string, data: Record<string, unknown>) {
    return this.prisma.category.update({ where: { id }, data });
  }

  public async deleteCategory(id: string) {
    await this.prisma.category.delete({ where: { id } });
    return { deleted: true };
  }

  // ---- APPLICATIONS / LINKS ----
  public async listApplications() {
    return this.prisma.application.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  public async createApplication(data: {
    key?: string;
    name: string;
    categoryKey: string;
    url?: string;
    isPendingUrl?: boolean;
    pendingNote?: string;
    description?: string;
    iconName?: string;
    logoUrl?: string;
    sortOrder?: number;
    isEnabled?: boolean;
    isExternal?: boolean;
  }) {
    if (data.name.trim().toLowerCase() === 'asana') {
      throw new BadRequestException('Asana is not permitted in the B&E Home Care directory. Use Jira instead.');
    }
    const key =
      data.key?.trim() ||
      `${data.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    return this.prisma.application.create({
      data: {
        ...data,
        key
      }
    });
  }

  public async updateApplication(id: string, data: Record<string, unknown>) {
    if (typeof data.name === 'string' && data.name.trim().toLowerCase() === 'asana') {
      throw new BadRequestException('Asana is not permitted in the B&E Home Care directory. Use Jira instead.');
    }
    return this.prisma.application.update({ where: { id }, data });
  }

  public async deleteApplication(id: string) {
    await this.prisma.application.delete({ where: { id } });
    return { deleted: true };
  }

  // ---- CULTURE CONTENT ----
  public async updateCulture(
    data: {
      missionTitle?: string;
      missionText: string;
      visionTitle?: string;
      visionText: string;
      coreValuesTitle?: string;
      coreValuesJson: unknown;
      isPlaceholder?: boolean;
    },
    updatedBy: string
  ) {
    const existing = await this.prisma.cultureContent.findFirst();
    if (existing) {
      return this.prisma.cultureContent.update({
        where: { id: existing.id },
        data: {
          ...data,
          coreValuesJson: data.coreValuesJson as object,
          updatedBy
        }
      });
    }
    return this.prisma.cultureContent.create({
      data: {
        ...data,
        coreValuesJson: data.coreValuesJson as object,
        updatedBy
      }
    });
  }

  // ---- ANNOUNCEMENTS ----
  public async createAnnouncement(data: {
    title: string;
    shortDescription: string;
    fullBody?: string;
    publishedDate: string;
    authorName: string;
    thumbnailUrl?: string;
    linkUrl?: string;
    isPinned?: boolean;
  }) {
    return this.prisma.announcement.create({ data });
  }

  public async updateAnnouncement(id: string, data: Record<string, unknown>) {
    return this.prisma.announcement.update({ where: { id }, data });
  }

  public async deleteAnnouncement(id: string) {
    await this.prisma.announcement.delete({ where: { id } });
    return { deleted: true };
  }

  // ---- EMPLOYEE RESOURCES ----
  public async updateResource(id: string, data: Record<string, unknown>) {
    return this.prisma.employeeResource.update({ where: { id }, data });
  }

  // ---- DOCUMENT TEMPLATES ----
  public async listAllDocuments() {
    return this.prisma.documentTemplate.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  public async createDocument(data: {
    center: string;
    category: string;
    title: string;
    requiredStatus?: string;
    version?: string;
    owner?: string;
    approvalDate?: string;
    sortOrder?: number;
    fileUrl?: string;
    onlineFormUrl?: string;
    secureSendUrl?: string;
    eSignUrl?: string;
    notes?: string;
  }) {
    return this.prisma.documentTemplate.create({ data });
  }

  public async updateDocument(id: string, data: Record<string, unknown>) {
    return this.prisma.documentTemplate.update({ where: { id }, data });
  }

  public async deleteDocument(id: string) {
    await this.prisma.documentTemplate.delete({ where: { id } });
    return { deleted: true };
  }
}
