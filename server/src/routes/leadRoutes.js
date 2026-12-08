import express from 'express';
import Lead from '../models/Lead.js';
import OtpVerification from '../models/OtpVerification.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { sendEmailNotification } from '../utils/email.js';

const router = express.Router();

// POST /api/leads - Public submission (Enquiry / Callback / Contact)
router.post('/', async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      source = 'Project Enquiry',
      propertyId,
      propertyTitle,
      locationInterest,
      preferredConfig,
      budget,
      message,
      otpCode
    } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: 'Name and phone number are required' });
    }

    let isPhoneVerified = false;
    if (otpCode) {
      const otpRecord = await OtpVerification.findOne({
        identifier: phone,
        code: otpCode,
        expiresAt: { $gt: new Date() }
      });
      if (!otpRecord) {
        return res.status(400).json({ message: 'Invalid or expired OTP code' });
      }
      isPhoneVerified = true;
      otpRecord.verified = true;
      await otpRecord.save();
    } else {
      const verifiedRec = await OtpVerification.findOne({
        identifier: phone,
        verified: true
      });
      if (verifiedRec) isPhoneVerified = true;
    }

    const lead = await Lead.create({
      name,
      phone,
      email,
      source,
      propertyId: propertyId || null,
      propertyTitle: propertyTitle || '',
      locationInterest: locationInterest || '',
      preferredConfig: preferredConfig || '',
      budget: budget || '',
      message: message || '',
      isPhoneVerified
    });

    // Notify Admin & Customer via email (non-blocking)
    sendEmailNotification({
      subject: `New ${source}: ${name} (${phone})`,
      html: `
        <h3>New Lead on Property</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone} ${isPhoneVerified ? '(OTP Verified)' : ''}</p>
        <p><strong>Email:</strong> ${email || 'N/A'}</p>
        <p><strong>Source:</strong> ${source}</p>
        <p><strong>Property:</strong> ${propertyTitle || 'General'}</p>
        <p><strong>Location:</strong> ${locationInterest || 'Any'}</p>
        <p><strong>Config / Budget:</strong> ${preferredConfig || '-'} / ${budget || '-'}</p>
        <p><strong>Message:</strong> ${message || '-'}</p>
      `
    });

    if (email) {
      sendEmailNotification({
        to: email,
        subject: 'Thank you for contacting Property',
        html: `
          <p>Dear ${name},</p>
          <p>Thank you for reaching out to <strong>Property</strong>.</p>
          <p>Our Zero-Brokerage Property Advisor will contact you shortly on <strong>${phone}</strong>${
            propertyTitle ? ` regarding <strong>${propertyTitle}</strong>` : ''
          }.</p>
          <p>Warm regards,<br/>Property Advisory Desk | +91 98240 74454</p>
        `
      });
    }

    res.status(201).json({
      lead,
      message: 'Thank you! Our property advisor will contact you shortly.'
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: GET /api/leads
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const { status, source, search } = req.query;
    const query = {};
    if (status && status !== 'All') query.status = status;
    if (source && source !== 'All') query.source = source;
    if (search) {
      const rx = new RegExp(search, 'i');
      query.$or = [{ name: rx }, { phone: rx }, { email: rx }, { propertyTitle: rx }];
    }
    const leads = await Lead.find(query).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: PATCH /api/leads/:id
router.patch('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { status, followUpDate, assignedTo } = req.body;
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    if (status) lead.status = status;
    if (followUpDate !== undefined) lead.followUpDate = followUpDate || null;
    if (assignedTo) lead.assignedTo = assignedTo;
    await lead.save();
    res.json(lead);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: POST /api/leads/:id/notes
router.post('/:id/notes', protect, adminOnly, async (req, res) => {
  try {
    const { note } = req.body;
    if (!note) return res.status(400).json({ message: 'Note text is required' });
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    lead.followUpNotes.unshift({
      note,
      addedBy: req.user?.name || 'Admin',
      createdAt: new Date()
    });
    await lead.save();
    res.json(lead);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: DELETE /api/leads/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: 'Lead removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
