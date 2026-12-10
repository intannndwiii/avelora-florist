import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function GET(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const dateFrom = searchParams.get('dateFrom') || '';
  const dateTo = searchParams.get('dateTo') || '';

  const db = getDb();
  let where = "WHERE s.status = 'COMPLETED'";
  const params = [];

  if (user.role === 'KASIR') {
    where += ' AND s.cashierId = ?';
    params.push(user.id);
  }
  if (dateFrom) {
    where += ' AND date(s.createdAt) >= date(?)';
    params.push(dateFrom);
  }
  if (dateTo) {
    where += ' AND date(s.createdAt) <= date(?)';
    params.push(dateTo);
  }

  const summary = db
    .prepare(
      `SELECT COUNT(*) as totalTransactions, COALESCE(SUM(s.total), 0) as totalRevenue
       FROM sales s ${where}`
    )
    .get(...params);

  const topProducts = db
    .prepare(
      `SELECT si.productName, si.sku, SUM(si.quantity) as totalQty, SUM(si.subtotal) as totalAmount
       FROM sale_items si
       JOIN sales s ON si.saleId = s.id
       ${where}
       GROUP BY si.productId, si.productName, si.sku
       ORDER BY totalQty DESC
       LIMIT 10`
    )
    .all(...params);

  const byPayment = db
    .prepare(
      `SELECT s.paymentMethod, COUNT(*) as count, COALESCE(SUM(s.total), 0) as total
       FROM sales s ${where}
       GROUP BY s.paymentMethod`
    )
    .all(...params);

  const byDate = db
    .prepare(
      `SELECT date(s.createdAt) as date, COUNT(*) as count, COALESCE(SUM(s.total), 0) as total
       FROM sales s ${where}
       GROUP BY date(s.createdAt)
       ORDER BY date DESC
       LIMIT 30`
    )
    .all(...params);

  return NextResponse.json({ summary, topProducts, byPayment, byDate });
}
