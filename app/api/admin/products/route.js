import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').trim();
  const categoryId = searchParams.get('categoryId') || '';

  const db = getDb();
  let sql = `SELECT p.*, c.name as categoryName FROM products p JOIN categories c ON p.categoryId = c.id WHERE 1=1`;
  const params = [];
  if (q) {
    sql += ' AND (p.name LIKE ? OR p.sku LIKE ? OR p.barcode LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (categoryId) {
    sql += ' AND p.categoryId = ?';
    params.push(Number(categoryId));
  }
  sql += ' ORDER BY p.id DESC';

  const products = db.prepare(sql).all(...params);
  const categories = db.prepare('SELECT id, name FROM categories ORDER BY name ASC').all();
  return NextResponse.json({ products, categories });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  try {
    const b = await request.json();
    const db = getDb();
    const res = db
      .prepare(
        `INSERT INTO products (sku, barcode, name, categoryId, buyPrice, sellPrice, unit, stock, minStock, imageUrl, isActive)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        b.sku,
        b.barcode || null,
        b.name,
        Number(b.categoryId),
        Number(b.buyPrice || 0),
        Number(b.sellPrice),
        b.unit || 'pcs',
        Number(b.stock || 0),
        Number(b.minStock || 5),
        b.imageUrl || null,
        b.isActive === false ? 0 : 1
      );
    logActivity(user.id, 'CREATE_PRODUCT', `Menambahkan produk ${b.name} (${b.sku})`);
    return NextResponse.json({ ok: true, id: res.lastInsertRowid });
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
      db.prepare("UPDATE products SET isActive = ?, updatedAt = datetime('now') WHERE id = ?").run(
        b.toggleActive ? 1 : 0,
        Number(b.id)
      );
      logActivity(user.id, 'TOGGLE_PRODUCT', `Mengubah status produk ID ${b.id}`);
      return NextResponse.json({ ok: true });
    }
    db.prepare(
      `UPDATE products SET sku=?, barcode=?, name=?, categoryId=?, buyPrice=?, sellPrice=?, unit=?, minStock=?, imageUrl=?, updatedAt=datetime('now') WHERE id=?`
    ).run(
      b.sku,
      b.barcode || null,
      b.name,
      Number(b.categoryId),
      Number(b.buyPrice || 0),
      Number(b.sellPrice),
      b.unit || 'pcs',
      Number(b.minStock || 5),
      b.imageUrl || null,
      Number(b.id)
    );
    logActivity(user.id, 'UPDATE_PRODUCT', `Mengedit produk ${b.name}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get('id'));
  try {
    const db = getDb();
    db.prepare('DELETE FROM products WHERE id = ?').run(id);
    logActivity(user.id, 'DELETE_PRODUCT', `Menghapus produk ID ${id}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: 'Produk tidak dapat dihapus karena sudah memiliki riwayat transaksi' }, { status: 400 });
  }
}
