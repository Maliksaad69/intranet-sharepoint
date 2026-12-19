import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const body = (await req.json()) as {
    title: string;
    shortDescription: string;
    fullBody?: string;
    publishedDate: string;
    authorName: string;
    thumbnailUrl?: string;
    linkUrl?: string;
    isPinned?: boolean;
  };
  const created = await prisma.announcement.create({ data: body });
  return NextResponse.json(created, { status: 201 });
}
