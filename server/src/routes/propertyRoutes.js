import express from 'express';
import Property from '../models/Property.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { slugify } from '../utils/slugify.js';

const router = express.Router();

// GET /api/properties - Filter, sort, search & paginate
router.get('/', async (req, res) => {
  try {
    const {
      category,
      propertyType,
      location,
      bhk,
      status,
      minBudget,
      maxBudget,
      featured,
      search,
      sort = 'featured',
      page = 1,
      limit = 9
    } = req.query;

    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }
    if (propertyType && propertyType !== 'All') {
      query.propertyType = new RegExp(propertyType, 'i');
    }
    if (location && location !== 'All') {
      const locs = location.split(',').map((l) => l.trim().toLowerCase());
      query.$or = [
        { locationSlug: { $in: locs } },
        { locationName: { $in: locs.map((l) => new RegExp(l, 'i')) } }
      ];
    }
    if (bhk && bhk !== 'All') {
      const bhkList = bhk.split(',').map((b) => b.trim());
      query.bhkOptions = { $in: bhkList.map((b) => new RegExp(b, 'i')) };
    }
    if (status && status !== 'All') {
      query.status = status;
    }
    if (featured === 'true') {
      query.featured = true;
    }

    // Budget in Lakhs (e.g. 50 = 50 Lakh, 150 = 1.5 Cr)
    if (minBudget || maxBudget) {
      const min = minBudget ? Number(minBudget) : 0;
      const max = maxBudget ? Number(maxBudget) : 99999;
      query.priceMax = { $gte: min };
      query.priceMin = { $lte: max };
    }

    if (search && search.trim()) {
      const rx = new RegExp(search.trim(), 'i');
      const searchOr = [
        { title: rx },
        { locationName: rx },
        { address: rx },
        { 'developer.name': rx },
        { propertyType: rx },
        { reraNumber: rx }
      ];
      if (query.$or) {
        query.$and = [{ $or: query.$or }, { $or: searchOr }];
        delete query.$or;
      } else {
        query.$or = searchOr;
      }
    }

    let sortObj = { featured: -1, createdAt: -1 };
    if (sort === 'newest') sortObj = { createdAt: -1 };
    if (sort === 'price_asc') sortObj = { priceMin: 1 };
    if (sort === 'price_desc') sortObj = { priceMin: -1 };
    if (sort === 'popular') sortObj = { views: -1 };

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 9));
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      Property.find(query).sort(sortObj).skip(skip).limit(limitNum),
      Property.countDocuments(query)
    ]);

    res.json({
      items,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/properties/compare?ids=id1,id2,id3
router.get('/compare', async (req, res) => {
  try {
    const idsParam = req.query.ids || '';
    const ids = idsParam
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3);

    if (ids.length === 0) {
      return res.json([]);
    }
    const items = await Property.find({ _id: { $in: ids } });
    // preserve order
    const ordered = ids.map((id) => items.find((i) => i._id.toString() === id)).filter(Boolean);
    res.json(ordered);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/properties/all-minimal (for dropdowns in Compare & Enquiry forms)
router.get('/all-minimal', async (req, res) => {
  try {
    const items = await Property.find()
      .select('title slug locationName priceDisplay category status bhkOptions gallery')
      .sort({ featured: -1, title: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/properties/:slugOrId
router.get('/:slugOrId', async (req, res) => {
  try {
    const { slugOrId } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(slugOrId);
    const property = isObjectId
      ? await Property.findById(slugOrId)
      : await Property.findOne({ slug: slugOrId.toLowerCase() });

    if (!property) {
      return res.status(404).json({ message: 'Project/Property not found' });
    }
    property.views = (property.views || 0) + 1;
    await property.save();

    const related = await Property.find({
      _id: { $ne: property._id },
      locationSlug: property.locationSlug
    })
      .limit(3)
      .select('title slug locationName priceDisplay bhkOptions status gallery category developer');

    res.json({ property, related });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: POST /api/properties/upload (Upload gallery / floor plan images)
router.post('/upload', protect, adminOnly, upload.array('files', 10), (req, res) => {
  const urls = (req.files || []).map((f) => `/uploads/${f.filename}`);
  res.json({ urls });
});

// Admin: POST /api/properties
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const data = { ...req.body };
    if (!data.slug) {
      data.slug = slugify(`${data.title}-${data.locationName || ''}`);
    }
    if (!data.locationSlug && data.locationName) {
      data.locationSlug = slugify(data.locationName);
    }
    const created = await Property.create(data);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: PUT /api/properties/:id
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.locationName && !data.locationSlug) {
      data.locationSlug = slugify(data.locationName);
    }
    const updated = await Property.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Property not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: DELETE /api/properties/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const deleted = await Property.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Property not found' });
    res.json({ message: 'Property deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
