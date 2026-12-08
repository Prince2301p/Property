import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight } from 'lucide-react';
import api from '../lib/api';
import SeoHead from '../components/SeoHead';

export default function BlogListPage() {
  const [blogs, setBlogs] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const loadBlogs = (cat = category, q = search) => {
    setLoading(true);
    const params = new URLSearchParams();
    if (cat !== 'All') params.set('category', cat);
    if (q.trim()) params.set('search', q.trim());
    api
      .get(`/blogs?${params.toString()}`)
      .then((res) => setBlogs(res.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBlogs();
  }, [category]);

  return (
    <div className="container py-5">
      <SeoHead
        title="Real Estate Blog, Market Insights & Guides | Property"
        description="Read expert locality guides, GIFT City investment insights, and GujRERA checklists from Property."
      />

      <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
        <div>
          <span className="text-uppercase fw-bold text-brand-coral small">Knowledge &amp; Market Research</span>
          <h1 className="fw-bold text-brand-navy mt-1 mb-1">Gandhinagar Real Estate Blog</h1>
          <p className="text-muted small mb-0">Buying guides, GIFT City ROI reports, and RERA updates.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadBlogs();
          }}
          className="d-flex gap-2"
        >
          <div className="input-group input-group-sm">
            <span className="input-group-text bg-white"><Search size={14} /></span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="form-control"
            />
          </div>
          <button className="btn btn-brand-navy btn-sm rounded-3 px-3">Search</button>
        </form>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {['All', 'Location Guides', 'Investment', 'Legal & RERA', 'Market Insights'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`btn btn-sm rounded-pill px-3 fw-bold ${
              category === cat ? 'btn-brand-navy' : 'btn-light border text-secondary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="row g-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="col-12 col-md-4">
              <div className="rounded-4 bg-light" style={{ height: '320px' }} />
            </div>
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="card rounded-4 border border-dashed p-5 text-center text-muted">
          No articles matched your search.
        </div>
      ) : (
        <div className="row g-4">
          {blogs.map((post) => (
            <div key={post._id} className="col-12 col-md-6 col-lg-4">
              <article className="card property-card h-100 shadow-sm">
                <Link to={`/blog/${post.slug}`} className="d-block overflow-hidden" style={{ height: '210px' }}>
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="property-thumb w-100 h-100 object-fit-cover"
                  />
                </Link>
                <div className="card-body d-flex flex-column justify-content-between p-4">
                  <div>
                    <div className="d-flex justify-content-between align-items-center small">
                      <span className="fw-bold text-uppercase text-brand-teal" style={{ fontSize: '11px' }}>
                        {post.category}
                      </span>
                      <span className="text-muted d-inline-flex align-items-center gap-1" style={{ fontSize: '12px' }}>
                        <Clock size={13} /> {post.readTime}
                      </span>
                    </div>
                    <Link to={`/blog/${post.slug}`} className="text-decoration-none">
                      <h5 className="fw-bold text-brand-navy mt-2 mb-2">{post.title}</h5>
                    </Link>
                    <p className="small text-secondary line-clamp-3 mb-0">{post.excerpt}</p>
                  </div>

                  <div className="pt-3 mt-3 border-top d-flex justify-content-between align-items-center small">
                    <span className="text-muted fw-medium">{post.author}</span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-decoration-none fw-bold text-brand-navy d-inline-flex align-items-center gap-1"
                    >
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
