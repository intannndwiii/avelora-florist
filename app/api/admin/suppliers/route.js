import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const db = getDb();
  const suppliers = db.prepare('SELECT * FROM suppliers ORDER BY id DESC').all();
  const history = db
    .prepare(
      `SELECT si.*, p.name as productName, s.name as supplierName
       FROM stock_ins si
       JOIN products p ON si.productId = p.id
       LEFT JOIN suppliers s ON si.supplierId = s.id
       ORDER BY si.id DESC LIMIT 50`
    )
    .all();
  return NextResponse.json({ suppliers, history });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    const { name, address, phone, email } = await request.json();
    getDb()
      .prepare('INSERT INTO suppliers (name, address, phone, email) VALUES (?, ?, ?, ?)')
      .run(name, address || null, phone || null, email || null);
    logActivity(user.id, 'CREATE_SUPPLIER', `Menambahkan supplier ${name}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function PUT(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  try {
    const { id, name, address, phone, email } = await request.json();
    getDb()
      .prepare('UPDATE suppliers SET name=?, address=?, phone=?, email=? WHERE id=?')
      .run(name, address || null, phone || null, email || null, Number(id));
    logActivity(user.id, 'UPDATE_SUPPLIER', `Mengedit supplier ${name}`);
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
    getDb().prepare('DELETE FROM suppliers WHERE id = ?').run(id);
    logActivity(user.id, 'DELETE_SUPPLIER', `Menghapus supplier ID ${id}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Supplier tidak dapat dihapus' }, { status: 400 });
  }
}
