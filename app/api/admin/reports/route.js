import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function GET(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'sales';
  const dateFrom = searchParams.get('dateFrom') || '';
  const dateTo = searchParams.get('dateTo') || '';
  const db = getDb();

  const dateFilter = (col) => {
    let w = '';
    const p = [];
    if (dateFrom) {
      w += ` AND date(${col}) >= date(?)`;
      p.push(dateFrom);
    }
    if (dateTo) {
      w += ` AND date(${col}) <= date(?)`;
      p.push(dateTo);
    }
    return { w, p };
  };

  if (type === 'inventory') {
    const rows = db
      .prepare(
        `SELECT p.sku, p.name, c.name as category, p.buyPrice, p.sellPrice, p.stock, p.minStock, p.unit,
                (p.buyPrice * p.stock) as stockValue
         FROM products p JOIN categories c ON p.categoryId = c.id ORDER BY p.name ASC`
      )
      .all();
    return NextResponse.json({ rows });
  }

  if (type === 'gross_profit') {
    const { w, p } = dateFilter('s.createdAt');
    const rows = db
      .prepare(
        `SELECT si.productName, si.sku, SUM(si.quantity) as qty,
                SUM(si.subtotal) as revenue,
                SUM(si.quantity * pr.buyPrice) as cost,
                SUM(si.subtotal - (si.quantity * pr.buyPrice)) as grossProfit
         FROM sale_items si
         JOIN sales s ON si.saleId = s.id
         JOIN products pr ON si.productId = pr.id
         WHERE s.status = 'COMPLETED' ${w}
         GROUP BY si.productId, si.productName, si.sku
         ORDER BY grossProfit DESC`
      )
      .all(...p);
    return NextResponse.json({ rows });
  }

  if (type === 'unsold') {
    const rows = db
      .prepare(
        `SELECT p.sku, p.name, p.stock, p.sellPrice
         FROM products p
         WHERE p.id NOT IN (SELECT DISTINCT productId FROM sale_items)
         ORDER BY p.name ASC`
      )
      .all();
    return NextResponse.json({ rows });
  }

  if (type === 'stock_in') {
    const { w, p } = dateFilter('si.createdAt');
    const rows = db
      .prepare(
        `SELECT si.referenceNo, p.name as productName, s.name as supplierName, si.quantity, si.buyPrice, si.totalCost, si.createdAt
         FROM stock_ins si
         JOIN products p ON si.productId = p.id
         LEFT JOIN suppliers s ON si.supplierId = s.id
         WHERE 1=1 ${w} ORDER BY si.id DESC`
      )
      .all(...p);
    return NextResponse.json({ rows });
  }

  if (type === 'stock_out') {
    const { w, p } = dateFilter('so.createdAt');
    const rows = db
      .prepare(
        `SELECT p.name as productName, so.quantity, so.reasonType, so.notes, so.createdAt
         FROM stock_outs so JOIN products p ON so.productId = p.id
         WHERE 1=1 ${w} ORDER BY so.id DESC`
      )
      .all(...p);
    return NextResponse.json({ rows });
  }

  // default: sales
  const { w, p } = dateFilter('s.createdAt');
  const rows = db
    .prepare(
      `SELECT s.invoiceNo, u.name as cashierName, s.subtotal, s.discount, s.tax, s.total, s.paymentMethod, s.status, s.createdAt
       FROM sales s JOIN users u ON s.cashierId = u.id
       WHERE 1=1 ${w} ORDER BY s.id DESC`
    )
    .all(...p);
  return NextResponse.json({ rows });
}
