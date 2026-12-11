import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = getDb();
  const isKasir = user.role === 'KASIR';
  const cashierFilter = isKasir ? 'AND s.cashierId = ?' : '';
  const params = isKasir ? [user.id] : [];

  const todayStats = db
    .prepare(
      `SELECT
         COUNT(*) as totalTransactions,
         COALESCE(SUM(CASE WHEN s.status = 'COMPLETED' THEN s.total ELSE 0 END), 0) as totalRevenue,
         SUM(CASE WHEN s.status = 'COMPLETED' THEN 1 ELSE 0 END) as completedCount,
         SUM(CASE WHEN s.status = 'CANCELLED' THEN 1 ELSE 0 END) as cancelledCount
       FROM sales s
       WHERE date(s.createdAt) = date('now') ${cashierFilter}`
    )
    .get(...params);

  const itemsSoldRow = db
    .prepare(
      `SELECT COALESCE(SUM(si.quantity), 0) as totalItemsSold
       FROM sale_items si
       JOIN sales s ON si.saleId = s.id
       WHERE date(s.createdAt) = date('now') AND s.status = 'COMPLETED' ${cashierFilter}`
    )
    .get(...params);

  const paymentSummary = db
    .prepare(
      `SELECT s.paymentMethod, COUNT(*) as count, COALESCE(SUM(s.total), 0) as total
       FROM sales s
       WHERE date(s.createdAt) = date('now') AND s.status = 'COMPLETED' ${cashierFilter}
       GROUP BY s.paymentMethod`
    )
    .all(...params);

  const chartData = db
    .prepare(
      `SELECT date(s.createdAt) as day, COUNT(*) as count, COALESCE(SUM(s.total), 0) as revenue
       FROM sales s
       WHERE s.status = 'COMPLETED' AND date(s.createdAt) >= date('now', '-6 days') ${cashierFilter}
       GROUP BY date(s.createdAt)
       ORDER BY day ASC`
    )
    .all(...params);

  const recentSales = db
    .prepare(
      `SELECT s.id, s.invoiceNo, s.total, s.paymentMethod, s.status, s.createdAt
       FROM sales s
       WHERE 1=1 ${cashierFilter}
       ORDER BY s.id DESC
       LIMIT 8`
    )
    .all(...params);

  return NextResponse.json({
    stats: {
      totalTransactions: todayStats?.totalTransactions || 0,
      totalRevenue: todayStats?.totalRevenue || 0,
      totalItemsSold: itemsSoldRow?.totalItemsSold || 0,
      completedCount: todayStats?.completedCount || 0,
      cancelledCount: todayStats?.cancelledCount || 0,
    },
    paymentSummary,
    chartData,
    recentSales,
  });
}
