import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const { user, errorResponse } = await requireUser();
  if (errorResponse || !user) return errorResponse!;

  const allowedCatKeys = user.role.allowedCategoryKeys;

  const [categories, applications, favorites, culture, announcements, resources] =
    await Promise.all([
      prisma.category.findMany({
        where: { isEnabled: true, key: { in: allowedCatKeys } },
        orderBy: { sortOrder: 'asc' }
      }),
      prisma.application.findMany({
        where: { isEnabled: true, categoryKey: { in: allowedCatKeys } },
        orderBy: { sortOrder: 'asc' }
      }),
      prisma.userFavorite.findMany({
        where: { userId: user.id },
        select: { applicationId: true }
      }),
      prisma.cultureContent.findFirst(),
      prisma.announcement.findMany({
        orderBy: [{ isPinned: 'desc' }, { publishedDate: 'desc' }],
        take: 10
      }),
      prisma.employeeResource.findMany({
        orderBy: { sortOrder: 'asc' }
      })
    ]);

  return NextResponse.json({
    user,
    categories,
    applications: applications.filter((a: { name: string }) => a.name.toLowerCase() !== 'asana'),
    favoriteAppIds: favorites.map((f: { applicationId: string }) => f.applicationId),
    culture,
    announcements,
    resources
  });
}
