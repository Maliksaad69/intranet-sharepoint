import { jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { prisma } from './prisma';

export const AUTH_COOKIE_NAME = 'be_erc_token';

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET || 'be-homecare-local-dev-jwt-secret-change-in-production-2026';
  return new TextEncoder().encode(secret);
}

export async function signAccessToken(userId: string, email: string): Promise<string> {
  return new SignJWT({ sub: userId, email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(getJwtSecret());
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (!payload.sub) return null;

    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      include: { role: true }
    });

    if (!user || !user.isActive) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role
    };
  } catch {
    return null;
  }
}

export async function requireUser() {
  const user = await getSessionUser();
  if (!user) {
    return {
      user: null,
      errorResponse: NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    };
  }
  return { user, errorResponse: null };
}

export async function requireAdmin() {
  const { user, errorResponse } = await requireUser();
  if (errorResponse || !user) {
    return { user: null, errorResponse };
  }
  if (!user.role.isAdminRole) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { message: 'Administrator role (Management or IT) is required.' },
        { status: 403 }
      )
    };
  }
  return { user, errorResponse: null };
}
