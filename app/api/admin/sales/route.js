import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').trim();
  const cashierId = searchParams.get('cashierId') || '';
  const dateFrom = searchParams.get('dateFrom') || '';
  const dateTo = searchParams.get('dateTo') || '';

  const db = getDb();
  let where = 'WHERE 1=1';
  const params = [];
  if (q) {
    where += ' AND s.invoiceNo LIKE ?';
    params.push(`%${q}%`);
  }
  if (cashierId) {
    where += ' AND s.cashierId = ?';
    params.push(Number(cashierId));
  }
  if (dateFrom) {
    where += ' AND date(s.createdAt) >= date(?)';
    params.push(dateFrom);
  }
  if (dateTo) {
    where += ' AND date(s.createdAt) <= date(?)';
    params.push(dateTo);
  }

  const sales = db
    .prepare(
      `SELECT s.*, u.name as cashierName
       FROM sales s JOIN users u ON s.cashierId = u.id
       ${where} ORDER BY s.id DESC LIMIT 100`
    )
    .all(...params);

  const cashiers = db.prepare("SELECT id, name FROM users WHERE role IN ('KASIR', 'ADMIN')").all();
  return NextResponse.json({ sales, cashiers });
}

export async function PATCH(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const { saleId, action } = await request.json();
  if (action !== 'cancel') return NextResponse.json({ error: 'Aksi tidak valid' }, { status: 400 });

  const db = getDb();
  const sale = db.prepare('SELECT * FROM sales WHERE id = ?').get(Number(saleId));
  if (!sale || sale.status === 'CANCELLED') {
    return NextResponse.json({ error: 'Transaksi tidak ditemukan atau sudah dibatalkan' }, { status: 400 });
  }

  const items = db.prepare('SELECT * FROM sale_items WHERE saleId = ?').all(sale.id);
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare("UPDATE sales SET status = 'CANCELLED' WHERE id = ?").run(sale.id);
    for (const item of items) {
      const prod = db.prepare('SELECT stock FROM products WHERE id = ?').get(item.productId);
      if (prod) {
        const newStock = prod.stock + item.quantity;
        db.prepare("UPDATE products SET stock = ?, updatedAt = datetime('now') WHERE id = ?").run(newStock, item.productId);
        db.prepare(
          `INSERT INTO stock_movements (productId, type, quantity, previousStock, newStock, reason, userId, referenceNo)
           VALUES (?, 'ADJUSTMENT', ?, ?, ?, 'Pembatalan Transaksi', ?, ?)`
        ).run(item.productId, item.quantity, prod.stock, newStock, user.id, sale.invoiceNo);
      }
    }
    db.exec('COMMIT');
    logActivity(user.id, 'CANCEL_SALE', `Membatalkan transaksi ${sale.invoiceNo}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    db.exec('ROLLBACK');
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
