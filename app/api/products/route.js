import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function GET(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').trim();
  const categoryId = searchParams.get('categoryId') || '';
  const barcode = (searchParams.get('barcode') || '').trim();

  const db = getDb();

  if (barcode) {
    const product = db
      .prepare(
        `SELECT p.*, c.name as categoryName
         FROM products p
         JOIN categories c ON p.categoryId = c.id
         WHERE p.isActive = 1 AND (p.barcode = ? OR p.sku = ?)`
      )
      .get(barcode, barcode);
    return NextResponse.json({ product: product || null });
  }

  let sql = `
    SELECT p.*, c.name as categoryName
    FROM products p
    JOIN categories c ON p.categoryId = c.id
    WHERE p.isActive = 1
  `;
  const params = [];

  if (q) {
    sql += ' AND (p.name LIKE ? OR p.sku LIKE ? OR p.barcode LIKE ?)';
    const like = `%${q}%`;
    params.push(like, like, like);
  }
  if (categoryId) {
    sql += ' AND p.categoryId = ?';
    params.push(Number(categoryId));
  }

  sql += ' ORDER BY p.name ASC';

  const products = db.prepare(sql).all(...params);
  const categories = db.prepare('SELECT id, name FROM categories ORDER BY name ASC').all();
  const settings = db.prepare('SELECT * FROM store_settings WHERE id = 1').get();

  return NextResponse.json({ products, categories, settings });
}
