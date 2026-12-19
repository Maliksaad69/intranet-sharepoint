import * as argon2 from 'argon2';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      fullName: true,
      isActive: true,
      isLoggedIn: true,
      lastSeenAt: true,
      roleId: true,
      role: true,
      createdAt: true
    },
    orderBy: { createdAt: 'desc' }
  });

  const onlineThreshold = Date.now() - 60 * 1000;
  const usersWithStatus = users.map((u: typeof users[number]) => ({
    ...u,
    isOnline: Boolean(u.isLoggedIn && u.lastSeenAt && new Date(u.lastSeenAt).getTime() >= onlineThreshold)
  }));

  return NextResponse.json(usersWithStatus);
}

export async function POST(req: Request) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const body = (await req.json()) as {
    email: string;
    fullName: string;
    password: string;
    roleId: string;
  };
  const email = body.email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ message: 'A user with this email already exists.' }, { status: 400 });
  }

  const passwordHash = await argon2.hash(body.password);
  const created = await prisma.user.create({
    data: {
      email,
      fullName: body.fullName.trim(),
      passwordHash,
      roleId: body.roleId,
      isActive: true
    },
    select: {
      id: true,
      email: true,
      fullName: true,
      isActive: true,
      roleId: true,
      role: true
    }
  });
  return NextResponse.json(created, { status: 201 });
}
