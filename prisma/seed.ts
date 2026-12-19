import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';
import {
  DEFAULT_APPLICATIONS,
  DEFAULT_CATEGORIES,
  DEFAULT_ROLE_MAPPINGS
} from '../../src/webparts/employeeResourceCenter/data/defaultApplications';
import {
  DEFAULT_CULTURE_CONTENT,
  DEFAULT_EMPLOYEE_RESOURCES,
  SAMPLE_ANNOUNCEMENTS
} from '../../src/webparts/employeeResourceCenter/data/defaultCulture';
import {
  DEFAULT_CAREGIVER_ONBOARDING_DOCUMENTS,
  DEFAULT_CLIENT_ONBOARDING_DOCUMENTS
} from '../../src/webparts/employeeResourceCenter/data/defaultDocuments';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  // 1. Seed Role Groups
  for (const role of DEFAULT_ROLE_MAPPINGS) {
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

  // 2. Seed Default Admin & Sample Staff Users (no Microsoft account required)
  const adminRole = await prisma.roleGroup.findUniqueOrThrow({ where: { name: 'Management' } });
  const staffRole = await prisma.roleGroup.findUniqueOrThrow({ where: { name: 'Office Staff' } });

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
  for (const cat of DEFAULT_CATEGORIES) {
    await prisma.category.upsert({
      where: { key: cat.id },
      update: {
        name: cat.name,
        description: cat.description || '',
        iconName: cat.iconName,
        sortOrder: cat.sortOrder,
        isDefaultExpanded: cat.isDefaultExpanded,
        isEnabled: cat.isEnabled
      },
      create: {
        key: cat.id,
        name: cat.name,
        description: cat.description || '',
        iconName: cat.iconName,
        sortOrder: cat.sortOrder,
        isDefaultExpanded: cat.isDefaultExpanded,
        isEnabled: cat.isEnabled
      }
    });
  }

  // 4. Seed Applications (Asana strictly excluded)
  for (const app of DEFAULT_APPLICATIONS) {
    if (app.name.toLowerCase() === 'asana') continue;
    await prisma.application.upsert({
      where: { key: app.id },
      update: {
        name: app.name,
        categoryKey: app.categoryId,
        url: app.url || '',
        isPendingUrl: Boolean(app.isPendingUrl),
        pendingNote: app.pendingNote || '',
        description: app.description || '',
        iconName: app.iconName,
        logoUrl: app.logoUrl || '',
        sortOrder: app.sortOrder,
        isEnabled: app.isEnabled,
        isExternal: app.isExternal
      },
      create: {
        key: app.id,
        name: app.name,
        categoryKey: app.categoryId,
        url: app.url || '',
        isPendingUrl: Boolean(app.isPendingUrl),
        pendingNote: app.pendingNote || '',
        description: app.description || '',
        iconName: app.iconName,
        logoUrl: app.logoUrl || '',
        sortOrder: app.sortOrder,
        isEnabled: app.isEnabled,
        isExternal: app.isExternal
      }
    });
  }

  // 5. Seed / Update Culture Content with real B&E Home Care data
  const existingCulture = await prisma.cultureContent.findFirst();
  if (existingCulture) {
    await prisma.cultureContent.update({
      where: { id: existingCulture.id },
      data: {
        missionTitle: DEFAULT_CULTURE_CONTENT.missionTitle,
        missionText: DEFAULT_CULTURE_CONTENT.missionText,
        visionTitle: DEFAULT_CULTURE_CONTENT.visionTitle,
        visionText: DEFAULT_CULTURE_CONTENT.visionText,
        coreValuesTitle: DEFAULT_CULTURE_CONTENT.coreValuesTitle,
        coreValuesJson: DEFAULT_CULTURE_CONTENT.coreValues as unknown as object,
        isPlaceholder: false,
        updatedBy: 'B&E Home Care Administration'
      }
    });
  } else {
    await prisma.cultureContent.create({
      data: {
        missionTitle: DEFAULT_CULTURE_CONTENT.missionTitle,
        missionText: DEFAULT_CULTURE_CONTENT.missionText,
        visionTitle: DEFAULT_CULTURE_CONTENT.visionTitle,
        visionText: DEFAULT_CULTURE_CONTENT.visionText,
        coreValuesTitle: DEFAULT_CULTURE_CONTENT.coreValuesTitle,
        coreValuesJson: DEFAULT_CULTURE_CONTENT.coreValues as unknown as object,
        isPlaceholder: false,
        updatedBy: 'B&E Home Care Administration'
      }
    });
  }

  // 6. Seed / Refresh Announcements
  await prisma.announcement.deleteMany();
  for (const ann of SAMPLE_ANNOUNCEMENTS) {
    await prisma.announcement.create({
      data: {
        title: ann.title,
        shortDescription: ann.shortDescription,
        fullBody: ann.fullBody || '',
        publishedDate: ann.publishedDate,
        authorName: ann.authorName,
        thumbnailUrl: ann.thumbnailUrl || '',
        linkUrl: ann.linkUrl || '',
        isPinned: Boolean(ann.isPinned)
      }
    });
  }

  // 7. Seed / Update Employee Resources
  for (const res of DEFAULT_EMPLOYEE_RESOURCES) {
    await prisma.employeeResource.upsert({
      where: { key: res.key },
      update: {
        title: res.title,
        description: res.description,
        url: res.url || '',
        isPlaceholderUrl: res.isPlaceholderUrl,
        iconName: res.iconName,
        sortOrder: res.sortOrder,
        isExternal: res.isExternal
      },
      create: {
        key: res.key,
        title: res.title,
        description: res.description,
        url: res.url || '',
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
    const allDocs = [
      ...DEFAULT_CLIENT_ONBOARDING_DOCUMENTS,
      ...DEFAULT_CAREGIVER_ONBOARDING_DOCUMENTS
    ];
    for (const doc of allDocs) {
      await prisma.documentTemplate.create({
        data: {
          center: doc.center,
          category: doc.category,
          title: doc.title,
          requiredStatus: doc.requiredStatus,
          version: doc.version,
          owner: doc.owner,
          approvalDate: doc.approvalDate,
          sortOrder: doc.sortOrder,
          isRetired: doc.isRetired,
          notes: doc.notes || ''
        }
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
