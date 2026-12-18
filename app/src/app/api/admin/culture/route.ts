import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function PUT(req: Request) {
  const { user, errorResponse } = await requireAdmin();
  if (errorResponse || !user) return errorResponse!;

  const body = (await req.json()) as {
    missionTitle?: string;
    missionText: string;
    visionTitle?: string;
    visionText: string;
    coreValuesTitle?: string;
    coreValuesJson: object;
    isPlaceholder?: boolean;
  };

  const existing = await prisma.cultureContent.findFirst();
  const saved = existing
    ? await prisma.cultureContent.update({
        where: { id: existing.id },
        data: { ...body, updatedBy: user.fullName }
      })
    : await prisma.cultureContent.create({
        data: { ...body, updatedBy: user.fullName }
      });

  return NextResponse.json(saved);
}
