import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import OtpVerification from '../models/OtpVerification.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { sendEmailNotification } from '../utils/email.js';

const router = express.Router();

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'gp_vinayak_super_secret_key_2026', {
    expiresIn: '14d'
  });

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(400).json({ message: 'An account with this email already exists' });
    }
    const user = await User.create({ name, email, phone, password, role: 'user' });
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isVerified: user.isVerified,
      token: generateToken(user._id)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() });
    if (!user || !(await user.matchPassword(password || ''))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    if (!user.active) {
      return res.status(403).json({ message: 'Account is deactivated. Contact administrator.' });
    }
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isVerified: user.isVerified,
      token: generateToken(user._id)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json(req.user);
});

// POST /api/auth/otp/send
router.post('/otp/send', async (req, res) => {
  try {
    const { identifier } = req.body; // phone or email
    if (!identifier) {
      return res.status(400).json({ message: 'Phone number or email is required' });
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await OtpVerification.deleteMany({ identifier });
    await OtpVerification.create({ identifier, code, expiresAt });

    if (identifier.includes('@')) {
      await sendEmailNotification({
        to: identifier,
        subject: 'Your Property Verification OTP',
        html: `<p>Your 6-digit verification code is <strong>${code}</strong>. Valid for 10 minutes.</p>`
      });
    } else {
      console.log(`[OTP SMS Preview] Phone: ${identifier} | OTP: ${code}`);
    }

    // In local/demo environments without SMS gateway, return previewOtp so testers can verify OTP smoothly
    const isProdSmtp = Boolean(process.env.SMTP_HOST && identifier.includes('@'));
    res.json({
      message: `OTP sent to ${identifier}`,
      previewOtp: isProdSmtp ? undefined : code
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/otp/verify
router.post('/otp/verify', async (req, res) => {
  try {
    const { identifier, code } = req.body;
    const record = await OtpVerification.findOne({
      identifier,
      code,
      expiresAt: { $gt: new Date() }
    });
    if (!record) {
      return res.status(400).json({ message: 'Invalid or expired OTP code' });
    }
    record.verified = true;
    await record.save();
    res.json({ verified: true, message: 'Verified successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: GET /api/auth/users
router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: PATCH /api/auth/users/:id
router.patch('/users/:id', protect, adminOnly, async (req, res) => {
  try {
    const { role, active, isVerified } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (role) user.role = role;
    if (typeof active === 'boolean') user.active = active;
    if (typeof isVerified === 'boolean') user.isVerified = isVerified;
    await user.save();
    const safe = user.toObject();
    delete safe.password;
    res.json(safe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
