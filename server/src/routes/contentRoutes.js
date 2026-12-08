import express from 'express';
import Testimonial from '../models/Testimonial.js';
import Faq from '../models/Faq.js';
import Property from '../models/Property.js';
import Lead from '../models/Lead.js';
import Blog from '../models/Blog.js';
import User from '../models/User.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Testimonials
router.get('/testimonials', async (req, res) => {
  try {
    const items = await Testimonial.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/testimonials', protect, adminOnly, async (req, res) => {
  try {
    const item = await Testimonial.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/testimonials/:id', protect, adminOnly, async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ message: 'Testimonial deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// FAQs
router.get('/faqs', async (req, res) => {
  try {
    const items = await Faq.find().sort({ order: 1, createdAt: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/faqs', protect, adminOnly, async (req, res) => {
  try {
    const item = await Faq.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/faqs/:id', protect, adminOnly, async (req, res) => {
  try {
    await Faq.findByIdAndDelete(req.params.id);
    res.json({ message: 'FAQ deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Analytics Summary
router.get('/analytics', protect, adminOnly, async (req, res) => {
  try {
    const [
      totalProperties,
      featuredProperties,
      totalLeads,
      newLeads,
      closedLeads,
      totalBlogs,
      totalUsers,
      leadsByStatus,
      propertiesByLocation,
      propertiesByCategory,
      recentLeads
    ] = await Promise.all([
      Property.countDocuments(),
      Property.countDocuments({ featured: true }),
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'New' }),
      Lead.countDocuments({ status: 'Closed Won' }),
      Blog.countDocuments(),
      User.countDocuments(),
      Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Property.aggregate([{ $group: { _id: '$locationName', count: { $sum: 1 } } }]),
      Property.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
      Lead.find().sort({ createdAt: -1 }).limit(5)
    ]);

    res.json({
      kpis: {
        totalProperties,
        featuredProperties,
        totalLeads,
        newLeads,
        closedLeads,
        conversionRate: totalLeads ? Math.round((closedLeads / totalLeads) * 100) : 0,
        totalBlogs,
        totalUsers
      },
      leadsByStatus,
      propertiesByLocation,
      propertiesByCategory,
      recentLeads
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
