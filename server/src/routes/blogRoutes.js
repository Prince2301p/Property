import express from 'express';
import Blog from '../models/Blog.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { slugify } from '../utils/slugify.js';

const router = express.Router();

// GET /api/blogs
router.get('/', async (req, res) => {
  try {
    const { category, search, all } = req.query;
    const query = all === 'true' ? {} : { published: true };
    if (category && category !== 'All') query.category = category;
    if (search) {
      const rx = new RegExp(search, 'i');
      query.$or = [{ title: rx }, { excerpt: rx }, { tags: rx }];
    }
    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/blogs/:slug
router.get('/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug.toLowerCase() });
    if (!blog) return res.status(404).json({ message: 'Article not found' });
    blog.views = (blog.views || 0) + 1;
    await blog.save();
    const recent = await Blog.find({ _id: { $ne: blog._id }, published: true })
      .sort({ createdAt: -1 })
      .limit(3)
      .select('title slug coverImage category createdAt readTime');
    res.json({ blog, recent });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: POST /api/blogs
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const data = { ...req.body };
    if (!data.slug) data.slug = slugify(data.title);
    const blog = await Blog.create(data);
    res.status(201).json(blog);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: PUT /api/blogs/:id
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Blog not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: DELETE /api/blogs/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
