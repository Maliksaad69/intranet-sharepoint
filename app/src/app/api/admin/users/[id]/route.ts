import * as argon2 from 'argon2';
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
  const body = (await req.json()) as {
    fullName?: string;
    roleId?: string;
    isActive?: boolean;
    password?: string;
  };

  const data: Record<string, unknown> = {};
  if (body.fullName !== undefined) data.fullName = body.fullName.trim();
  if (body.roleId !== undefined) data.roleId = body.roleId;
  if (body.isActive !== undefined) data.isActive = body.isActive;
  if (body.password && body.password.length >= 6) {
    data.passwordHash = await argon2.hash(body.password);
  }

  const updated = await prisma.user.update({
    where: { id },
    data,
    select: {
      id: true,
      email: true,
      fullName: true,
      isActive: true,
      roleId: true,
      role: true
    }
  });
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const { id } = await context.params;
  await prisma.user.delete({ where: { id } });
  return NextResponse.json({ deleted: true });
}
