import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const db = getDb();

  const products = db
    .prepare(
      `SELECT p.id, p.sku, p.name, p.stock, p.minStock, p.unit, c.name as categoryName
       FROM products p JOIN categories c ON p.categoryId = c.id
       ORDER BY p.stock ASC`
    )
    .all();

  const movements = db
    .prepare(
      `SELECT m.*, p.name as productName, p.sku, u.name as userName
       FROM stock_movements m
       JOIN products p ON m.productId = p.id
       JOIN users u ON m.userId = u.id
       ORDER BY m.id DESC LIMIT 50`
    )
    .all();

  const opnames = db
    .prepare(
      `SELECT o.*, p.name as productName, p.sku, u.name as userName
       FROM stock_opnames o
       JOIN products p ON o.productId = p.id
       JOIN users u ON o.userId = u.id
       ORDER BY o.id DESC LIMIT 50`
    )
    .all();

  return NextResponse.json({ products, movements, opnames });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const body = await request.json();
  const db = getDb();

  if (body.action === 'adjust') {
    const { productId, newStock, minStock, reason } = body;
    const prod = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(productId));
    if (!prod) return NextResponse.json({ error: 'Produk tidak ditemukan' }, { status: 404 });

    const targetStock = Number(newStock);
    const diff = targetStock - prod.stock;
    db.exec('BEGIN IMMEDIATE');
    try {
      db.prepare("UPDATE products SET stock = ?, minStock = ?, updatedAt = datetime('now') WHERE id = ?").run(
        targetStock,
        minStock !== undefined ? Number(minStock) : prod.minStock,
        prod.id
      );
      db.prepare(
        `INSERT INTO stock_movements (productId, type, quantity, previousStock, newStock, reason, userId)
         VALUES (?, 'ADJUSTMENT', ?, ?, ?, ?, ?)`
      ).run(prod.id, diff, prod.stock, targetStock, reason || 'Penyesuaian stok Admin', user.id);
      db.exec('COMMIT');
      logActivity(user.id, 'STOCK_ADJUSTMENT', `${prod.name}: ${prod.stock} -> ${targetStock}`);
      return NextResponse.json({ ok: true });
    } catch (e) {
      db.exec('ROLLBACK');
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
  }

  if (body.action === 'approve_opname' || body.action === 'reject_opname') {
    const op = db.prepare('SELECT * FROM stock_opnames WHERE id = ?').get(Number(body.opnameId));
    if (!op || op.status !== 'PENDING') {
      return NextResponse.json({ error: 'Data stok opname tidak valid' }, { status: 400 });
    }
    const status = body.action === 'approve_opname' ? 'APPROVED' : 'REJECTED';
    db.exec('BEGIN IMMEDIATE');
    try {
      db.prepare("UPDATE stock_opnames SET status=?, approvedBy=?, updatedAt=datetime('now') WHERE id=?").run(
        status,
        user.id,
        op.id
      );
      if (status === 'APPROVED') {
        const prod = db.prepare('SELECT stock FROM products WHERE id = ?').get(op.productId);
        db.prepare("UPDATE products SET stock = ?, updatedAt = datetime('now') WHERE id = ?").run(
          op.actualStock,
          op.productId
        );
        db.prepare(
          `INSERT INTO stock_movements (productId, type, quantity, previousStock, newStock, reason, userId)
           VALUES (?, 'OPNAME', ?, ?, ?, ?, ?)`
        ).run(op.productId, op.difference, prod.stock, op.actualStock, 'Persetujuan Stok Opname', user.id);
      }
      db.exec('COMMIT');
      logActivity(user.id, status === 'APPROVED' ? 'APPROVE_OPNAME' : 'REJECT_OPNAME', `Opname ID ${op.id}`);
      return NextResponse.json({ ok: true });
    } catch (e) {
      db.exec('ROLLBACK');
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
  }

  return NextResponse.json({ error: 'Aksi tidak dikenal' }, { status: 400 });
}
