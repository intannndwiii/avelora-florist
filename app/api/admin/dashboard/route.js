import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function GET(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const period = searchParams.get('period') || 'daily'; // daily | weekly | monthly
  const db = getDb();

  const totalProducts = db.prepare('SELECT COUNT(*) as c FROM products').get().c;
  const totalCategories = db.prepare('SELECT COUNT(*) as c FROM categories').get().c;
  const totalSuppliers = db.prepare('SELECT COUNT(*) as c FROM suppliers').get().c;
  const totalUsers = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
  const totalStock = db.prepare('SELECT COALESCE(SUM(stock), 0) as c FROM products').get().c;
  const totalStockIn = db.prepare("SELECT COALESCE(SUM(quantity), 0) as c FROM stock_ins WHERE status = 'APPROVED'").get().c;
  const totalStockOut = db.prepare('SELECT COALESCE(SUM(quantity), 0) as c FROM stock_outs').get().c;

  const salesSummary = db
    .prepare("SELECT COUNT(*) as count, COALESCE(SUM(total), 0) as revenue FROM sales WHERE status = 'COMPLETED'")
    .get();

  let groupExpr = "date(createdAt)";
  if (period === 'weekly') groupExpr = "strftime('%Y-W%W', createdAt)";
  if (period === 'monthly') groupExpr = "strftime('%Y-%m', createdAt)";

  const salesChart = db
    .prepare(
      `SELECT ${groupExpr} as label, COUNT(*) as count, COALESCE(SUM(total), 0) as revenue
       FROM sales WHERE status = 'COMPLETED'
       GROUP BY ${groupExpr}
       ORDER BY label DESC LIMIT 12`
    )
    .all()
    .reverse();

  const stockChart = db
    .prepare(
      `SELECT c.name as category, COALESCE(SUM(p.stock), 0) as stock
       FROM categories c
       LEFT JOIN products p ON p.categoryId = c.id
       GROUP BY c.id, c.name`
    )
    .all();

  const topProducts = db
    .prepare(
      `SELECT si.productName, si.sku, SUM(si.quantity) as totalQty, SUM(si.subtotal) as totalRevenue
       FROM sale_items si
       JOIN sales s ON si.saleId = s.id
       WHERE s.status = 'COMPLETED'
       GROUP BY si.productId, si.productName, si.sku
       ORDER BY totalQty DESC LIMIT 5`
    )
    .all();

  const lowStockProducts = db
    .prepare(
      `SELECT p.id, p.sku, p.name, p.stock, p.minStock, p.unit, c.name as categoryName
       FROM products p
       JOIN categories c ON p.categoryId = c.id
       WHERE p.stock <= p.minStock AND p.isActive = 1
       ORDER BY p.stock ASC LIMIT 10`
    )
    .all();

  const recentActivities = db
    .prepare(
      `SELECT a.id, a.action, a.details, a.createdAt, u.name as userName, u.role
       FROM activity_logs a
       JOIN users u ON a.userId = u.id
       ORDER BY a.id DESC LIMIT 10`
    )
    .all();

  return NextResponse.json({
    summary: {
      totalProducts,
      totalCategories,
      totalSuppliers,
      totalUsers,
      totalStock,
      totalStockIn,
      totalStockOut,
      totalSales: salesSummary.count,
      totalRevenue: salesSummary.revenue,
    },
    salesChart,
    stockChart,
    topProducts,
    lowStockProducts,
    recentActivities,
  });
}
