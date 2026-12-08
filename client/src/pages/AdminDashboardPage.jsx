import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  BarChart3,
  Building2,
  Users,
  FileText,
  MessageSquare,
  Plus,
  Trash2,
  Edit3,
  Upload,
  CheckCircle2,
  MessageCircle,
  Star,
  HelpCircle,
  X
} from 'lucide-react';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import SeoHead from '../components/SeoHead';

const emptyProperty = {
  title: '',
  category: 'Residential',
  propertyType: 'Apartment',
  locationName: 'Sargasan',
  locationSlug: 'sargasan',
  address: '',
  priceMin: 95,
  priceMax: 150,
  priceDisplay: '₹95 Lakh - ₹1.50 Cr',
  pricePerSqFt: '₹5,800 / sq.ft.',
  bhkOptions: ['3 BHK'],
  areaDisplay: '1,800 - 2,400 sq.ft.',
  status: 'Under Construction',
  featured: false,
  zeroBrokerage: true,
  reraNumber: '',
  possessionDate: 'Dec 2028',
  developer: { name: '', experience: '15+ Years', completedProjects: 10, description: '' },
  totalTowers: '',
  totalUnits: '',
  overview: '',
  amenities: ['Clubhouse', 'Gymnasium', '24x7 CCTV Security', 'Landscaped Garden'],
  gallery: [],
  floorPlans: [],
  lat: 23.1925,
  lng: 72.6184
};

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState('analytics');

  const [analytics, setAnalytics] = useState(null);
  const [properties, setProperties] = useState([]);
  const [leads, setLeads] = useState([]);
  const [users, setUsers] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);

  const [propModalOpen, setPropModalOpen] = useState(false);
  const [editingPropId, setEditingPropId] = useState(null);
  const [propForm, setPropForm] = useState(emptyProperty);
  const [galleryUrlInput, setGalleryUrlInput] = useState('');
  const [floorPlanTitle, setFloorPlanTitle] = useState('');
  const [uploading, setUploading] = useState(false);

  const [leadStatusFilter, setLeadStatusFilter] = useState('All');
  const [leadSearch, setLeadSearch] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [adminToast, setAdminToast] = useState('');

  const notifyAdmin = (msg) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(''), 2500);
  };

  const [blogForm, setBlogForm] = useState({
    title: '',
    category: 'Market Insights',
    excerpt: '',
    content: '',
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
    metaTitle: '',
    metaDescription: '',
    tags: 'Gandhinagar, Real Estate'
  });

  const [testForm, setTestForm] = useState({
    name: '',
    role: 'Homebuyer',
    location: 'Gandhinagar',
    propertyBought: '',
    rating: 5,
    comment: ''
  });
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'General', order: 1 });

  const loadAll = async () => {
    const [anRes, pRes, lRes, uRes, bRes, tRes, fRes] = await Promise.all([
      api.get('/content/analytics'),
      api.get('/properties?limit=50'),
      api.get('/leads'),
      api.get('/auth/users'),
      api.get('/blogs?all=true'),
      api.get('/content/testimonials'),
      api.get('/content/faqs')
    ]);
    setAnalytics(anRes.data);
    setProperties(pRes.data.items || []);
    setLeads(lRes.data || []);
    setUsers(uRes.data || []);
    setBlogs(bRes.data || []);
    setTestimonials(tRes.data || []);
    setFaqs(fRes.data || []);
  };

  useEffect(() => {
    if (user && (user.role === 'admin' || user.role === 'agent')) {
      loadAll();
    }
  }, [user]);

  if (!user || (user.role !== 'admin' && user.role !== 'agent')) {
    return <Navigate to="/login" replace />;
  }

  const prevCount = (arr) => (arr ? arr.length : 0);

  const handleFileUpload = async (e, targetField) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append('files', f));
      const { data } = await api.post('/properties/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (targetField === 'gallery') {
        setPropForm((prev) => ({ ...prev, gallery: [...prev.gallery, ...data.urls] }));
      } else if (targetField === 'floorPlan') {
        const added = data.urls.map((u, idx) => ({
          title: floorPlanTitle || `Floor Plan ${prevCount(propForm.floorPlans) + idx + 1}`,
          image: u,
          area: propForm.areaDisplay,
          price: propForm.priceDisplay
        }));
        setPropForm((prev) => ({ ...prev, floorPlans: [...prev.floorPlans, ...added] }));
        setFloorPlanTitle('');
      }
    } finally {
      setUploading(false);
    }
  };

  const openNewProperty = () => {
    setEditingPropId(null);
    setPropForm(emptyProperty);
    setPropModalOpen(true);
  };

  const openEditProperty = (p) => {
    setEditingPropId(p._id);
    setPropForm({
      ...emptyProperty,
      ...p,
      developer: p.developer || emptyProperty.developer
    });
    setPropModalOpen(true);
  };

  const handleSaveProperty = async (e) => {
    e.preventDefault();
    const payload = {
      ...propForm,
      locationSlug: propForm.locationName.toLowerCase().replace(/\s+/g, '-')
    };
    if (editingPropId) {
      await api.put(`/properties/${editingPropId}`, payload);
      notifyAdmin('Project updated successfully');
    } else {
      await api.post('/properties', payload);
      notifyAdmin('New project created successfully');
    }
    setPropModalOpen(false);
    loadAll();
  };

  const handleDeleteProperty = async (id) => {
    if (!confirm('Delete this property permanently?')) return;
    await api.delete(`/properties/${id}`);
    notifyAdmin('Project deleted');
    loadAll();
  };

  const handleDeleteLead = async (id) => {
    if (!confirm('Delete this lead permanently?')) return;
    await api.delete(`/leads/${id}`);
    if (selectedLead?._id === id) setSelectedLead(null);
    notifyAdmin('Lead deleted');
    loadAll();
  };

  const handleLeadStatusChange = async (leadId, status) => {
    const { data } = await api.patch(`/leads/${leadId}`, { status });
    setLeads((prev) => prev.map((l) => (l._id === leadId ? data : l)));
    if (selectedLead?._id === leadId) setSelectedLead(data);
    api.get('/content/analytics').then((r) => setAnalytics(r.data));
  };

  const handleLeadFollowUpDate = async (leadId, followUpDate) => {
    const { data } = await api.patch(`/leads/${leadId}`, { followUpDate });
    setLeads((prev) => prev.map((l) => (l._id === leadId ? data : l)));
    if (selectedLead?._id === leadId) setSelectedLead(data);
  };

  const handleAddLeadNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim() || !selectedLead) return;
    const { data } = await api.post(`/leads/${selectedLead._id}/notes`, { note: noteText.trim() });
    setLeads((prev) => prev.map((l) => (l._id === selectedLead._id ? data : l)));
    setSelectedLead(data);
    setNoteText('');
  };

  const filteredLeads = leads.filter((l) => {
    const matchStatus = leadStatusFilter === 'All' || l.status === leadStatusFilter;
    const q = leadSearch.trim().toLowerCase();
    const matchQ =
      !q ||
      l.name?.toLowerCase().includes(q) ||
      l.phone?.toLowerCase().includes(q) ||
      l.propertyTitle?.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  const handleCreateBlog = async (e) => {
    e.preventDefault();
    const payload = {
      ...blogForm,
      tags: typeof blogForm.tags === 'string'
        ? blogForm.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : blogForm.tags
    };
    if (editingBlogId) {
      await api.put(`/blogs/${editingBlogId}`, payload);
      setEditingBlogId(null);
      notifyAdmin('Blog article updated');
    } else {
      await api.post('/blogs', payload);
      notifyAdmin('Blog article published');
    }
    setBlogForm({
      title: '',
      category: 'Market Insights',
      excerpt: '',
      content: '',
      coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
      metaTitle: '',
      metaDescription: '',
      tags: 'Gandhinagar, Real Estate'
    });
    loadAll();
  };

  const handleEditBlog = (b) => {
    setEditingBlogId(b._id);
    setBlogForm({
      title: b.title || '',
      category: b.category || 'Market Insights',
      excerpt: b.excerpt || '',
      content: b.content || '',
      coverImage: b.coverImage || '',
      metaTitle: b.metaTitle || '',
      metaDescription: b.metaDescription || '',
      tags: Array.isArray(b.tags) ? b.tags.join(', ') : ''
    });
  };

  const handleDeleteBlog = async (id) => {
    await api.delete(`/blogs/${id}`);
    loadAll();
  };

  const handleToggleUser = async (u) => {
    await api.patch(`/auth/users/${u._id}`, { active: !u.active });
    loadAll();
  };

  const handleRoleChange = async (u, role) => {
    await api.patch(`/auth/users/${u._id}`, { role });
    loadAll();
  };

  const handleCreateTestimonial = async (e) => {
    e.preventDefault();
    await api.post('/content/testimonials', testForm);
    setTestForm({ name: '', role: 'Homebuyer', location: 'Gandhinagar', propertyBought: '', rating: 5, comment: '' });
    loadAll();
  };

  const handleCreateFaq = async (e) => {
    e.preventDefault();
    await api.post('/content/faqs', faqForm);
    setFaqForm({ question: '', answer: '', category: 'General', order: faqs.length + 1 });
    loadAll();
  };

  const tabs = [
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'properties', label: `Properties (${properties.length})`, icon: Building2 },
    { id: 'leads', label: `Lead CRM (${leads.length})`, icon: MessageSquare },
    { id: 'blogs', label: `Blogs (${blogs.length})`, icon: FileText },
    { id: 'content', label: 'Testimonials & FAQs', icon: Star },
    { id: 'users', label: `Users (${users.length})`, icon: Users }
  ];

  return (
    <div className="container py-4">
      <SeoHead title="Admin Dashboard & CRM | Property" />
      {adminToast && (
        <div
          className="position-fixed top-0 end-0 m-4 alert alert-success shadow-lg fw-semibold small"
          style={{ zIndex: 1090 }}
        >
          {adminToast}
        </div>
      )}

      <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
        <div>
          <span className="text-uppercase fw-bold text-brand-coral small">
            Property Management Console
          </span>
          <h1 className="fw-bold text-brand-navy mb-0 fs-2">Admin Dashboard &amp; Lead CRM</h1>
        </div>
        <button
          onClick={openNewProperty}
          className="btn btn-brand-navy rounded-3 px-3 py-2 d-inline-flex align-items-center gap-2 shadow-sm"
        >
          <Plus size={16} className="text-brand-gold" /> Add New Project
        </button>
      </div>

      {/* Navigation Pills */}
      <div className="d-flex flex-wrap gap-2 border-bottom pb-3 mb-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`btn btn-sm rounded-3 px-3 py-2 fw-bold d-inline-flex align-items-center gap-2 ${
              tab === t.id ? 'btn-brand-navy shadow-sm' : 'btn-light border text-secondary'
            }`}
          >
            <t.icon size={15} className="text-brand-gold" />
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. ANALYTICS */}
      {tab === 'analytics' && analytics && (
        <div className="d-grid gap-4">
          <div className="row g-3">
            {[
              { label: 'Total Properties', value: analytics.kpis.totalProperties, sub: `${analytics.kpis.featuredProperties} Featured` },
              { label: 'Total Enquiries / Leads', value: analytics.kpis.totalLeads, sub: `${analytics.kpis.newLeads} New Unattended` },
              { label: 'Closed Won Deals', value: analytics.kpis.closedLeads, sub: `${analytics.kpis.conversionRate}% Conversion` },
              { label: 'SEO Blogs & Users', value: `${analytics.kpis.totalBlogs} / ${analytics.kpis.totalUsers}`, sub: 'Published Blogs / Users' }
            ].map((kpi) => (
              <div key={kpi.label} className="col-6 col-lg-3">
                <div className="card h-100 rounded-4 border shadow-sm p-3 p-sm-4">
                  <span className="small fw-semibold text-muted">{kpi.label}</span>
                  <div className="fs-2 fw-bold text-brand-navy mt-1">{kpi.value}</div>
                  <span className="small fw-semibold text-brand-teal">{kpi.sub}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-4">
            <div className="col-12 col-lg-6">
              <div className="card h-100 rounded-4 border shadow-sm p-4">
                <h5 className="fw-bold text-brand-navy mb-3">Leads by Pipeline Status</h5>
                <div className="d-grid gap-3">
                  {analytics.leadsByStatus.map((item) => {
                    const pct = analytics.kpis.totalLeads
                      ? Math.round((item.count / analytics.kpis.totalLeads) * 100)
                      : 0;
                    return (
                      <div key={item._id}>
                        <div className="d-flex justify-content-between small fw-semibold mb-1">
                          <span>{item._id}</span>
                          <span>{item.count} ({pct}%)</span>
                        </div>
                        <div className="progress" style={{ height: '10px' }}>
                          <div className="progress-bar bg-brand-navy" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="card h-100 rounded-4 border shadow-sm p-4">
                <h5 className="fw-bold text-brand-navy mb-3">Inventory by Gandhinagar Locality</h5>
                <div className="d-grid gap-3">
                  {analytics.propertiesByLocation.map((item) => {
                    const pct = analytics.kpis.totalProperties
                      ? Math.round((item.count / analytics.kpis.totalProperties) * 100)
                      : 0;
                    return (
                      <div key={item._id}>
                        <div className="d-flex justify-content-between small fw-semibold mb-1">
                          <span>{item._id}</span>
                          <span>{item.count} Projects</span>
                        </div>
                        <div className="progress" style={{ height: '10px' }}>
                          <div className="progress-bar bg-brand-coral" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. PROPERTIES CRUD */}
      {tab === 'properties' && (
        <div className="card rounded-4 border shadow-sm overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 small" style={{ minWidth: '760px' }}>
              <thead className="table-light text-uppercase">
                <tr>
                  <th className="p-3">Project</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Views</th>
                  <th className="p-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((p) => (
                  <tr key={p._id}>
                    <td className="p-3">
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={p.gallery?.[0]}
                          alt=""
                          className="rounded-3 object-fit-cover bg-light"
                          style={{ width: '64px', height: '48px' }}
                        />
                        <div>
                          <strong className="text-brand-navy d-block">{p.title}</strong>
                          <span className="text-muted">{p.category} • {p.bhkOptions?.join(', ')}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">{p.locationName}</td>
                    <td className="p-3 fw-bold text-brand-navy">{p.priceDisplay}</td>
                    <td className="p-3">
                      <span className="badge bg-light text-dark border">{p.status}</span>
                      {p.featured && (
                        <span className="badge bg-brand-coral text-white ms-1">Featured</span>
                      )}
                    </td>
                    <td className="p-3 text-muted fw-semibold">{p.views || 0}</td>
                    <td className="p-3 text-end">
                      <div className="d-inline-flex gap-2">
                        <button
                          onClick={() => openEditProperty(p)}
                          className="btn btn-outline-secondary btn-sm rounded-3 d-inline-flex align-items-center gap-1"
                        >
                          <Edit3 size={13} /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProperty(p._id)}
                          className="btn btn-outline-danger btn-sm rounded-3"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. LEAD CRM */}
      {tab === 'leads' && (
        <div className="row g-4">
          <div className="col-12 col-lg-8 d-grid gap-3 align-content-start">
            <div className="row g-2">
              <div className="col-12 col-sm-8">
                <input
                  type="text"
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search customer, phone, project..."
                  className="form-control form-control-sm rounded-3"
                />
              </div>
              <div className="col-12 col-sm-4">
                <select
                  value={leadStatusFilter}
                  onChange={(e) => setLeadStatusFilter(e.target.value)}
                  className="form-select form-select-sm rounded-3 fw-semibold"
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Site Visit Scheduled">Site Visit Scheduled</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Closed Won">Closed Won</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
            </div>

            <div className="d-grid gap-2">
              {filteredLeads.map((lead) => (
                <div
                  key={lead._id}
                  onClick={() => setSelectedLead(lead)}
                  className={`card rounded-4 p-3 shadow-sm ${
                    selectedLead?._id === lead._id ? 'border-primary border-2' : 'border'
                  }`}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
                    <div>
                      <div className="d-flex flex-wrap align-items-center gap-2">
                        <strong className="text-brand-navy">{lead.name}</strong>
                        {lead.isPhoneVerified && (
                          <span className="badge bg-success bg-opacity-10 text-success d-inline-flex align-items-center gap-1">
                            <CheckCircle2 size={11} /> OTP Verified
                          </span>
                        )}
                        <span className="badge bg-light text-muted border">{lead.source}</span>
                      </div>
                      <div className="small text-muted mt-1">
                        {lead.phone} {lead.email ? `• ${lead.email}` : ''}
                      </div>
                      {lead.propertyTitle && (
                        <div className="small fw-semibold text-brand-teal mt-1">
                          Interest: {lead.propertyTitle} ({lead.preferredConfig || lead.locationInterest})
                        </div>
                      )}
                    </div>

                    <div className="d-flex align-items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={lead.status}
                        onChange={(e) => handleLeadStatusChange(lead._id, e.target.value)}
                        className="form-select form-select-sm fw-bold text-brand-navy"
                        style={{ width: 'auto' }}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Site Visit Scheduled">Site Visit Scheduled</option>
                        <option value="Negotiation">Negotiation</option>
                        <option value="Closed Won">Closed Won</option>
                        <option value="Lost">Lost</option>
                      </select>

                      <a
                        href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                          `Hi ${lead.name}, this is Property following up regarding your enquiry${
                            lead.propertyTitle ? ` for ${lead.propertyTitle}` : ''
                          }.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-success btn-sm rounded-3"
                        title="WhatsApp Customer"
                      >
                        <MessageCircle size={15} />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeleteLead(lead._id)}
                        className="btn btn-outline-danger btn-sm rounded-3"
                        title="Delete Lead"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-4">
            {selectedLead ? (
              <div className="card rounded-4 border shadow-sm p-4 sticky-top d-grid gap-3" style={{ top: '5.5rem' }}>
                <div>
                  <span className="text-uppercase fw-bold text-brand-coral" style={{ fontSize: '10px' }}>
                    Lead Follow-up Manager
                  </span>
                  <h5 className="fw-bold text-brand-navy mb-0">{selectedLead.name}</h5>
                  <div className="small text-muted">{selectedLead.phone}</div>
                  {selectedLead.message && (
                    <div className="bg-light rounded-3 p-2 small mt-2">“{selectedLead.message}”</div>
                  )}
                </div>

                <div>
                  <label className="form-label small fw-bold mb-1">Schedule Next Follow-Up</label>
                  <input
                    type="date"
                    value={selectedLead.followUpDate ? selectedLead.followUpDate.slice(0, 10) : ''}
                    onChange={(e) => handleLeadFollowUpDate(selectedLead._id, e.target.value)}
                    className="form-control form-control-sm rounded-3"
                  />
                </div>

                <form onSubmit={handleAddLeadNote} className="d-grid gap-2">
                  <label className="form-label small fw-bold mb-0">Add Follow-up Note</label>
                  <textarea
                    rows={2}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Called client, shared floor plan..."
                    className="form-control form-control-sm rounded-3"
                  />
                  <button className="btn btn-brand-navy btn-sm rounded-3">Save Follow-Up Note</button>
                </form>

                <div className="border-top pt-3 d-grid gap-2" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                  <span className="small fw-bold text-muted">Activity Timeline</span>
                  {selectedLead.followUpNotes?.length === 0 ? (
                    <span className="small text-muted">No follow-up notes yet.</span>
                  ) : (
                    selectedLead.followUpNotes.map((n, idx) => (
                      <div key={idx} className="bg-light rounded-3 p-2 small">
                        <div>{n.note}</div>
                        <div className="text-muted mt-1" style={{ fontSize: '10px' }}>
                          {n.addedBy} • {new Date(n.createdAt).toLocaleString()}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="card rounded-4 border border-dashed p-5 text-center small text-muted">
                Click any lead on the left to manage follow-up dates, notes, and WhatsApp outreach.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. BLOGS */}
      {tab === 'blogs' && (
        <div className="row g-4">
          <div className="col-12 col-lg-5">
            <form onSubmit={handleCreateBlog} className="card rounded-4 border shadow-sm p-4 d-grid gap-2">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <h5 className="fw-bold text-brand-navy mb-0">
                  {editingBlogId ? 'Edit SEO Article' : 'Publish New SEO Article'}
                </h5>
                {editingBlogId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBlogId(null);
                      setBlogForm({
                        title: '',
                        category: 'Market Insights',
                        excerpt: '',
                        content: '',
                        coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
                        metaTitle: '',
                        metaDescription: '',
                        tags: 'Gandhinagar, Real Estate'
                      });
                    }}
                    className="btn btn-link btn-sm text-secondary p-0"
                  >
                    Cancel
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                value={blogForm.title}
                onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                placeholder="Article Title"
                className="form-control form-control-sm rounded-3"
              />
              <select
                value={blogForm.category}
                onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                className="form-select form-select-sm rounded-3"
              >
                <option value="Market Insights">Market Insights</option>
                <option value="Location Guides">Location Guides</option>
                <option value="Investment">Investment</option>
                <option value="Legal & RERA">Legal &amp; RERA</option>
              </select>
              <input
                type="text"
                value={blogForm.coverImage}
                onChange={(e) => setBlogForm({ ...blogForm, coverImage: e.target.value })}
                placeholder="Cover Image URL"
                className="form-control form-control-sm rounded-3"
              />
              <textarea
                rows={2}
                required
                value={blogForm.excerpt}
                onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                placeholder="Short SEO excerpt..."
                className="form-control form-control-sm rounded-3"
              />
              <textarea
                rows={5}
                required
                value={blogForm.content}
                onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                placeholder="Full article body..."
                className="form-control form-control-sm rounded-3"
              />
              <input
                type="text"
                value={blogForm.metaTitle}
                onChange={(e) => setBlogForm({ ...blogForm, metaTitle: e.target.value })}
                placeholder="SEO Meta Title (optional)"
                className="form-control form-control-sm rounded-3"
              />
              <button className="btn btn-brand-navy btn-sm rounded-3 py-2 mt-1">
                {editingBlogId ? 'Save Article Changes' : 'Publish Blog Post'}
              </button>
            </form>
          </div>

          <div className="col-12 col-lg-7 d-grid gap-3 align-content-start">
            {blogs.map((b) => (
              <div key={b._id} className="card rounded-4 border shadow-sm p-3">
                <div className="d-flex justify-content-between align-items-center gap-3">
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={b.coverImage}
                      alt=""
                      className="rounded-3 object-fit-cover flex-shrink-0"
                      style={{ width: '80px', height: '56px' }}
                    />
                    <div>
                      <span className="text-uppercase fw-bold text-brand-teal" style={{ fontSize: '10px' }}>
                        {b.category}
                      </span>
                      <div className="fw-bold text-brand-navy small">{b.title}</div>
                      <div className="text-muted" style={{ fontSize: '11px' }}>Slug: /blog/{b.slug}</div>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      onClick={() => handleEditBlog(b)}
                      className="btn btn-outline-secondary btn-sm rounded-3"
                      title="Edit Article"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => handleDeleteBlog(b._id)}
                      className="btn btn-outline-danger btn-sm rounded-3"
                      title="Delete Article"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. TESTIMONIALS & FAQS */}
      {tab === 'content' && (
        <div className="row g-4">
          <div className="col-12 col-lg-6 d-grid gap-3 align-content-start">
            <form onSubmit={handleCreateTestimonial} className="card rounded-4 border shadow-sm p-4 d-grid gap-2">
              <h5 className="fw-bold text-brand-navy d-flex align-items-center gap-2">
                <Star size={17} className="text-brand-coral" /> Add Testimonial
              </h5>
              <div className="row g-2">
                <div className="col-6">
                  <input
                    type="text"
                    required
                    value={testForm.name}
                    onChange={(e) => setTestForm({ ...testForm, name: e.target.value })}
                    placeholder="Client Name"
                    className="form-control form-control-sm rounded-3"
                  />
                </div>
                <div className="col-6">
                  <input
                    type="text"
                    value={testForm.propertyBought}
                    onChange={(e) => setTestForm({ ...testForm, propertyBought: e.target.value })}
                    placeholder="Project Bought"
                    className="form-control form-control-sm rounded-3"
                  />
                </div>
              </div>
              <textarea
                rows={2}
                required
                value={testForm.comment}
                onChange={(e) => setTestForm({ ...testForm, comment: e.target.value })}
                placeholder="Client feedback..."
                className="form-control form-control-sm rounded-3"
              />
              <button className="btn btn-brand-navy btn-sm rounded-3">Add Testimonial</button>
            </form>

            {testimonials.map((t) => (
              <div key={t._id} className="card rounded-4 border p-3 small d-flex flex-row justify-content-between gap-2">
                <div>
                  <strong className="text-brand-navy">{t.name} — {t.propertyBought}</strong>
                  <p className="text-muted mb-0 mt-1">{t.comment}</p>
                </div>
                <button
                  onClick={async () => {
                    await api.delete(`/content/testimonials/${t._id}`);
                    loadAll();
                  }}
                  className="btn btn-link text-danger p-0 align-self-start"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          <div className="col-12 col-lg-6 d-grid gap-3 align-content-start">
            <form onSubmit={handleCreateFaq} className="card rounded-4 border shadow-sm p-4 d-grid gap-2">
              <h5 className="fw-bold text-brand-navy d-flex align-items-center gap-2">
                <HelpCircle size={17} className="text-brand-coral" /> Add FAQ
              </h5>
              <input
                type="text"
                required
                value={faqForm.question}
                onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                placeholder="FAQ Question"
                className="form-control form-control-sm rounded-3"
              />
              <textarea
                rows={2}
                required
                value={faqForm.answer}
                onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                placeholder="FAQ Answer..."
                className="form-control form-control-sm rounded-3"
              />
              <button className="btn btn-brand-navy btn-sm rounded-3">Add FAQ</button>
            </form>

            {faqs.map((f) => (
              <div key={f._id} className="card rounded-4 border p-3 small d-flex flex-row justify-content-between gap-2">
                <div>
                  <strong className="text-brand-navy">{f.question}</strong>
                  <p className="text-muted mb-0 mt-1">{f.answer}</p>
                </div>
                <button
                  onClick={async () => {
                    await api.delete(`/content/faqs/${f._id}`);
                    loadAll();
                  }}
                  className="btn btn-link text-danger p-0 align-self-start"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. USERS */}
      {tab === 'users' && (
        <div className="card rounded-4 border shadow-sm overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 small">
              <thead className="table-light text-uppercase">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email / Phone</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="p-3 fw-bold text-brand-navy">{u.name}</td>
                    <td className="p-3 text-muted">{u.email} {u.phone ? `• ${u.phone}` : ''}</td>
                    <td className="p-3">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u, e.target.value)}
                        className="form-select form-select-sm fw-semibold"
                        style={{ width: 'auto' }}
                      >
                        <option value="user">user</option>
                        <option value="agent">agent</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="p-3">
                      <span className={`badge ${u.active ? 'bg-success' : 'bg-danger'}`}>
                        {u.active ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="p-3 text-end">
                      <button onClick={() => handleToggleUser(u)} className="btn btn-outline-secondary btn-sm rounded-3">
                        {u.active ? 'Disable' : 'Enable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD / EDIT PROPERTY MODAL */}
      {propModalOpen && (
        <div
          className="modal d-block show"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1070 }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
              <div className="modal-header bg-brand-navy text-white border-0 px-4 py-3">
                <h5 className="modal-title fw-bold mb-0">
                  {editingPropId ? 'Edit Project / Property' : 'Add New Project / Property'}
                </h5>
                <button
                  onClick={() => setPropModalOpen(false)}
                  className="btn btn-sm text-white ms-auto"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="modal-body p-4">
                <form onSubmit={handleSaveProperty} className="row g-3 small">
                  <div className="col-12 col-sm-6">
                    <label className="form-label fw-bold mb-1">Project Title *</label>
                    <input
                      type="text"
                      required
                      value={propForm.title}
                      onChange={(e) => setPropForm({ ...propForm, title: e.target.value })}
                      className="form-control rounded-3"
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <label className="form-label fw-bold mb-1">Location *</label>
                    <select
                      value={propForm.locationName}
                      onChange={(e) => setPropForm({ ...propForm, locationName: e.target.value })}
                      className="form-select rounded-3"
                    >
                      {['Sargasan', 'Kudasan', 'Raysan', 'GIFT City', 'Randesan', 'Koba'].map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12 col-sm-4">
                    <label className="form-label fw-bold mb-1">Category</label>
                    <select
                      value={propForm.category}
                      onChange={(e) => setPropForm({ ...propForm, category: e.target.value })}
                      className="form-select rounded-3"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Plot">Plot</option>
                    </select>
                  </div>
                  <div className="col-12 col-sm-4">
                    <label className="form-label fw-bold mb-1">Property Type</label>
                    <input
                      type="text"
                      value={propForm.propertyType}
                      onChange={(e) => setPropForm({ ...propForm, propertyType: e.target.value })}
                      className="form-control rounded-3"
                    />
                  </div>
                  <div className="col-12 col-sm-4">
                    <label className="form-label fw-bold mb-1">Status</label>
                    <select
                      value={propForm.status}
                      onChange={(e) => setPropForm({ ...propForm, status: e.target.value })}
                      className="form-select rounded-3"
                    >
                      <option value="Ready to Move">Ready to Move</option>
                      <option value="Under Construction">Under Construction</option>
                      <option value="New Launch">New Launch</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-bold mb-1">Full Address *</label>
                    <input
                      type="text"
                      required
                      value={propForm.address}
                      onChange={(e) => setPropForm({ ...propForm, address: e.target.value })}
                      className="form-control rounded-3"
                    />
                  </div>

                  <div className="col-6 col-sm-3">
                    <label className="form-label fw-bold mb-1">Min Price (L)</label>
                    <input
                      type="number"
                      value={propForm.priceMin}
                      onChange={(e) => setPropForm({ ...propForm, priceMin: Number(e.target.value) })}
                      className="form-control rounded-3"
                    />
                  </div>
                  <div className="col-6 col-sm-3">
                    <label className="form-label fw-bold mb-1">Max Price (L)</label>
                    <input
                      type="number"
                      value={propForm.priceMax}
                      onChange={(e) => setPropForm({ ...propForm, priceMax: Number(e.target.value) })}
                      className="form-control rounded-3"
                    />
                  </div>
                  <div className="col-6 col-sm-3">
                    <label className="form-label fw-bold mb-1">Display Price *</label>
                    <input
                      type="text"
                      required
                      value={propForm.priceDisplay}
                      onChange={(e) => setPropForm({ ...propForm, priceDisplay: e.target.value })}
                      className="form-control rounded-3"
                    />
                  </div>
                  <div className="col-6 col-sm-3">
                    <label className="form-label fw-bold mb-1">Possession</label>
                    <input
                      type="text"
                      value={propForm.possessionDate}
                      onChange={(e) => setPropForm({ ...propForm, possessionDate: e.target.value })}
                      className="form-control rounded-3"
                    />
                  </div>

                  <div className="col-12 col-sm-4">
                    <label className="form-label fw-bold mb-1">Configurations</label>
                    <input
                      type="text"
                      value={propForm.bhkOptions.join(', ')}
                      onChange={(e) =>
                        setPropForm({
                          ...propForm,
                          bhkOptions: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                        })
                      }
                      className="form-control rounded-3"
                    />
                  </div>
                  <div className="col-12 col-sm-4">
                    <label className="form-label fw-bold mb-1">Developer *</label>
                    <input
                      type="text"
                      required
                      value={propForm.developer.name}
                      onChange={(e) =>
                        setPropForm({
                          ...propForm,
                          developer: { ...propForm.developer, name: e.target.value }
                        })
                      }
                      className="form-control rounded-3"
                    />
                  </div>
                  <div className="col-12 col-sm-4">
                    <label className="form-label fw-bold mb-1">GujRERA ID</label>
                    <input
                      type="text"
                      value={propForm.reraNumber}
                      onChange={(e) => setPropForm({ ...propForm, reraNumber: e.target.value })}
                      className="form-control rounded-3"
                    />
                  </div>

                  <div className="col-12 col-sm-6">
                    <label className="form-label fw-bold mb-1">Area Display</label>
                    <input
                      type="text"
                      value={propForm.areaDisplay}
                      onChange={(e) => setPropForm({ ...propForm, areaDisplay: e.target.value })}
                      placeholder="1,800 - 2,400 sq.ft."
                      className="form-control rounded-3"
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <label className="form-label fw-bold mb-1">Price per Sq.Ft.</label>
                    <input
                      type="text"
                      value={propForm.pricePerSqFt}
                      onChange={(e) => setPropForm({ ...propForm, pricePerSqFt: e.target.value })}
                      placeholder="₹5,800 / sq.ft."
                      className="form-control rounded-3"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-bold mb-1">Amenities (comma separated)</label>
                    <input
                      type="text"
                      value={(propForm.amenities || []).join(', ')}
                      onChange={(e) =>
                        setPropForm({
                          ...propForm,
                          amenities: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                        })
                      }
                      className="form-control rounded-3"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label fw-bold mb-1">Project Overview *</label>
                    <textarea
                      rows={3}
                      required
                      value={propForm.overview}
                      onChange={(e) => setPropForm({ ...propForm, overview: e.target.value })}
                      className="form-control rounded-3"
                    />
                  </div>

                  {/* Gallery Upload */}
                  <div className="col-12">
                    <div className="bg-light border rounded-3 p-3">
                      <label className="form-label fw-bold text-brand-navy mb-2">Gallery Images</label>
                      <div className="d-flex flex-wrap gap-2 mb-2">
                        <label className="btn btn-brand-navy btn-sm rounded-3 d-inline-flex align-items-center gap-1 mb-0">
                          <Upload size={13} /> {uploading ? 'Uploading...' : 'Upload Photos'}
                          <input type="file" multiple accept="image/*" className="d-none" onChange={(e) => handleFileUpload(e, 'gallery')} />
                        </label>
                        <input
                          type="text"
                          value={galleryUrlInput}
                          onChange={(e) => setGalleryUrlInput(e.target.value)}
                          placeholder="Or paste image URL..."
                          className="form-control form-control-sm flex-grow-1"
                          style={{ minWidth: '180px' }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (galleryUrlInput.trim()) {
                              setPropForm({ ...propForm, gallery: [...propForm.gallery, galleryUrlInput.trim()] });
                              setGalleryUrlInput('');
                            }
                          }}
                          className="btn btn-outline-dark btn-sm rounded-3"
                        >
                          Add URL
                        </button>
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        {propForm.gallery.map((img, i) => (
                          <div key={i} className="position-relative border rounded-2 overflow-hidden" style={{ width: '76px', height: '54px' }}>
                            <img src={img} alt="" className="w-100 h-100 object-fit-cover" />
                            <button
                              type="button"
                              onClick={() =>
                                setPropForm({ ...propForm, gallery: propForm.gallery.filter((_, idx) => idx !== i) })
                              }
                              className="btn btn-danger btn-sm position-absolute top-0 end-0 p-0 rounded-circle"
                              style={{ width: '18px', height: '18px', lineHeight: 1 }}
                            >
                              <X size={11} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Floor Plans Upload */}
                  <div className="col-12">
                    <div className="bg-light border rounded-3 p-3">
                      <label className="form-label fw-bold text-brand-navy mb-2">Floor Plans Upload</label>
                      <div className="d-flex flex-wrap gap-2">
                        <input
                          type="text"
                          value={floorPlanTitle}
                          onChange={(e) => setFloorPlanTitle(e.target.value)}
                          placeholder="Plan label e.g. 3 BHK 2265 Sq.Ft."
                          className="form-control form-control-sm flex-grow-1"
                        />
                        <label className="btn btn-success btn-sm rounded-3 d-inline-flex align-items-center gap-1 mb-0">
                          <Upload size={13} /> Upload Floor Plan
                          <input type="file" accept="image/*" className="d-none" onChange={(e) => handleFileUpload(e, 'floorPlan')} />
                        </label>
                      </div>
                      {propForm.floorPlans?.length > 0 && (
                        <div className="text-success fw-semibold mt-2">
                          {propForm.floorPlans.length} floor plan(s) attached.
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-12 d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        id="featuredCheck"
                        checked={propForm.featured}
                        onChange={(e) => setPropForm({ ...propForm, featured: e.target.checked })}
                        className="form-check-input"
                      />
                      <label htmlFor="featuredCheck" className="form-check-label fw-bold">
                        Mark as Featured Project on Homepage
                      </label>
                    </div>
                    <button type="submit" className="btn btn-brand-coral rounded-3 px-4 py-2">
                      {editingPropId ? 'Save Changes' : 'Create Project'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
