import { NextResponse } from 'next/server';
import { getSessionUser, COOKIE_NAME } from '@/lib/auth';
import { logActivity } from '@/lib/db';

export async function POST() {
  const user = await getSessionUser();
  if (user) {
    logActivity(user.id, 'LOGOUT', 'Logout dari sistem');
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    maxAge: 0,
  });
  return res;
}
