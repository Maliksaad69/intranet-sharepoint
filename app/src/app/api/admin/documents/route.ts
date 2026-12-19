import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const docs = await prisma.documentTemplate.findMany({ orderBy: [{ center: 'asc' }, { category: 'asc' }, { sortOrder: 'asc' }] });
  return NextResponse.json(docs);
}

export async function POST(req: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const body = (await req.json()) as {
    center: string;
    category: string;
    title: string;
    requiredStatus?: string;
    version?: string;
    owner?: string;
    approvalDate?: string;
    sortOrder?: number;
    fileUrl?: string;
    onlineFormUrl?: string;
    secureSendUrl?: string;
    eSignUrl?: string;
    notes?: string;
  };

  if (!body.center || !body.category || !body.title?.trim()) {
    return NextResponse.json(
      { message: 'Center, category, and title are required.' },
      { status: 400 }
    );
  }

  const created = await prisma.documentTemplate.create({
    data: {
      center: body.center,
      category: body.category.trim(),
      title: body.title.trim(),
      requiredStatus: body.requiredStatus || 'Required',
      version: body.version || '1.0',
      owner: body.owner || 'Administration',
      approvalDate: body.approvalDate || new Date().toISOString().split('T')[0],
      sortOrder: body.sortOrder ?? 10,
      isRetired: false,
      fileUrl: body.fileUrl || '',
      onlineFormUrl: body.onlineFormUrl || '',
      secureSendUrl: body.secureSendUrl || '',
      eSignUrl: body.eSignUrl || '',
      notes: body.notes || ''
    }
  });

  return NextResponse.json(created, { status: 201 });
}
