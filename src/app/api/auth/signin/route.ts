import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { generateToken } from '@/lib/auth';
import { getMongoClient } from '@/lib/mongoConnect';
import { normalizeEmail, providerListLabel } from '@/lib/identity';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  const { email, password } = await request.json();
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail || !password) {
    return NextResponse.json(
      { success: false, message: 'Email and password are required' },
      { status: 400 }
    );
  }

  const db = await getMongoClient();
  const user = await db.collection('user').findOne({ email: normalizedEmail });

  const providers = user?.providers && typeof user.providers === "object"
    ? Object.keys(user.providers)
    : [];

  if (user && !user.password && providers.length) {
    const label = providerListLabel(providers);
    return NextResponse.json(
      {
        success: false,
        message: `This email is already registered with ${label}. Please sign in with ${label} instead.`,
        providers,
      },
      { status: 401 }
    );
  }

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return NextResponse.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    );
  }

  const token = generateToken(user._id.toString());
  (await cookies()).set('token', token, {
    httpOnly: true, secure: true, sameSite: 'strict', path: '/',
  });

  return NextResponse.json({ success: true });
}