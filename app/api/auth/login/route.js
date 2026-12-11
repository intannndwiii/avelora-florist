import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDb, logActivity } from '@/lib/db';
import { signToken, COOKIE_NAME } from '@/lib/auth';

export async function POST(request) {
  try {
    const { username, password } = await request.json();
    if (!username || !password) {
      return NextResponse.json({ error: 'Username dan password wajib diisi' }, { status: 400 });
    }

    const db = getDb();
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username.trim());
    if (!user) {
      return NextResponse.json({ error: 'Username atau password salah' }, { status: 401 });
    }
    if (!user.isActive) {
      return NextResponse.json({ error: 'Akun Anda sedang dinonaktifkan' }, { status: 403 });
    }

    const valid = bcrypt.compareSync(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: 'Username atau password salah' }, { status: 401 });
    }

    const token = signToken({ id: user.id, role: user.role, username: user.username });
    logActivity(user.id, 'LOGIN', `Login berhasil sebagai ${user.role}`);

    const res = NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
        phone: user.phone,
        email: user.email,
      },
    });

    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Gagal login' }, { status: 500 });
  }
}
