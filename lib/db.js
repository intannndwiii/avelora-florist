import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import bcrypt from 'bcryptjs';

const isVercel = Boolean(process.env.VERCEL);
const sourceDbPath = path.join(process.cwd(), 'data', 'avelora.db');
const dataDir = isVercel ? '/tmp' : path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'avelora.db');
if (isVercel && !fs.existsSync(dbPath) && fs.existsSync(sourceDbPath)) {
  fs.copyFileSync(sourceDbPath, dbPath);
}

let _db = null;

export function getDb() {
  if (!_db) {
    _db = new DatabaseSync(dbPath);
    _db.exec('PRAGMA journal_mode = WAL;');
    _db.exec('PRAGMA foreign_keys = ON;');
    initSchema(_db);
    seedIfEmpty(_db);
  }
  return _db;
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      passwordHash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'KASIR',
      isActive INTEGER NOT NULL DEFAULT 1,
      phone TEXT,
      email TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sku TEXT UNIQUE NOT NULL,
      barcode TEXT UNIQUE,
      name TEXT NOT NULL,
      categoryId INTEGER NOT NULL,
      buyPrice INTEGER NOT NULL DEFAULT 0,
      sellPrice INTEGER NOT NULL,
      unit TEXT NOT NULL DEFAULT 'pcs',
      stock INTEGER NOT NULL DEFAULT 0,
      minStock INTEGER NOT NULL DEFAULT 5,
      imageUrl TEXT,
      isActive INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (categoryId) REFERENCES categories(id)
    );

    CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoiceNo TEXT UNIQUE NOT NULL,
      cashierId INTEGER NOT NULL,
      subtotal INTEGER NOT NULL,
      discount INTEGER NOT NULL DEFAULT 0,
      tax INTEGER NOT NULL DEFAULT 0,
      total INTEGER NOT NULL,
      paymentMethod TEXT NOT NULL,
      amountPaid INTEGER NOT NULL,
      changeAmount INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'COMPLETED',
      paymentProofUrl TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (cashierId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS sale_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      saleId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      productName TEXT NOT NULL,
      sku TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unitPrice INTEGER NOT NULL,
      subtotal INTEGER NOT NULL,
      FOREIGN KEY (saleId) REFERENCES sales(id) ON DELETE CASCADE,
      FOREIGN KEY (productId) REFERENCES products(id)
    );

    CREATE TABLE IF NOT EXISTS return_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      saleId INTEGER NOT NULL,
      cashierId INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'PENDING',
      reason TEXT NOT NULL,
      photoUrl TEXT,
      adminNote TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (saleId) REFERENCES sales(id),
      FOREIGN KEY (cashierId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS return_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      returnRequestId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      productName TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      condition TEXT NOT NULL DEFAULT 'BAIK',
      FOREIGN KEY (returnRequestId) REFERENCES return_requests(id) ON DELETE CASCADE,
      FOREIGN KEY (productId) REFERENCES products(id)
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      action TEXT NOT NULL,
      details TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (userId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS store_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      storeName TEXT NOT NULL DEFAULT 'AVELORA Florist & Gift Studio',
      storeAddress TEXT NOT NULL DEFAULT 'Jl. Melati Indah No. 28, Jakarta Selatan',
      storePhone TEXT NOT NULL DEFAULT '0812-3456-7890',
      logoUrl TEXT,
      receiptFooter TEXT NOT NULL DEFAULT 'Terima kasih telah berbelanja di AVELORA Florist & Gift Studio!',
      taxPercent INTEGER NOT NULL DEFAULT 0,
      maxCashierDiscountPercent INTEGER NOT NULL DEFAULT 15
    );

    CREATE TABLE IF NOT EXISTS suppliers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      address TEXT,
      phone TEXT,
      email TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS stock_movements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER NOT NULL,
      type TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      previousStock INTEGER NOT NULL,
      newStock INTEGER NOT NULL,
      reason TEXT,
      userId INTEGER NOT NULL,
      referenceNo TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (productId) REFERENCES products(id),
      FOREIGN KEY (userId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS stock_ins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      referenceNo TEXT,
      supplierId INTEGER,
      productId INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      buyPrice INTEGER NOT NULL DEFAULT 0,
      totalCost INTEGER NOT NULL DEFAULT 0,
      proofUrl TEXT,
      receivedAt TEXT NOT NULL DEFAULT (datetime('now')),
      userId INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'APPROVED',
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (supplierId) REFERENCES suppliers(id),
      FOREIGN KEY (productId) REFERENCES products(id),
      FOREIGN KEY (userId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS stock_outs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      reasonType TEXT NOT NULL,
      notes TEXT,
      proofUrl TEXT,
      outAt TEXT NOT NULL DEFAULT (datetime('now')),
      userId INTEGER NOT NULL,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (productId) REFERENCES products(id),
      FOREIGN KEY (userId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS stock_opnames (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER NOT NULL,
      systemStock INTEGER NOT NULL,
      actualStock INTEGER NOT NULL,
      difference INTEGER NOT NULL,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'PENDING',
      userId INTEGER NOT NULL,
      approvedBy INTEGER,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (productId) REFERENCES products(id),
      FOREIGN KEY (userId) REFERENCES users(id)
    );
  `);
}

function seedIfEmpty(db) {
  const userCount = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
  if (userCount > 0) return;

  const adminHash = bcrypt.hashSync('admin123', 10);
  const petugasHash = bcrypt.hashSync('petugas123', 10);
  const kasirHash = bcrypt.hashSync('kasir123', 10);

  const insertUser = db.prepare(
    'INSERT INTO users (username, name, passwordHash, role, phone, email) VALUES (?, ?, ?, ?, ?, ?)'
  );
  insertUser.run('admin', 'Avelora Admin', adminHash, 'ADMIN', '0812-0000-0001', 'admin@avelora.id');
  insertUser.run('petugas', 'Budi Santoso (Gudang)', petugasHash, 'PETUGAS', '0812-0000-0002', 'gudang@avelora.id');
  insertUser.run('kasir1', 'Siti Rahma (Kasir)', kasirHash, 'KASIR', '0812-0000-0003', 'kasir1@avelora.id');

  db.prepare(`
    INSERT OR IGNORE INTO store_settings (id, storeName, storeAddress, storePhone, receiptFooter, taxPercent, maxCashierDiscountPercent)
    VALUES (1, 'AVELORA Florist & Gift Studio', 'Jl. Melati Indah No. 28, Jakarta Selatan', '0812-3456-7890', 'Terima kasih telah berbelanja di AVELORA Florist & Gift Studio!', 0, 15)
  `).run();

  const insertCat = db.prepare('INSERT INTO categories (name, description) VALUES (?, ?)');
  const c1 = insertCat.run('Bouquet Bunga Segar', 'Rangkaian bunga segar pilihan').lastInsertRowid;
  const c2 = insertCat.run('Bunga Kering & Preserved', 'Buket bunga kering tahan lama').lastInsertRowid;
  const c3 = insertCat.run('Gift Box & Hampers', 'Paket hadiah eksklusif dan hampers').lastInsertRowid;
  const c4 = insertCat.run('Aksesoris & Kartu', 'Kartu ucapan, pita, dan vas').lastInsertRowid;

  const insertProd = db.prepare(`
    INSERT INTO products (sku, barcode, name, categoryId, buyPrice, sellPrice, unit, stock, minStock, isActive)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);

  insertProd.run('AVL-001', '899000100001', 'Rose & Baby Breath Bouquet', c1, 150000, 265000, 'buket', 18, 5);
  insertProd.run('AVL-002', '899000100002', 'Pastel Tulip Arrangement', c1, 210000, 350000, 'buket', 12, 4);
  insertProd.run('AVL-003', '899000100003', 'Sunflower Sunshine Wrap', c1, 110000, 195000, 'buket', 25, 5);
  insertProd.run('AVL-004', '899000100004', 'Preserved Lavender & Cotton', c2, 140000, 245000, 'buket', 15, 5);
  insertProd.run('AVL-005', '899000100005', 'Dried Pampas & Bunny Tail', c2, 95000, 175000, 'buket', 20, 5);
  insertProd.run('AVL-006', '899000100006', 'Avelora Luxury Bloom Box', c3, 280000, 450000, 'box', 10, 3);
  insertProd.run('AVL-007', '899000100007', 'Sweet Chocolate & Rose Hamper', c3, 190000, 320000, 'box', 14, 4);
  insertProd.run('AVL-008', '899000100008', 'Kartu Ucapan Kaligrafi Gold', c4, 5000, 15000, 'pcs', 80, 20);
  insertProd.run('AVL-009', '899000100009', 'Vas Keramik Minimalis Cream', c4, 45000, 85000, 'pcs', 22, 5);

  const insertSup = db.prepare('INSERT INTO suppliers (name, address, phone, email) VALUES (?, ?, ?, ?)');
  insertSup.run('Kebun Bunga Lembang', 'Jl. Raya Lembang No. 12, Bandung', '0812-2233-4455', 'order@kebunlembang.id');
  insertSup.run('Avelora Packaging & Craft', 'Jl. Kemang Timur No. 9, Jakarta', '0813-9988-7766', 'sales@avelorapack.id');
}

export function logActivity(userId, action, details = '') {
  const db = getDb();
  db.prepare('INSERT INTO activity_logs (userId, action, details) VALUES (?, ?, ?)').run(
    userId,
    action,
    details
  );
}
