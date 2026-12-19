import * as argon2 from 'argon2';
import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, signAccessToken } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = (body.email || '').trim().toLowerCase();
    const password = body.password || '';

    if (!email || password.length < 6) {
      return NextResponse.json({ message: 'Valid email and password are required.' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { role: true }
    });

    if (!user || !user.isActive) {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    }

    const valid = await argon2.verify(user.passwordHash, password);
    if (!valid) {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { isLoggedIn: true, lastSeenAt: new Date() }
    });

    const token = await signAccessToken(user.id, user.email);
    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role
      }
    });

    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 8
    });

    return response;
  } catch {
    return NextResponse.json({ message: 'Login failed.' }, { status: 500 });
  }
}
