import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { generateToken } from '@/lib/auth';
import { getMongoClient } from '@/lib/mongoConnect';
import { normalizeEmail, providerListLabel } from '@/lib/identity';
import { cookies } from 'next/headers';
import { checkRateLimit } from '@/lib/rateLimit';
import { resolveRequestMeta } from '@/lib/requestContext';
import { recordSecurityEvent } from '@/lib/securityEvents';
import { requireHuman, issueTurnstileTicket } from '@/lib/turnstile';

export async function POST(request: Request) {
  // Turnstile human verification.
  const human = await requireHuman(request as any, "signin");
  if (!human.ok) {
    return NextResponse.json({ success: false, message: human.error }, { status: 403 });
  }

  // H6/H7 hotfix: rate-limit login attempts per IP to defeat credential stuffing.
  const meta = await resolveRequestMeta(request as any);
  const ipRl = await checkRateLimit(`auth:signin:ip:${meta.ip}`, 10, 60 * 1000, { failOpen: true });
  if (!ipRl.allowed) {
    await recordSecurityEvent({
      type: "auth.rate_limited",
      ip: meta.ip,
      meta: { endpoint: "/api/auth/signin" },
    });
    return NextResponse.json(
      { success: false, message: "Too many login attempts. Try again in a minute." },
      { status: 429, headers: { "Retry-After": String(Math.ceil(ipRl.windowMs / 1000)) } }
    );
  }

  const { email, password } = await (request as any).json();
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail || !password) {
    return NextResponse.json(
      { success: false, message: 'Email and password are required' },
      { status: 400 }
    );
  }

  const db = await getMongoClient();
  const user = await db.collection('user').findOne({ email: normalizedEmail });

  // Equalize the response to reduce enumeration signal.
  if (!user || !user.password) {
    await recordSecurityEvent({
      type: "auth.invalid_credentials",
      ip: meta.ip,
      meta: { email: normalizedEmail },
    });
    return NextResponse.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    );
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    await recordSecurityEvent({
      type: "auth.invalid_credentials",
      ip: meta.ip,
      meta: { email: normalizedEmail },
    });
    return NextResponse.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    );
  }

  const token = generateToken(user._id.toString());
  (await cookies()).set('token', token, {
    httpOnly: true, secure: true, sameSite: 'strict', path: '/',
  });

  // Issue a signed ticket so the user skips Turnstile for 30 minutes.
  const res = NextResponse.json({ success: true });
  await issueTurnstileTicket(res, "signin", meta.ip);
  return res;
}
