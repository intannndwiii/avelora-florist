import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { getDb } from './db';

const SECRET = process.env.AUTH_SECRET || 'avelora-florist-pos-secret-key-2026';
const COOKIE_NAME = 'avelora_session';

export function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

export function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const decoded = verifyToken(token);
  if (!decoded || !decoded.id) return null;

  const db = getDb();
  const user = db
    .prepare('SELECT id, username, name, role, isActive, phone, email, createdAt FROM users WHERE id = ?')
    .get(decoded.id);

  if (!user || !user.isActive) return null;
  return user;
}

export { COOKIE_NAME };
