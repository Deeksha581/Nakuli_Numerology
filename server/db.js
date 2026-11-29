import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

let dbInstance = null;

export function getDb() {
  if (dbInstance) return dbInstance;

  const dbPath = process.env.DB_PATH || path.resolve(process.cwd(), 'data', 'numerology.db');
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      otp_verified INTEGER NOT NULL DEFAULT 0,
      service_category TEXT NOT NULL,
      client_type TEXT NOT NULL DEFAULT 'B2C',
      dob TEXT,
      query_message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'NEW',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      dob TEXT,
      service_id TEXT NOT NULL,
      service_title TEXT NOT NULL,
      client_type TEXT NOT NULL DEFAULT 'B2C',
      slot_date TEXT NOT NULL,
      slot_time TEXT NOT NULL,
      amount INTEGER NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'INR',
      payment_gateway TEXT NOT NULL,
      payment_status TEXT NOT NULL DEFAULT 'PENDING',
      payment_order_id TEXT,
      payment_txn_id TEXT,
      notes TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS otp_codes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      phone TEXT NOT NULL,
      code TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      verified INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notification_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      channel TEXT NOT NULL,
      recipient TEXT NOT NULL,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      related_type TEXT NOT NULL,
      related_id INTEGER,
      status TEXT NOT NULL DEFAULT 'DISPATCHED',
      delivery_mode TEXT NOT NULL DEFAULT 'DEV_SIMULATED',
      error_message TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS chat_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      challenge TEXT,
      solution TEXT,
      service_area TEXT,
      selected_slot TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS system_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      service_title TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      comment TEXT NOT NULL,
      location TEXT,
      status TEXT NOT NULL DEFAULT 'APPROVED',
      created_at TEXT NOT NULL
    );
  `);

  // Ensure default reviews exist if empty
  const reviewCount = db.prepare('SELECT COUNT(*) AS count FROM reviews').get();
  if (!reviewCount || reviewCount.count === 0) {
    const insertReview = db.prepare(`
      INSERT INTO reviews (author_name, service_title, rating, comment, location, status, created_at)
      VALUES (?, ?, ?, ?, ?, 'APPROVED', ?)
    `);
    const now = new Date().toISOString();
    insertReview.run('Aarav & Meera Sharma', 'Marriage Horoscope & Kundli Matching', 5, 'Clear, calm, and deeply practical guidance. Gave our families complete peace of mind before finalizing the date.', 'Koramangala, Bengaluru', now);
    insertReview.run('Horizon FinTech Pvt Ltd', 'Corporate Consultation & Brand Naming', 5, 'Aligned our brand name phonetics and co-founder DOB harmony before our institutional round. Exceptional analytical clarity.', 'Indiranagar, Bengaluru', now);
    insertReview.run('Divya R. Nair', 'Career & Job Guidance', 5, 'Transitioned from corporate audit to product management during my personal year 5 window. Accurate and non-superstitious!', 'Whitefield, Bengaluru', now);
    insertReview.run('Suresh K. Patel', 'Housewarming / Griha Pravesh', 5, 'Muhurat calculation and house number vibrational review were thoroughly explained with complete family chart alignment.', 'HSR Layout, Bengaluru', now);
  }

  // Ensure default system settings exist
  const existingSettings = db.prepare('SELECT COUNT(*) as count FROM system_settings').get();
  if (!existingSettings || existingSettings.count === 0) {
    const insertSetting = db.prepare('INSERT OR IGNORE INTO system_settings (key, value, updated_at) VALUES (?, ?, ?)');
    const now = new Date().toISOString();
    insertSetting.run('ADMIN_ALERT_EMAIL', process.env.ADMIN_ALERT_EMAIL || 'contact@numerologybangalore.in', now);
    insertSetting.run('ADMIN_ALERT_PHONE', process.env.ADMIN_ALERT_PHONE || '+919845027108', now);
    insertSetting.run('SMTP_HOST', process.env.SMTP_HOST || 'smtp.gmail.com', now);
    insertSetting.run('SMTP_PORT', process.env.SMTP_PORT || '587', now);
    insertSetting.run('SMTP_USER', process.env.SMTP_USER || '', now);
    insertSetting.run('SMTP_PASS', process.env.SMTP_PASS || '', now);
    insertSetting.run('SMTP_SECURE', process.env.SMTP_SECURE || 'false', now);
    insertSetting.run('SMTP_FROM', process.env.SMTP_FROM || 'Naganiaka Numerology <notifications@numerologybangalore.in>', now);
    insertSetting.run('SMS_PROVIDER', process.env.SMS_PROVIDER || 'twilio', now);
    insertSetting.run('TWILIO_ACCOUNT_SID', process.env.TWILIO_ACCOUNT_SID || '', now);
    insertSetting.run('TWILIO_AUTH_TOKEN', process.env.TWILIO_AUTH_TOKEN || '', now);
    insertSetting.run('TWILIO_PHONE_NUMBER', process.env.TWILIO_PHONE_NUMBER || '', now);
    insertSetting.run('RAZORPAY_KEY_ID', process.env.RAZORPAY_KEY_ID || 'rzp_test_NaganiakaDemo', now);
    insertSetting.run('RAZORPAY_KEY_SECRET', process.env.RAZORPAY_KEY_SECRET || '', now);
    insertSetting.run('PAYPAL_CLIENT_ID', process.env.PAYPAL_CLIENT_ID || 'sb', now);
    insertSetting.run('WHATSAPP_NUMBER', process.env.WHATSAPP_NUMBER || '919845027108', now);
    insertSetting.run('INSTAGRAM_URL', 'https://www.instagram.com/naganiaka_nakuli_numerology/', now);
    insertSetting.run('LINKEDIN_URL', 'https://www.linkedin.com/company/naganiaka-nakuli-numerology/', now);
    insertSetting.run('YOUTUBE_URL', 'https://www.youtube.com/@NaganiakaNakuliNumerology', now);
  }

  dbInstance = db;
  return db;
}

export function resetDbForTests() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
