import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST() {
  const { user, errorResponse } = await requireUser();
  if (errorResponse || !user) return errorResponse!;

  await prisma.user.update({
    where: { id: user.id },
    data: { isLoggedIn: true, lastSeenAt: new Date() }
  });

  return NextResponse.json({ ok: true });
}
