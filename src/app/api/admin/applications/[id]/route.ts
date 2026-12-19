import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const { id } = await context.params;
  const body = (await req.json()) as Record<string, unknown>;
  if (typeof body.name === 'string' && body.name.trim().toLowerCase() === 'asana') {
    return NextResponse.json(
      { message: 'Asana is not permitted in the B&E Home Care directory. Use Jira instead.' },
      { status: 400 }
    );
  }

  const updated = await prisma.application.update({ where: { id }, data: body });
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const { id } = await context.params;
  await prisma.application.delete({ where: { id } });
  return NextResponse.json({ deleted: true });
}
