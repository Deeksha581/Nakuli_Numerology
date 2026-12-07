import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import {
  BRAND_PROFILE,
  LIFE_PATHS,
  MEDIA_ITEMS,
  SERVICES,
  getAvailableSlots,
} from './data/catalog.js';
import { getDb } from './db.js';
import {
  dispatchAdminNotifications,
  getSystemSettings,
  sendRealEmail,
  sendRealSms,
  updateSystemSettings,
} from './lib/notifications.js';
import {
  analyzeBusinessOrHouse,
  analyzeMobileNumber,
  analyzeNumerologyProfile,
  analyzeVehicleNumber,
  calculateCompatibility,
  calculateRashiFromName,
} from './lib/numerology.js';

const ADMIN_KEY = process.env.ADMIN_KEY || 'nakuli-admin-2026';

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    const db = getDb();
    const row = db.prepare('SELECT 1 AS ok').get();
    res.json({
      status: 'ok',
      dbConnected: Boolean(row?.ok),
      brand: BRAND_PROFILE.name,
      domain: BRAND_PROFILE.primaryDomain,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/brand', (_req, res) => {
    res.json(BRAND_PROFILE);
  });

  app.get('/api/services', (req, res) => {
    const { category } = req.query;
    let items = SERVICES;
    if (category && category !== 'ALL') {
      items = SERVICES.filter((s) =>
        s.category.toUpperCase().includes(String(category).toUpperCase())
      );
    }
    res.json({ services: items });
  });

  app.get('/api/life-paths', (_req, res) => {
    res.json({ lifePaths: LIFE_PATHS });
  });

  app.get('/api/life-paths/:number', (req, res) => {
    const num = Number(req.params.number);
    const match = LIFE_PATHS.find((lp) => lp.number === num);
    if (!match) {
      return res.status(404).json({ error: 'Life Path number must be between 1 and 9.' });
    }
    return res.json({ lifePath: match });
  });

  app.get('/api/slots', (_req, res) => {
    res.json({ slots: getAvailableSlots() });
  });

  app.get('/api/media', (_req, res) => {
    res.json(MEDIA_ITEMS);
  });

  app.get('/api/reviews', (_req, res) => {
    const db = getDb();
    const rows = db.prepare('SELECT * FROM reviews WHERE status = ? ORDER BY id DESC').all('APPROVED');
    res.json({ reviews: rows });
  });

  app.post('/api/reviews', (req, res) => {
    const { authorName, serviceTitle, rating = 5, comment, location = 'Bengaluru' } = req.body || {};
    if (!authorName || !comment) {
      return res.status(400).json({ error: 'Author name and review comment are required.' });
    }
    const db = getDb();
    const now = new Date().toISOString();
    const stmt = db.prepare(`
      INSERT INTO reviews (author_name, service_title, rating, comment, location, status, created_at)
      VALUES (?, ?, ?, ?, ?, 'APPROVED', ?)
    `);
    const info = stmt.run(authorName.trim(), (serviceTitle || 'General Consultation').trim(), Math.min(5, Math.max(1, Number(rating))), comment.trim(), location.trim(), now);
    res.status(201).json({ id: Number(info.lastInsertRowid), success: true });
  });

  app.post('/api/numerology/calculate', (req, res) => {
    try {
      const { fullName, dob, focusArea, gender } = req.body || {};
      const result = analyzeNumerologyProfile({ fullName, dob, focusArea, gender });
      return res.json({ result });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/numerology/mobile', (req, res) => {
    try {
      const { mobileNumber, dob } = req.body || {};
      const result = analyzeMobileNumber({ mobileNumber, dob });
      return res.json({ result });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/numerology/vehicle', (req, res) => {
    try {
      const { vehicleNumber, dob } = req.body || {};
      const result = analyzeVehicleNumber({ vehicleNumber, dob });
      return res.json({ result });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/numerology/rashi', (req, res) => {
    try {
      const { name } = req.body || {};
      const result = calculateRashiFromName(name);
      return res.json({ result });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/numerology/compatibility', (req, res) => {
    try {
      const { person1Name, person1Dob, person2Name, person2Dob } = req.body || {};
      const result = calculateCompatibility({ person1Name, person1Dob, person2Name, person2Dob });
      return res.json({ result });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/numerology/business', (req, res) => {
    try {
      const { input, category, dob } = req.body || {};
      const result = analyzeBusinessOrHouse({ input, category, dob });
      return res.json({ result });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/otp/send', async (req, res) => {
    const { phone } = req.body || {};
    const cleaned = String(phone || '').replace(/[^\d+]/g, '');
    if (cleaned.length < 8) {
      return res.status(400).json({ error: 'Please enter a valid phone number.' });
    }

    const code = String(crypto.randomInt(100000, 999999));
    const expiresAt = Date.now() + 5 * 60 * 1000;
    const now = new Date().toISOString();

    const db = getDb();
    db.prepare(
      'INSERT INTO otp_codes (phone, code, expires_at, verified, created_at) VALUES (?, ?, ?, 0, ?)'
    ).run(cleaned, code, expiresAt, now);

    // Send real SMS if Twilio configured, otherwise log delivery mode
    const smsResult = await sendRealSms({
      to: cleaned,
      message: `Your Nagaika, Nakuli Numerology verification code is: ${code}. Valid for 5 minutes.`,
    });

    return res.json({
      message: 'Verification OTP generated.',
      phone: cleaned,
      expiresInSeconds: 300,
      deliveryMode: smsResult.mode,
      demoOtp: code,
    });
  });

  app.post('/api/otp/verify', (req, res) => {
    const { phone, code } = req.body || {};
    const cleaned = String(phone || '').replace(/[^\d+]/g, '');
    const otpInput = String(code || '').trim();

    if (!cleaned || otpInput.length !== 6) {
      return res.status(400).json({ error: 'Phone number and 6-digit OTP are required.' });
    }

    const db = getDb();
    const record = db
      .prepare('SELECT * FROM otp_codes WHERE phone = ? ORDER BY id DESC LIMIT 1')
      .get(cleaned);

    if (!record) {
      return res.status(404).json({ error: 'No OTP requested for this phone number.' });
    }
    if (Date.now() > record.expires_at) {
      return res.status(400).json({ error: 'OTP has expired. Please request a new code.' });
    }
    if (record.code !== otpInput) {
      return res.status(400).json({ error: 'Invalid OTP code. Please try again.' });
    }

    db.prepare('UPDATE otp_codes SET verified = 1 WHERE id = ?').run(record.id);
    return res.json({ verified: true, phone: cleaned });
  });

  app.post('/api/enquiries', async (req, res) => {
    const {
      fullName,
      email,
      phone,
      otpVerified = false,
      serviceCategory,
      clientType = 'B2C',
      dob = '',
      queryMessage,
    } = req.body || {};

    if (!fullName || String(fullName).trim().length < 2) {
      return res.status(400).json({ error: 'Full Name is required.' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return res.status(400).json({ error: 'A valid Email Address is required.' });
    }
    if (!phone || String(phone).replace(/\D/g, '').length < 8) {
      return res.status(400).json({ error: 'A valid Phone Number is required.' });
    }
    if (!serviceCategory) {
      return res.status(400).json({ error: 'Please select a Service Category.' });
    }
    if (!queryMessage || String(queryMessage).trim().length < 5) {
      return res.status(400).json({ error: 'Please include your query message (min 5 chars).' });
    }

    const db = getDb();
    const now = new Date().toISOString();
    const info = db
      .prepare(
        `INSERT INTO enquiries
         (full_name, email, phone, otp_verified, service_category, client_type, dob, query_message, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'NEW', ?)`
      )
      .run(
        String(fullName).trim(),
        String(email).trim(),
        String(phone).trim(),
        otpVerified ? 1 : 0,
        String(serviceCategory).trim(),
        String(clientType).trim(),
        String(dob || '').trim(),
        String(queryMessage).trim(),
        now
      );

    const enquiryId = Number(info.lastInsertRowid);
    const notifications = await dispatchAdminNotifications({
      relatedType: 'ENQUIRY',
      relatedId: enquiryId,
      subject: `New ${clientType} Enquiry: ${serviceCategory}`,
      summary: `${fullName} (${phone}, ${email}) enquired about ${serviceCategory}. Query: "${queryMessage}"`,
      clientEmail: email,
      clientPhone: phone,
      clientName: fullName,
    });

    return res.status(201).json({
      enquiry: {
        id: enquiryId,
        fullName,
        email,
        phone,
        otpVerified: Boolean(otpVerified),
        serviceCategory,
        clientType,
        status: 'NEW',
        createdAt: now,
      },
      notifications,
    });
  });

  app.post('/api/payments/create-order', async (req, res) => {
    const {
      fullName,
      email,
      phone,
      dob = '',
      serviceId,
      clientType = 'B2C',
      slotDate,
      slotTime,
      gateway = 'razorpay',
      notes = '',
    } = req.body || {};

    if (!fullName || !email || !phone || !serviceId || !slotDate || !slotTime) {
      return res.status(400).json({
        error: 'Name, email, phone, service, date, and time slot are required.',
      });
    }

    const service = SERVICES.find((s) => s.id === serviceId);
    if (!service) {
      return res.status(404).json({ error: 'Selected consultation service was not found.' });
    }

    const normalizedGateway = String(gateway).toLowerCase();
    if (!['razorpay', 'cashfree', 'paypal', 'hardship_waiver'].includes(normalizedGateway)) {
      return res.status(400).json({
        error:
          'Unsupported payment gateway. Use Razorpay or Cashfree (India), PayPal (International), or Hardship Waiver.',
      });
    }

    const isFree = service.priceInr === 0 || normalizedGateway === 'hardship_waiver';
    const currency = isFree ? 'INR' : normalizedGateway === 'paypal' ? 'USD' : 'INR';
    const amount = isFree ? 0 : currency === 'USD' ? service.priceUsd : service.priceInr;
    const referenceCode = `NNN-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const orderId = isFree
      ? `WAIVER-${crypto.randomBytes(4).toString('hex').toUpperCase()}`
      : `${normalizedGateway.toUpperCase()}-ORD-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const paymentStatus = isFree ? 'WAIVED_CONFIRMED' : 'ORDER_CREATED';
    const now = new Date().toISOString();

    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO bookings
         (reference_code, full_name, email, phone, dob, service_id, service_title, client_type,
          slot_date, slot_time, amount, currency, payment_gateway, payment_status, payment_order_id, payment_txn_id, notes, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        referenceCode,
        String(fullName).trim(),
        String(email).trim(),
        String(phone).trim(),
        String(dob || '').trim(),
        service.id,
        service.title,
        String(clientType),
        String(slotDate),
        String(slotTime),
        amount,
        currency,
        isFree ? 'hardship_waiver' : normalizedGateway,
        paymentStatus,
        orderId,
        isFree ? `FREE-${referenceCode}` : null,
        String(notes || '').trim(),
        now
      );

    const bookingId = Number(result.lastInsertRowid);

    let notifications = null;
    if (isFree) {
      notifications = await dispatchAdminNotifications({
        relatedType: 'BOOKING',
        relatedId: bookingId,
        subject: `Compassion Consultation Confirmed: ${referenceCode}`,
        summary: `${fullName} reserved a Free Compassion Session for "${service.title}" on ${slotDate} at ${slotTime}.`,
        clientEmail: email,
        clientPhone: phone,
        clientName: fullName,
      });
    }

    return res.status(201).json({
      booking: {
        id: bookingId,
        referenceCode,
        serviceTitle: service.title,
        slotDate,
        slotTime,
        amount,
        currency,
        gateway: isFree ? 'hardship_waiver' : normalizedGateway,
        orderId,
        paymentStatus,
        razorpayKeyId: normalizedGateway === 'razorpay' ? (getSystemSettings().RAZORPAY_KEY_ID || 'rzp_test_NagaikaDemo') : undefined,
      },
      notifications,
    });
  });

  app.post('/api/payments/verify', async (req, res) => {
    const { orderId, simulatedMethod = 'UPI / Card' } = req.body || {};
    if (!orderId) {
      return res.status(400).json({ error: 'Order ID is required.' });
    }

    const db = getDb();
    const booking = db
      .prepare('SELECT * FROM bookings WHERE payment_order_id = ?')
      .get(String(orderId));

    if (!booking) {
      return res.status(404).json({ error: 'Booking order not found.' });
    }

    const txnId = `TXN-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;
    db.prepare('UPDATE bookings SET payment_status = ?, payment_txn_id = ? WHERE id = ?').run(
      'PAID',
      txnId,
      booking.id
    );

    const notifications = await dispatchAdminNotifications({
      relatedType: 'BOOKING',
      relatedId: booking.id,
      subject: `Booking Confirmed (${booking.currency} ${booking.amount}): ${booking.reference_code}`,
      summary: `${booking.full_name} confirmed consultation for "${booking.service_title}" on ${booking.slot_date} at ${booking.slot_time}. Payment: ${booking.currency} ${booking.amount} via ${booking.payment_gateway} (${simulatedMethod}). Txn: ${txnId}`,
      clientEmail: booking.email,
      clientPhone: booking.phone,
      clientName: booking.full_name,
    });

    return res.json({
      verified: true,
      receipt: {
        referenceCode: booking.reference_code,
        orderId: booking.payment_order_id,
        transactionId: txnId,
        gateway: booking.payment_gateway,
        method: simulatedMethod,
        amount: booking.amount,
        currency: booking.currency,
        serviceTitle: booking.service_title,
        slotDate: booking.slot_date,
        slotTime: booking.slot_time,
        customerName: booking.full_name,
        customerEmail: booking.email,
        paidAt: new Date().toISOString(),
      },
      notifications,
    });
  });

  app.post('/api/chat/session', (req, res) => {
    const { challenge = '', solution = '', serviceArea = '', selectedSlot = '' } = req.body || {};
    const db = getDb();
    const now = new Date().toISOString();
    const info = db
      .prepare(
        'INSERT INTO chat_sessions (challenge, solution, service_area, selected_slot, created_at) VALUES (?, ?, ?, ?, ?)'
      )
      .run(challenge, solution, serviceArea, selectedSlot, now);

    return res.status(201).json({
      id: Number(info.lastInsertRowid),
      challenge,
      solution,
      serviceArea,
      selectedSlot,
      createdAt: now,
    });
  });

  app.get('/api/admin/dashboard', (req, res) => {
    const providedKey = req.headers['x-admin-key'] || req.query.key;
    if (providedKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Invalid admin access key.' });
    }

    const db = getDb();
    const enquiries = db.prepare('SELECT * FROM enquiries ORDER BY id DESC LIMIT 50').all();
    const bookings = db.prepare('SELECT * FROM bookings ORDER BY id DESC LIMIT 50').all();
    const notifications = db
      .prepare('SELECT * FROM notification_logs ORDER BY id DESC LIMIT 50')
      .all();
    const chatSessions = db
      .prepare('SELECT * FROM chat_sessions ORDER BY id DESC LIMIT 30')
      .all();
    const settings = getSystemSettings();

    // Mask sensitive pass in response
    const maskedSettings = { ...settings };
    if (maskedSettings.SMTP_PASS) {
      maskedSettings.SMTP_PASS = 'â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢';
    }
    if (maskedSettings.TWILIO_AUTH_TOKEN) {
      maskedSettings.TWILIO_AUTH_TOKEN = 'â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢';
    }
    if (maskedSettings.RAZORPAY_KEY_SECRET) {
      maskedSettings.RAZORPAY_KEY_SECRET = 'â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢';
    }

    return res.json({
      stats: {
        totalEnquiries: enquiries.length,
        totalBookings: bookings.length,
        paidBookings: bookings.filter((b) => b.payment_status === 'PAID').length,
        notificationsSent: notifications.length,
        chatInteractions: chatSessions.length,
      },
      enquiries,
      bookings,
      notifications,
      chatSessions,
      settings: maskedSettings,
    });
  });

  app.post('/api/admin/settings', (req, res) => {
    const providedKey = req.headers['x-admin-key'];
    if (providedKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Invalid admin access key.' });
    }
    const incoming = req.body || {};
    // Don't overwrite password with masked value
    const toUpdate = { ...incoming };
    if (toUpdate.SMTP_PASS === 'â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢') {
      delete toUpdate.SMTP_PASS;
    }
    if (toUpdate.TWILIO_AUTH_TOKEN === 'â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢') {
      delete toUpdate.TWILIO_AUTH_TOKEN;
    }
    if (toUpdate.RAZORPAY_KEY_SECRET === 'â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢') {
      delete toUpdate.RAZORPAY_KEY_SECRET;
    }

    updateSystemSettings(toUpdate);
    res.json({ success: true, message: 'Settings saved successfully.' });
  });

  app.post('/api/admin/test-email', async (req, res) => {
    const providedKey = req.headers['x-admin-key'];
    if (providedKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Invalid admin access key.' });
    }
    const { toEmail } = req.body || {};
    if (!toEmail) {
      return res.status(400).json({ error: 'Recipient email is required.' });
    }

    const result = await sendRealEmail({
      to: toEmail,
      subject: 'Test Email from Nagaika, Nakuli Numerology',
      text: `This is a live test email from your Nagaika Numerology platform (numerologybangalore.in). Your SMTP email gateway is working!`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background: #0F172A; color: #FAF8F5; border-radius: 12px; border: 1px solid #C59B27;">
          <h2 style="color: #E6C76B; margin: 0 0 10px;">Nagaika, Nakuli Numerology</h2>
          <p style="color: #10B981; font-weight: bold;">âœ” Live SMTP Gateway Verification Succeeded!</p>
          <p style="color: #CBD5E1;">This email confirms that your Gmail / SMTP configuration on <strong>numerologybangalore.in</strong> is active and delivering live messages to your inbox.</p>
        </div>
      `,
    });

    res.json(result);
  });

  app.patch('/api/admin/enquiries/:id', (req, res) => {
    const providedKey = req.headers['x-admin-key'];
    if (providedKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Invalid admin access key.' });
    }
    const { status } = req.body || {};
    if (!['NEW', 'IN_REVIEW', 'SCHEDULED', 'CLOSED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value.' });
    }
    const db = getDb();
    const info = db
      .prepare('UPDATE enquiries SET status = ? WHERE id = ?')
      .run(status, Number(req.params.id));

    if (info.changes === 0) {
      return res.status(404).json({ error: 'Enquiry not found.' });
    }
    return res.json({ updated: true, id: Number(req.params.id), status });
  });

  const distDir = path.resolve(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return app;
}
