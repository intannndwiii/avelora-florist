import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = getDb();
  let where = '';
  const params = [];
  if (user.role === 'KASIR') {
    where = 'WHERE r.cashierId = ?';
    params.push(user.id);
  }

  const returns = db
    .prepare(
      `SELECT r.*, s.invoiceNo, u.name as cashierName
       FROM return_requests r
       JOIN sales s ON r.saleId = s.id
       JOIN users u ON r.cashierId = u.id
       ${where}
       ORDER BY r.id DESC`
    )
    .all(...params);

  const getItems = db.prepare('SELECT * FROM return_items WHERE returnRequestId = ?');
  const enriched = returns.map((r) => ({
    ...r,
    items: getItems.all(r.id),
  }));

  return NextResponse.json({ returns: enriched });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { invoiceNo, items, reason, photoUrl } = await request.json();
    if (!invoiceNo || !reason || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Nomor transaksi, barang yang diretur, dan alasan wajib diisi' },
        { status: 400 }
      );
    }

    const db = getDb();
    const sale = db.prepare('SELECT * FROM sales WHERE invoiceNo = ?').get(invoiceNo.trim());
    if (!sale) {
      return NextResponse.json({ error: 'Nomor transaksi tidak ditemukan' }, { status: 404 });
    }

    db.exec('BEGIN IMMEDIATE');
    try {
      const res = db
        .prepare(
          `INSERT INTO return_requests (saleId, cashierId, status, reason, photoUrl)
           VALUES (?, ?, 'PENDING', ?, ?)`
        )
        .run(sale.id, user.id, reason.trim(), photoUrl || null);

      const returnId = res.lastInsertRowid;
      const insertItem = db.prepare(
        'INSERT INTO return_items (returnRequestId, productId, productName, quantity, condition) VALUES (?, ?, ?, ?, ?)'
      );

      for (const item of items) {
        if (!item.quantity || Number(item.quantity) <= 0) continue;
        insertItem.run(
          returnId,
          item.productId,
          item.productName,
          Number(item.quantity),
          item.condition || 'BAIK'
        );
      }

      db.exec('COMMIT');
      logActivity(user.id, 'SUBMIT_RETURN', `Mengajukan retur untuk ${invoiceNo}`);
      return NextResponse.json({ ok: true, id: returnId });
    } catch (innerErr) {
      db.exec('ROLLBACK');
      return NextResponse.json({ error: innerErr.message }, { status: 400 });
    }
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Gagal mengajukan retur' }, { status: 500 });
  }
}
