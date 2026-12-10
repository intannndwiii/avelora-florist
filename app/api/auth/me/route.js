import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const db = getDb();
  const activities = db
    .prepare('SELECT id, action, details, createdAt FROM activity_logs WHERE userId = ? ORDER BY id DESC LIMIT 20')
    .all(user.id);

  return NextResponse.json({ user, activities });
}

export async function PATCH(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const db = getDb();

    if (body.action === 'change_password') {
      const { currentPassword, newPassword } = body;
      if (!currentPassword || !newPassword || newPassword.length < 6) {
        return NextResponse.json(
          { error: 'Password baru minimal 6 karakter dan password lama wajib diisi' },
          { status: 400 }
        );
      }
      const row = db.prepare('SELECT passwordHash FROM users WHERE id = ?').get(user.id);
      if (!bcrypt.compareSync(currentPassword, row.passwordHash)) {
        return NextResponse.json({ error: 'Password lama tidak sesuai' }, { status: 400 });
      }
      const newHash = bcrypt.hashSync(newPassword, 10);
      db.prepare("UPDATE users SET passwordHash = ?, updatedAt = datetime('now') WHERE id = ?").run(
        newHash,
        user.id
      );
      logActivity(user.id, 'CHANGE_PASSWORD', 'Mengubah password akun');
      return NextResponse.json({ ok: true, message: 'Password berhasil diubah' });
    }

    const { name, phone, email } = body;
    if (!name || !name.trim()) {
      return NextResponse.json({ error: 'Nama wajib diisi' }, { status: 400 });
    }

    db.prepare(
      "UPDATE users SET name = ?, phone = ?, email = ?, updatedAt = datetime('now') WHERE id = ?"
    ).run(name.trim(), phone || null, email || null, user.id);

    logActivity(user.id, 'UPDATE_PROFILE', 'Memperbarui informasi profil');
    const updated = db
      .prepare('SELECT id, username, name, role, isActive, phone, email, createdAt FROM users WHERE id = ?')
      .get(user.id);

    return NextResponse.json({ ok: true, user: updated });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Gagal memperbarui profil' }, { status: 500 });
  }
}
