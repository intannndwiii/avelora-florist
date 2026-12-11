import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const db = getDb();
  const categories = db
    .prepare(
      `SELECT c.*, COUNT(p.id) as productCount
       FROM categories c LEFT JOIN products p ON p.categoryId = c.id
       GROUP BY c.id ORDER BY c.id DESC`
    )
    .all();
  return NextResponse.json({ categories });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    const { name, description } = await request.json();
    const db = getDb();
    db.prepare('INSERT INTO categories (name, description) VALUES (?, ?)').run(name, description || null);
    logActivity(user.id, 'CREATE_CATEGORY', `Menambahkan kategori ${name}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function PUT(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    const { id, name, description } = await request.json();
    const db = getDb();
    db.prepare('UPDATE categories SET name = ?, description = ? WHERE id = ?').run(name, description || null, Number(id));
    logActivity(user.id, 'UPDATE_CATEGORY', `Mengedit kategori ${name}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const id = Number(new URL(request.url).searchParams.get('id'));
  try {
    getDb().prepare('DELETE FROM categories WHERE id = ?').run(id);
    logActivity(user.id, 'DELETE_CATEGORY', `Menghapus kategori ID ${id}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Kategori masih digunakan oleh produk' }, { status: 400 });
  }
}
