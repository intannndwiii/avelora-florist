import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const db = getDb();
  const items = db
    .prepare(
      `SELECT so.*, p.name as productName, p.sku, u.name as userName
       FROM stock_outs so
       JOIN products p ON so.productId = p.id
       JOIN users u ON so.userId = u.id
       ORDER BY so.id DESC`
    )
    .all();
  const products = db.prepare('SELECT id, sku, name, stock FROM products ORDER BY name ASC').all();
  return NextResponse.json({ items, products });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  try {
    const { productId, quantity, reasonType, notes, proofUrl } = await request.json();
    const qty = Number(quantity);
    if (!productId || qty <= 0 || !reasonType) {
      return NextResponse.json({ error: 'Produk, jumlah, dan alasan wajib diisi' }, { status: 400 });
    }

    const db = getDb();
    const prod = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(productId));
    if (!prod) return NextResponse.json({ error: 'Produk tidak ditemukan' }, { status: 404 });
    if (prod.stock < qty) return NextResponse.json({ error: 'Stok tidak mencukupi' }, { status: 400 });

    db.exec('BEGIN IMMEDIATE');
    try {
      db.prepare(
        `INSERT INTO stock_outs (productId, quantity, reasonType, notes, proofUrl, userId)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).run(prod.id, qty, reasonType, notes || null, proofUrl || null, user.id);

      const newStock = prod.stock - qty;
      db.prepare("UPDATE products SET stock = ?, updatedAt = datetime('now') WHERE id = ?").run(newStock, prod.id);
      db.prepare(
        `INSERT INTO stock_movements (productId, type, quantity, previousStock, newStock, reason, userId)
         VALUES (?, 'OUT', ?, ?, ?, ?, ?)`
      ).run(prod.id, -qty, prod.stock, newStock, `${reasonType}: ${notes || ''}`, user.id);

      db.exec('COMMIT');
      logActivity(user.id, 'STOCK_OUT', `Barang keluar ${prod.name} (-${qty}, ${reasonType})`);
      return NextResponse.json({ ok: true });
    } catch (e) {
      db.exec('ROLLBACK');
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
