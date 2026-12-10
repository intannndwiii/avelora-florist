import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getDb, logActivity } from '@/lib/db';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const settings = getDb().prepare('SELECT * FROM store_settings WHERE id = 1').get();
  return NextResponse.json({ settings });
}

export async function PUT(request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const b = await request.json();
  getDb()
    .prepare(
      `UPDATE store_settings
       SET storeName=?, storeAddress=?, storePhone=?, logoUrl=?, receiptFooter=?, taxPercent=?, maxCashierDiscountPercent=?
       WHERE id = 1`
    )
    .run(
      b.storeName,
      b.storeAddress,
      b.storePhone,
      b.logoUrl || null,
      b.receiptFooter,
      Number(b.taxPercent || 0),
      Number(b.maxCashierDiscountPercent || 15)
    );
  logActivity(user.id, 'UPDATE_SETTINGS', 'Memperbarui pengaturan sistem & toko');
  return NextResponse.json({ ok: true });
}
