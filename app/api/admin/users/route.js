import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const db = getDb();
  const users = db
    .prepare('SELECT id, username, name, role, isActive, phone, email, createdAt FROM users ORDER BY id DESC')
    .all();
  const activities = db
    .prepare(
      `SELECT a.*, u.username, u.name as userName
       FROM activity_logs a JOIN users u ON a.userId = u.id
       ORDER BY a.id DESC LIMIT 50`
    )
    .all();
  return NextResponse.json({ users, activities });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    const { username, name, password, role, phone, email } = await request.json();
    if (!username || !name || !password) {
      return NextResponse.json({ error: 'Username, nama, dan password wajib diisi' }, { status: 400 });
    }
    const hash = bcrypt.hashSync(password, 10);
    getDb()
      .prepare('INSERT INTO users (username, name, passwordHash, role, phone, email) VALUES (?, ?, ?, ?, ?, ?)')
      .run(username.trim(), name.trim(), hash, role || 'KASIR', phone || null, email || null);
    logActivity(user.id, 'CREATE_USER', `Menambahkan pengguna ${username} (${role})`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function PUT(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    const b = await request.json();
    const db = getDb();
    if (b.toggleActive !== undefined) {
      db.prepare("UPDATE users SET isActive=?, updatedAt=datetime('now') WHERE id=?").run(
        b.toggleActive ? 1 : 0,
        Number(b.id)
      );
      logActivity(user.id, 'TOGGLE_USER', `Mengubah status aktif user ID ${b.id}`);
      return NextResponse.json({ ok: true });
    }
    if (b.password) {
      const hash = bcrypt.hashSync(b.password, 10);
      db.prepare(
        "UPDATE users SET name=?, role=?, phone=?, email=?, passwordHash=?, updatedAt=datetime('now') WHERE id=?"
      ).run(b.name, b.role, b.phone || null, b.email || null, hash, Number(b.id));
    } else {
      db.prepare(
        "UPDATE users SET name=?, role=?, phone=?, email=?, updatedAt=datetime('now') WHERE id=?"
      ).run(b.name, b.role, b.phone || null, b.email || null, Number(b.id));
    }
    logActivity(user.id, 'UPDATE_USER', `Mengedit pengguna ${b.name}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const id = Number(new URL(request.url).searchParams.get('id'));
  if (id === user.id) return NextResponse.json({ error: 'Tidak dapat menghapus akun sendiri' }, { status: 400 });
  try {
    getDb().prepare('DELETE FROM users WHERE id = ?').run(id);
    logActivity(user.id, 'DELETE_USER', `Menghapus pengguna ID ${id}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Pengguna memiliki riwayat transaksi' }, { status: 400 });
  }
}
