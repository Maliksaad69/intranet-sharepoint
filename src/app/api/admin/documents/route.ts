import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const docs = await prisma.documentTemplate.findMany({ orderBy: { sortOrder: 'asc' } });
  return NextResponse.json(docs);
}
