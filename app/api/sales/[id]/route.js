import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function GET(request, { params }) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const db = getDb();

  const sale = db
    .prepare(
      `SELECT s.*, u.name as cashierName
       FROM sales s
       JOIN users u ON s.cashierId = u.id
       WHERE s.id = ? OR s.invoiceNo = ?`
    )
    .get(Number(id) || -1, id);

  if (!sale) {
    return NextResponse.json({ error: 'Transaksi tidak ditemukan' }, { status: 404 });
  }
  if (user.role === 'KASIR' && sale.cashierId !== user.id) {
    return NextResponse.json({ error: 'Akses ditolak' }, { status: 403 });
  }

  const items = db.prepare('SELECT * FROM sale_items WHERE saleId = ?').all(sale.id);
  const store = db.prepare('SELECT * FROM store_settings WHERE id = 1').get();

  return NextResponse.json({ sale, items, store });
}
