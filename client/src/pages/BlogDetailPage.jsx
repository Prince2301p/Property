import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Share2, User } from 'lucide-react';
import api from '../lib/api';
import SeoHead from '../components/SeoHead';

export default function BlogDetailPage({ onEnquire }) {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    api
      .get(`/blogs/${slug}`)
      .then((res) => {
        setBlog(res.data.blog);
        setRecent(res.data.recent || []);
      })
      .catch(() => setBlog(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container py-5">
        <div className="rounded-4 bg-light" style={{ height: '380px' }} />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold text-brand-navy">Article Not Found</h2>
        <Link to="/blog" className="btn btn-brand-navy mt-3 rounded-3">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <SeoHead title={blog.metaTitle || blog.title} description={blog.metaDescription || blog.excerpt} />

      <Link to="/blog" className="text-decoration-none small fw-bold text-brand-navy d-inline-flex align-items-center gap-1 mb-4">
        <ArrowLeft size={15} /> Back to All Articles
      </Link>

      <div className="row g-4">
        <article className="col-12 col-lg-8">
          <div className="card rounded-4 border shadow-sm overflow-hidden">
            {blog.coverImage && (
              <img src={blog.coverImage} alt={blog.title} className="w-100 object-fit-cover" style={{ height: '360px' }} />
            )}
            <div className="p-4 p-sm-5">
              <div className="d-flex flex-wrap align-items-center gap-3 small text-muted mb-3">
                <span className="badge rounded-pill bg-info bg-opacity-10 text-brand-teal px-3 py-1 fw-bold">
                  {blog.category}
                </span>
                <span className="d-inline-flex align-items-center gap-1"><User size={14} /> {blog.author}</span>
                <span className="d-inline-flex align-items-center gap-1"><Clock size={14} /> {blog.readTime}</span>
                <span className="d-inline-flex align-items-center gap-1">
                  <Calendar size={14} /> {new Date(blog.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h1 className="fw-bold text-brand-navy mb-4">{blog.title}</h1>

              <div className="text-secondary lh-lg" style={{ whiteSpace: 'pre-line' }}>
                {blog.content}
              </div>

              <div className="mt-4 pt-4 border-top d-flex flex-wrap justify-content-between align-items-center gap-3">
                <div className="d-flex flex-wrap gap-2">
                  {blog.tags?.map((tag) => (
                    <span key={tag} className="badge bg-light text-dark border fw-semibold">#{tag}</span>
                  ))}
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Article link copied!');
                  }}
                  className="btn btn-outline-secondary btn-sm rounded-3 d-inline-flex align-items-center gap-1 fw-bold"
                >
                  <Share2 size={14} /> Share Article
                </button>
              </div>
            </div>
          </div>
        </article>

        <aside className="col-12 col-lg-4 d-grid gap-4 align-content-start">
          <div className="card rounded-4 bg-brand-navy text-white p-4 shadow">
            <h5 className="fw-bold">Need Expert Property Advice?</h5>
            <p className="small text-white-50 mb-3">
              Speak with our Gandhinagar &amp; GIFT City investment desk for personalized ROI analysis and zero-brokerage site tours.
            </p>
            <button onClick={() => onEnquire(null)} className="btn btn-brand-coral w-100 rounded-3">
              Request Free Consultation
            </button>
          </div>

          {recent.length > 0 && (
            <div className="card rounded-4 border shadow-sm p-4">
              <h6 className="text-uppercase fw-bold text-brand-navy small mb-3">Recent Articles</h6>
              <div className="d-grid gap-3">
                {recent.map((r) => (
                  <Link key={r._id} to={`/blog/${r.slug}`} className="d-flex gap-3 text-decoration-none">
                    <img
                      src={r.coverImage}
                      alt=""
                      className="rounded-3 object-fit-cover flex-shrink-0"
                      style={{ width: '76px', height: '62px' }}
                    />
                    <div>
                      <span className="text-uppercase fw-bold text-brand-teal" style={{ fontSize: '10px' }}>
                        {r.category}
                      </span>
                      <div className="small fw-bold text-brand-navy line-clamp-2">{r.title}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
