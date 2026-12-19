import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';
import {
  SEED_ANNOUNCEMENTS,
  SEED_APPLICATIONS,
  SEED_CATEGORIES,
  SEED_CULTURE,
  SEED_DOCUMENTS,
  SEED_RESOURCES,
  SEED_ROLES
} from './seedData';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  // 1. Seed Role Groups
  for (const role of SEED_ROLES) {
    await prisma.roleGroup.upsert({
      where: { name: role.roleName },
      update: {
        allowedCategoryKeys: role.allowedCategoryIds,
        allowedResourceKeys: role.allowedResourceKeys,
        canAccessClientOnboarding: role.canAccessClientOnboarding,
        canAccessCaregiverOnboarding: role.canAccessCaregiverOnboarding,
        isAdminRole: role.isAdminRole
      },
      create: {
        name: role.roleName,
        allowedCategoryKeys: role.allowedCategoryIds,
        allowedResourceKeys: role.allowedResourceKeys,
        canAccessClientOnboarding: role.canAccessClientOnboarding,
        canAccessCaregiverOnboarding: role.canAccessCaregiverOnboarding,
        isAdminRole: role.isAdminRole
      }
    });
  }

  // 2. Seed Default Admin & Staff Users (and clean up any legacy roles)
  const adminRole = await prisma.roleGroup.findUniqueOrThrow({ where: { name: 'Admin' } });
  const staffRole = await prisma.roleGroup.findUniqueOrThrow({ where: { name: 'Office Staff' } });

  // Reassign any users on removed legacy roles before deleting those roles
  const allowedRoleNames = ['Admin', 'Office Staff', 'Virtual Staff'];
  const legacyRoles = await prisma.roleGroup.findMany({
    where: { name: { notIn: allowedRoleNames } }
  });
  for (const legacy of legacyRoles) {
    const targetRoleId = legacy.isAdminRole ? adminRole.id : staffRole.id;
    await prisma.user.updateMany({
      where: { roleId: legacy.id },
      data: { roleId: targetRoleId }
    });
    await prisma.roleGroup.delete({ where: { id: legacy.id } });
  }

  const adminPasswordHash = await argon2.hash('BEAdmin!2026');
  const staffPasswordHash = await argon2.hash('BEStaff!2026');

  await prisma.user.upsert({
    where: { email: 'admin@besolutionshomecare.com' },
    update: {},
    create: {
      email: 'admin@besolutionshomecare.com',
      fullName: 'B&E Administrator',
      passwordHash: adminPasswordHash,
      roleId: adminRole.id,
      isActive: true
    }
  });

  await prisma.user.upsert({
    where: { email: 'staff@besolutionshomecare.com' },
    update: {},
    create: {
      email: 'staff@besolutionshomecare.com',
      fullName: 'Office Staff Member',
      passwordHash: staffPasswordHash,
      roleId: staffRole.id,
      isActive: true
    }
  });

  // 3. Seed Categories
  for (const cat of SEED_CATEGORIES) {
    await prisma.category.upsert({
      where: { key: cat.id },
      update: {
        name: cat.name,
        description: cat.description,
        iconName: cat.iconName,
        sortOrder: cat.sortOrder,
        isDefaultExpanded: cat.isDefaultExpanded,
        isEnabled: cat.isEnabled
      },
      create: {
        key: cat.id,
        name: cat.name,
        description: cat.description,
        iconName: cat.iconName,
        sortOrder: cat.sortOrder,
        isDefaultExpanded: cat.isDefaultExpanded,
        isEnabled: cat.isEnabled
      }
    });
  }

  // 4. Seed Applications (Asana excluded)
  for (const app of SEED_APPLICATIONS) {
    if (app.name.toLowerCase() === 'asana') continue;
    await prisma.application.upsert({
      where: { key: app.id },
      update: {
        name: app.name,
        categoryKey: app.categoryId,
        url: app.url,
        isPendingUrl: Boolean(app.isPendingUrl),
        pendingNote: app.pendingNote || '',
        description: app.description,
        iconName: app.iconName,
        logoUrl: '',
        sortOrder: app.sortOrder,
        isEnabled: app.isEnabled,
        isExternal: app.isExternal
      },
      create: {
        key: app.id,
        name: app.name,
        categoryKey: app.categoryId,
        url: app.url,
        isPendingUrl: Boolean(app.isPendingUrl),
        pendingNote: app.pendingNote || '',
        description: app.description,
        iconName: app.iconName,
        logoUrl: '',
        sortOrder: app.sortOrder,
        isEnabled: app.isEnabled,
        isExternal: app.isExternal
      }
    });
  }

  // 5. Seed Culture Content
  const existingCulture = await prisma.cultureContent.findFirst();
  if (existingCulture) {
    await prisma.cultureContent.update({
      where: { id: existingCulture.id },
      data: {
        missionTitle: SEED_CULTURE.missionTitle,
        missionText: SEED_CULTURE.missionText,
        visionTitle: SEED_CULTURE.visionTitle,
        visionText: SEED_CULTURE.visionText,
        coreValuesTitle: SEED_CULTURE.coreValuesTitle,
        coreValuesJson: SEED_CULTURE.coreValues as unknown as object,
        isPlaceholder: SEED_CULTURE.isPlaceholder,
        updatedBy: 'B&E Home Care Administration'
      }
    });
  } else {
    await prisma.cultureContent.create({
      data: {
        missionTitle: SEED_CULTURE.missionTitle,
        missionText: SEED_CULTURE.missionText,
        visionTitle: SEED_CULTURE.visionTitle,
        visionText: SEED_CULTURE.visionText,
        coreValuesTitle: SEED_CULTURE.coreValuesTitle,
        coreValuesJson: SEED_CULTURE.coreValues as unknown as object,
        isPlaceholder: SEED_CULTURE.isPlaceholder,
        updatedBy: 'B&E Home Care Administration'
      }
    });
  }

  // 6. Seed Announcements
  const existingAnnCount = await prisma.announcement.count();
  if (existingAnnCount === 0) {
    for (const ann of SEED_ANNOUNCEMENTS) {
      await prisma.announcement.create({
        data: {
          title: ann.title,
          shortDescription: ann.shortDescription,
          fullBody: ann.fullBody,
          publishedDate: ann.publishedDate,
          authorName: ann.authorName,
          thumbnailUrl: '',
          linkUrl: '',
          isPinned: ann.isPinned
        }
      });
    }
  }

  // 7. Seed Employee Resources
  for (const res of SEED_RESOURCES) {
    await prisma.employeeResource.upsert({
      where: { key: res.key },
      update: {
        title: res.title,
        description: res.description,
        url: res.url,
        isPlaceholderUrl: res.isPlaceholderUrl,
        iconName: res.iconName,
        sortOrder: res.sortOrder,
        isExternal: res.isExternal
      },
      create: {
        key: res.key,
        title: res.title,
        description: res.description,
        url: res.url,
        isPlaceholderUrl: res.isPlaceholderUrl,
        iconName: res.iconName,
        sortOrder: res.sortOrder,
        isExternal: res.isExternal
      }
    });
  }

  // 8. Seed Document Templates
  const existingDocCount = await prisma.documentTemplate.count();
  if (existingDocCount === 0) {
    for (const doc of SEED_DOCUMENTS) {
      await prisma.documentTemplate.create({
        data: doc
      });
    }
  }

  console.log('Seeded B&E Home Care PostgreSQL database successfully.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
