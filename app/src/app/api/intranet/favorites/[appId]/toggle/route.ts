import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(
  _req: Request,
  context: { params: Promise<{ appId: string }> }
) {
  const { user, errorResponse } = await requireUser();
  if (errorResponse || !user) return errorResponse!;

  const { appId } = await context.params;

  const existing = await prisma.userFavorite.findUnique({
    where: { userId_applicationId: { userId: user.id, applicationId: appId } }
  });

  if (existing) {
    await prisma.userFavorite.delete({ where: { id: existing.id } });
  } else {
    await prisma.userFavorite.create({ data: { userId: user.id, applicationId: appId } });
  }

  const updated = await prisma.userFavorite.findMany({
    where: { userId: user.id },
    select: { applicationId: true }
  });

  return NextResponse.json({
    favoriteAppIds: updated.map((f: { applicationId: string }) => f.applicationId)
  });
}
