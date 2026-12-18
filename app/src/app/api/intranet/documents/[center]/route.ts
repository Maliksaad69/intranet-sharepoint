import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(
  _req: Request,
  context: { params: Promise<{ center: string }> }
) {
  const { user, errorResponse } = await requireUser();
  if (errorResponse || !user) return errorResponse!;

  const { center } = await context.params;

  if (center === 'ClientOnboarding' && !user.role.canAccessClientOnboarding) {
    return NextResponse.json(
      { message: 'Your role does not have permission to access Client Onboarding documents.' },
      { status: 403 }
    );
  }
  if (center === 'CaregiverOnboarding' && !user.role.canAccessCaregiverOnboarding) {
    return NextResponse.json(
      { message: 'Your role does not have permission to access Caregiver Onboarding documents.' },
      { status: 403 }
    );
  }

  const docs = await prisma.documentTemplate.findMany({
    where: { center, isRetired: false },
    orderBy: { sortOrder: 'asc' }
  });

  return NextResponse.json(docs);
}
