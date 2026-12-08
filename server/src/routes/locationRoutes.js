import express from 'express';
import Location from '../models/Location.js';
import Property from '../models/Property.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// GET /api/locations
router.get('/', async (req, res) => {
  try {
    const [locations, counts] = await Promise.all([
      Location.find().sort({ name: 1 }),
      Property.aggregate([{ $group: { _id: '$locationSlug', count: { $sum: 1 } } }])
    ]);
    const countMap = Object.fromEntries(counts.map((c) => [c._id, c.count]));
    const result = locations.map((loc) => ({
      ...loc.toObject(),
      propertyCount: countMap[loc.slug] || 0
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/locations/:slug
router.get('/:slug', async (req, res) => {
  try {
    const location = await Location.findOne({ slug: req.params.slug.toLowerCase() });
    if (!location) return res.status(404).json({ message: 'Location not found' });
    const properties = await Property.find({ locationSlug: location.slug }).sort({ featured: -1 });
    res.json({ location, properties });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: POST /api/locations
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const loc = await Location.create(req.body);
    res.status(201).json(loc);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: PUT /api/locations/:id
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const updated = await Location.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Location not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
