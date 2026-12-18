import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface IRequestUser {
  id: string;
  email: string;
  fullName: string;
  role: {
    id: string;
    name: string;
    allowedCategoryKeys: string[];
    allowedResourceKeys: string[];
    canAccessClientOnboarding: boolean;
    canAccessCaregiverOnboarding: boolean;
    isAdminRole: boolean;
  };
}

@Injectable()
export class IntranetService {
  constructor(private readonly prisma: PrismaService) {}

  public async getBootstrap(user: IRequestUser) {
    const allowedCatKeys = user.role.allowedCategoryKeys;

    const [categories, applications, favorites, culture, announcements, resources] =
      await Promise.all([
        this.prisma.category.findMany({
          where: {
            isEnabled: true,
            key: { in: allowedCatKeys }
          },
          orderBy: { sortOrder: 'asc' }
        }),
        this.prisma.application.findMany({
          where: {
            isEnabled: true,
            categoryKey: { in: allowedCatKeys }
          },
          orderBy: { sortOrder: 'asc' }
        }),
        this.prisma.userFavorite.findMany({
          where: { userId: user.id },
          select: { applicationId: true }
        }),
        this.prisma.cultureContent.findFirst(),
        this.prisma.announcement.findMany({
          orderBy: [{ isPinned: 'desc' }, { publishedDate: 'desc' }],
          take: 10
        }),
        this.prisma.employeeResource.findMany({
          orderBy: { sortOrder: 'asc' }
        })
      ]);

    return {
      user,
      categories,
      applications: applications.filter((a) => a.name.toLowerCase() !== 'asana'),
      favoriteAppIds: favorites.map((f) => f.applicationId),
      culture,
      announcements,
      resources
    };
  }

  public async toggleFavorite(userId: string, applicationId: string) {
    const existing = await this.prisma.userFavorite.findUnique({
      where: {
        userId_applicationId: { userId, applicationId }
      }
    });

    if (existing) {
      await this.prisma.userFavorite.delete({ where: { id: existing.id } });
    } else {
      await this.prisma.userFavorite.create({
        data: { userId, applicationId }
      });
    }

    const updated = await this.prisma.userFavorite.findMany({
      where: { userId },
      select: { applicationId: true }
    });

    return { favoriteAppIds: updated.map((f) => f.applicationId) };
  }

  public async getDocuments(user: IRequestUser, center: string) {
    if (center === 'ClientOnboarding' && !user.role.canAccessClientOnboarding) {
      throw new ForbiddenException('Your role does not have permission to access Client Onboarding documents.');
    }
    if (center === 'CaregiverOnboarding' && !user.role.canAccessCaregiverOnboarding) {
      throw new ForbiddenException('Your role does not have permission to access Caregiver Onboarding documents.');
    }

    return this.prisma.documentTemplate.findMany({
      where: { center, isRetired: false },
      orderBy: { sortOrder: 'asc' }
    });
  }
}
