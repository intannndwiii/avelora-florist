import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const db = getDb();
  const items = db
    .prepare(
      `SELECT si.*, p.name as productName, p.sku, s.name as supplierName, u.name as userName
       FROM stock_ins si
       JOIN products p ON si.productId = p.id
       LEFT JOIN suppliers s ON si.supplierId = s.id
       JOIN users u ON si.userId = u.id
       ORDER BY si.id DESC`
    )
    .all();
  const products = db.prepare('SELECT id, sku, name, buyPrice, stock FROM products ORDER BY name ASC').all();
  const suppliers = db.prepare('SELECT id, name FROM suppliers ORDER BY name ASC').all();
  return NextResponse.json({ items, products, suppliers });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  try {
    const { referenceNo, supplierId, productId, quantity, buyPrice, proofUrl } = await request.json();
    const qty = Number(quantity);
    const price = Number(buyPrice || 0);
    if (!productId || qty <= 0) {
      return NextResponse.json({ error: 'Produk dan jumlah wajib diisi' }, { status: 400 });
    }

    const db = getDb();
    const prod = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(productId));
    if (!prod) return NextResponse.json({ error: 'Produk tidak ditemukan' }, { status: 404 });

    db.exec('BEGIN IMMEDIATE');
    try {
      db.prepare(
        `INSERT INTO stock_ins (referenceNo, supplierId, productId, quantity, buyPrice, totalCost, proofUrl, userId, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'APPROVED')`
      ).run(
        referenceNo || `IN-${Date.now()}`,
        supplierId ? Number(supplierId) : null,
        prod.id,
        qty,
        price,
        qty * price,
        proofUrl || null,
        user.id
      );

      const newStock = prod.stock + qty;
      db.prepare("UPDATE products SET stock = ?, buyPrice = ?, updatedAt = datetime('now') WHERE id = ?").run(
        newStock,
        price > 0 ? price : prod.buyPrice,
        prod.id
      );
      db.prepare(
        `INSERT INTO stock_movements (productId, type, quantity, previousStock, newStock, reason, userId, referenceNo)
         VALUES (?, 'IN', ?, ?, ?, 'Barang Masuk', ?, ?)`
      ).run(prod.id, qty, prod.stock, newStock, user.id, referenceNo || null);

      db.exec('COMMIT');
      logActivity(user.id, 'STOCK_IN', `Barang masuk ${prod.name} (+${qty})`);
      return NextResponse.json({ ok: true });
    } catch (e) {
      db.exec('ROLLBACK');
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
