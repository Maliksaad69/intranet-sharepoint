import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, getSessionUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST() {
  try {
    const user = await getSessionUser();
    if (user) {
      await prisma.user.update({
        where: { id: user.id },
        data: { isLoggedIn: false }
      });
    }
  } catch {
    // Still clear cookie even if DB update fails
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(AUTH_COOKIE_NAME);
  return response;
}
