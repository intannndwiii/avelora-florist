import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const db = getDb();
  const returns = db
    .prepare(
      `SELECT r.*, s.invoiceNo, u.name as cashierName
       FROM return_requests r
       JOIN sales s ON r.saleId = s.id
       JOIN users u ON r.cashierId = u.id
       ORDER BY r.id DESC`
    )
    .all();
  const getItems = db.prepare('SELECT * FROM return_items WHERE returnRequestId = ?');
  return NextResponse.json({
    returns: returns.map((r) => ({ ...r, items: getItems.all(r.id) })),
  });
}

export async function PATCH(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const { returnId, status, adminNote, restoreStock } = await request.json();
  if (!['APPROVED', 'REJECTED'].includes(status)) {
    return NextResponse.json({ error: 'Status tidak valid' }, { status: 400 });
  }

  const db = getDb();
  const reqRow = db.prepare('SELECT * FROM return_requests WHERE id = ?').get(Number(returnId));
  if (!reqRow || reqRow.status !== 'PENDING') {
    return NextResponse.json({ error: 'Pengajuan retur tidak valid atau sudah diproses' }, { status: 400 });
  }

  const items = db.prepare('SELECT * FROM return_items WHERE returnRequestId = ?').all(reqRow.id);
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare(
      "UPDATE return_requests SET status = ?, adminNote = ?, updatedAt = datetime('now') WHERE id = ?"
    ).run(status, adminNote || null, reqRow.id);

    if (status === 'APPROVED' && restoreStock) {
      for (const item of items) {
        if (item.condition === 'BAIK') {
          const prod = db.prepare('SELECT stock FROM products WHERE id = ?').get(item.productId);
          if (prod) {
            const newStock = prod.stock + item.quantity;
            db.prepare("UPDATE products SET stock = ?, updatedAt = datetime('now') WHERE id = ?").run(
              newStock,
              item.productId
            );
            db.prepare(
              `INSERT INTO stock_movements (productId, type, quantity, previousStock, newStock, reason, userId)
               VALUES (?, 'RETURN', ?, ?, ?, 'Retur Disetujui (Kondisi Baik)', ?)`
            ).run(item.productId, item.quantity, prod.stock, newStock, user.id);
          }
        }
      }
    }
    db.exec('COMMIT');
    logActivity(user.id, 'PROCESS_RETURN', `Retur ID ${reqRow.id} -> ${status}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    db.exec('ROLLBACK');
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
