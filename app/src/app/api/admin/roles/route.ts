import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const roles = await prisma.roleGroup.findMany({ orderBy: { name: 'asc' } });
  return NextResponse.json(roles);
}
