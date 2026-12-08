import express from 'express';
import Property from '../models/Property.js';
import Blog from '../models/Blog.js';
import Location from '../models/Location.js';

const router = express.Router();

router.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    const [properties, blogs, locations] = await Promise.all([
      Property.find().select('slug updatedAt'),
      Blog.find({ published: true }).select('slug updatedAt'),
      Location.find().select('slug updatedAt')
    ]);

    const staticRoutes = [
      '/',
      '/properties',
      '/projects',
      '/compare',
      '/blog',
      '/about',
      '/services',
      '/contact',
      '/privacy-policy',
      '/terms-and-conditions'
    ];

    const urls = [
      ...staticRoutes.map((route) => ({ loc: `${baseUrl}${route}`, priority: route === '/' ? '1.0' : '0.8' })),
      ...locations.map((l) => ({
        loc: `${baseUrl}/locations/${l.slug}`,
        lastmod: l.updatedAt?.toISOString().split('T')[0],
        priority: '0.85'
      })),
      ...properties.map((p) => ({
        loc: `${baseUrl}/projects/${p.slug}`,
        lastmod: p.updatedAt?.toISOString().split('T')[0],
        priority: '0.9'
      })),
      ...blogs.map((b) => ({
        loc: `${baseUrl}/blog/${b.slug}`,
        lastmod: b.updatedAt?.toISOString().split('T')[0],
        priority: '0.75'
      }))
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    ${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

export default router;
