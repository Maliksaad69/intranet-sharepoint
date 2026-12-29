import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const apps = await prisma.application.findMany({ orderBy: { sortOrder: 'asc' } });
  return NextResponse.json(apps);
}

export async function POST(req: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const body = (await req.json()) as {
    key?: string;
    name: string;
    categoryKey: string;
    url?: string;
    isPendingUrl?: boolean;
    pendingNote?: string;
    description?: string;
    iconName?: string;
    logoUrl?: string;
    sortOrder?: number;
    isEnabled?: boolean;
    isExternal?: boolean;
  };

  if (body.name.trim().toLowerCase() === 'asana') {
    return NextResponse.json(
      { message: 'Asana is not permitted in the B&E Home Care directory. Use Jira instead.' },
      { status: 400 }
    );
  }

  if (body.categoryKey === 'management-kpi') {
    await prisma.category.upsert({
      where: { key: 'management-kpi' },
      update: {},
      create: {
        key: 'management-kpi',
        name: 'Management KPI',
        description: 'Executive dashboards, operational metrics, and management KPI reports.',
        iconName: 'BarChart4',
        sortOrder: 10,
        isDefaultExpanded: false,
        isEnabled: true
      }
    });
    const adminRole = await prisma.roleGroup.findUnique({ where: { name: 'Admin' } });
    if (adminRole && !adminRole.allowedCategoryKeys.includes('management-kpi')) {
      await prisma.roleGroup.update({
        where: { id: adminRole.id },
        data: { allowedCategoryKeys: [...adminRole.allowedCategoryKeys, 'management-kpi'] }
      });
    }
  }

  const key =
    body.key?.trim() ||
    `${body.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;

  const created = await prisma.application.create({
    data: { ...body, key }
  });
  return NextResponse.json(created, { status: 201 });
}
