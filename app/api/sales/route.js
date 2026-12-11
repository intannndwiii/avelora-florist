import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').trim();
  const dateFrom = searchParams.get('dateFrom') || '';
  const dateTo = searchParams.get('dateTo') || '';
  const page = Math.max(1, Number(searchParams.get('page') || 1));
  const limit = Math.min(50, Math.max(5, Number(searchParams.get('limit') || 15)));
  const offset = (page - 1) * limit;

  const db = getDb();
  let where = 'WHERE 1=1';
  const params = [];

  if (user.role === 'KASIR') {
    where += ' AND s.cashierId = ?';
    params.push(user.id);
  }
  if (q) {
    where += ' AND s.invoiceNo LIKE ?';
    params.push(`%${q}%`);
  }
  if (dateFrom) {
    where += ' AND date(s.createdAt) >= date(?)';
    params.push(dateFrom);
  }
  if (dateTo) {
    where += ' AND date(s.createdAt) <= date(?)';
    params.push(dateTo);
  }

  const totalRow = db.prepare(`SELECT COUNT(*) as total FROM sales s ${where}`).get(...params);
  const sales = db
    .prepare(
      `SELECT s.*, u.name as cashierName
       FROM sales s
       JOIN users u ON s.cashierId = u.id
       ${where}
       ORDER BY s.id DESC
       LIMIT ? OFFSET ?`
    )
    .all(...params, limit, offset);

  return NextResponse.json({
    sales,
    pagination: {
      page,
      limit,
      total: totalRow.total,
      totalPages: Math.ceil(totalRow.total / limit) || 1,
    },
  });
}

export async function POST(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { items, discountPercent = 0, paymentMethod, amountPaid, paymentProofUrl } = body;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Keranjang belanja masih kosong' }, { status: 400 });
    }
    if (!['TUNAI', 'TRANSFER', 'QRIS'].includes(paymentMethod)) {
      return NextResponse.json({ error: 'Metode pembayaran tidak valid' }, { status: 400 });
    }

    const db = getDb();
    const settings = db.prepare('SELECT * FROM store_settings WHERE id = 1').get();
    const maxDisc = settings?.maxCashierDiscountPercent ?? 15;
    const safeDiscountPct = Math.max(0, Math.min(maxDisc, Number(discountPercent) || 0));

    db.exec('BEGIN IMMEDIATE');
    try {
      let subtotal = 0;
      const verifiedItems = [];

      const getProd = db.prepare('SELECT * FROM products WHERE id = ? AND isActive = 1');
      const deductStock = db.prepare(
        "UPDATE products SET stock = stock - ?, updatedAt = datetime('now') WHERE id = ? AND stock >= ?"
      );

      for (const item of items) {
        const qty = Number(item.quantity);
        if (!qty || qty <= 0) {
          throw new Error('Jumlah barang harus lebih dari 0');
        }
        const prod = getProd.get(item.productId);
        if (!prod) {
          throw new Error(`Produk ID ${item.productId} tidak ditemukan atau nonaktif`);
        }
        if (prod.stock < qty) {
          throw new Error(`Stok ${prod.name} tidak mencukupi (tersedia: ${prod.stock})`);
        }
        const res = deductStock.run(qty, prod.id, qty);
        if (res.changes === 0) {
          throw new Error(`Gagal mengurangi stok ${prod.name}`);
        }
        const itemSubtotal = prod.sellPrice * qty;
        subtotal += itemSubtotal;
        verifiedItems.push({
          productId: prod.id,
          productName: prod.name,
          sku: prod.sku,
          quantity: qty,
          unitPrice: prod.sellPrice,
          subtotal: itemSubtotal,
        });
      }

      const discount = Math.round((subtotal * safeDiscountPct) / 100);
      const afterDiscount = Math.max(0, subtotal - discount);
      const taxPercent = settings?.taxPercent ?? 0;
      const tax = Math.round((afterDiscount * taxPercent) / 100);
      const total = afterDiscount + tax;

      const paid = Number(amountPaid);
      if (Number.isNaN(paid) || paid < total) {
        throw new Error('Nominal pembayaran kurang dari total belanja');
      }
      const changeAmount = paid - total;

      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
      const rand = Math.floor(1000 + Math.random() * 9000);
      const invoiceNo = `INV-${dateStr}-${rand}`;

      const saleRes = db
        .prepare(
          `INSERT INTO sales (invoiceNo, cashierId, subtotal, discount, tax, total, paymentMethod, amountPaid, changeAmount, status, paymentProofUrl)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'COMPLETED', ?)`
        )
        .run(
          invoiceNo,
          user.id,
          subtotal,
          discount,
          tax,
          total,
          paymentMethod,
          paid,
          changeAmount,
          paymentProofUrl || null
        );

      const saleId = saleRes.lastInsertRowid;
      const insertItem = db.prepare(
        'INSERT INTO sale_items (saleId, productId, productName, sku, quantity, unitPrice, subtotal) VALUES (?, ?, ?, ?, ?, ?, ?)'
      );
      for (const vi of verifiedItems) {
        insertItem.run(saleId, vi.productId, vi.productName, vi.sku, vi.quantity, vi.unitPrice, vi.subtotal);
      }

      db.exec('COMMIT');

      logActivity(user.id, 'CREATE_SALE', `Transaksi ${invoiceNo} sebesar Rp ${total.toLocaleString('id-ID')}`);

      const sale = db.prepare('SELECT * FROM sales WHERE id = ?').get(saleId);
      return NextResponse.json({
        sale,
        items: verifiedItems,
        store: settings,
        cashierName: user.name,
      });
    } catch (innerErr) {
      db.exec('ROLLBACK');
      return NextResponse.json({ error: innerErr.message || 'Gagal memproses transaksi' }, { status: 400 });
    }
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}
