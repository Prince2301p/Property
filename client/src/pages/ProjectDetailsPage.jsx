import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  Building2,
  CheckCircle2,
  Scale,
  Share2,
  MessageCircle,
  PhoneCall,
  Calendar,
  Layers,
  Home,
  Maximize2,
  X
} from 'lucide-react';
import api, { buildWhatsAppUrl } from '../lib/api';
import { useCompare } from '../context/CompareContext';
import MapView from '../components/MapView';
import PropertyCard from '../components/PropertyCard';
import SeoHead from '../components/SeoHead';

export default function ProjectDetailsPage({ onEnquire }) {
  const { slug } = useParams();
  const { compareIds, toggleCompare } = useCompare();

  const [property, setProperty] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeFloorPlan, setActiveFloorPlan] = useState(0);

  const [form, setForm] = useState({ name: '', phone: '', email: '', preferredConfig: '', message: '' });
  const [otpEnabled, setOtpEnabled] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [previewOtp, setPreviewOtp] = useState('');
  const [sending, setSending] = useState(false);
  const [leadStatus, setLeadStatus] = useState({ type: '', text: '' });

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setActiveImage(0);
    setActiveFloorPlan(0);
    api
      .get(`/properties/${slug}`)
      .then((res) => {
        setProperty(res.data.property);
        setRelated(res.data.related || []);
        setForm((f) => ({
          ...f,
          preferredConfig: res.data.property?.bhkOptions?.[0] || ''
        }));
      })
      .catch(() => setProperty(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleSendOtp = async () => {
    if (!form.phone.trim()) {
      setLeadStatus({ type: 'error', text: 'Enter your phone number first.' });
      return;
    }
    try {
      const { data } = await api.post('/auth/otp/send', { identifier: form.phone.trim() });
      setOtpSent(true);
      if (data.previewOtp) setPreviewOtp(data.previewOtp);
    } catch (err) {
      setLeadStatus({ type: 'error', text: err.response?.data?.message || 'OTP send failed' });
    }
  };

  const handleSubmitLead = async (e) => {
    e.preventDefault();
    setSending(true);
    setLeadStatus({ type: '', text: '' });
    try {
      await api.post('/leads', {
        ...form,
        source: 'Project Enquiry',
        propertyId: property._id,
        propertyTitle: property.title,
        locationInterest: property.locationName,
        otpCode: otpEnabled && otpCode ? otpCode : undefined
      });
      setLeadStatus({
        type: 'success',
        text: 'Enquiry sent! Our zero-brokerage advisor will call you shortly with the brochure & floor plans.'
      });
      setForm({ name: '', phone: '', email: '', preferredConfig: property?.bhkOptions?.[0] || '', message: '' });
      setOtpCode('');
      setOtpSent(false);
    } catch (err) {
      setLeadStatus({ type: 'error', text: err.response?.data?.message || 'Submission failed' });
    } finally {
      setSending(false);
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: property.title, url: shareUrl });
        return;
      } catch {
        // clipboard fallback
      }
    }
    await navigator.clipboard.writeText(shareUrl);
    alert('Project link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="rounded-4 bg-light mb-4" style={{ height: '380px' }} />
        <div className="rounded-4 bg-light" style={{ height: '200px' }} />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold text-brand-navy">Project Not Found</h2>
        <p className="text-muted">The property you are looking for might have been updated.</p>
        <Link to="/properties" className="btn btn-brand-navy rounded-3 px-4 py-2">
          Browse All Properties
        </Link>
      </div>
    );
  }

  const gallery =
    property.gallery?.length > 0
      ? property.gallery
      : ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'];
  const isCompared = compareIds.includes(property._id);

  return (
    <div className="pb-5">
      <SeoHead
        title={property.metaTitle || `${property.title} in ${property.locationName} | Property`}
        description={property.metaDescription || property.overview?.slice(0, 155)}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-white border-bottom py-3">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-2 small">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/properties" className="text-decoration-none">Properties</Link></li>
              <li className="breadcrumb-item">
                <Link to={`/locations/${property.locationSlug}`} className="text-decoration-none">
                  {property.locationName}
                </Link>
              </li>
              <li className="breadcrumb-item active fw-semibold text-brand-navy">{property.title}</li>
            </ol>
          </nav>

          <div className="d-flex gap-2">
            <button
              onClick={() => toggleCompare(property._id)}
              className={`btn btn-sm rounded-3 fw-semibold d-inline-flex align-items-center gap-1 ${
                isCompared ? 'btn-brand-navy' : 'btn-outline-secondary'
              }`}
            >
              <Scale size={14} />
              {isCompared ? 'Added to Compare' : 'Compare'}
            </button>
            <button
              onClick={handleShare}
              className="btn btn-sm btn-outline-secondary rounded-3 fw-semibold d-inline-flex align-items-center gap-1"
            >
              <Share2 size={14} /> Share
            </button>
          </div>
        </div>
      </div>

      <div className="container pt-4">
        <div className="row g-4">
          {/* LEFT COLUMN */}
          <div className="col-12 col-lg-8 d-grid gap-4">
            {/* Gallery & Header */}
            <div className="card rounded-4 border shadow-sm overflow-hidden">
              <div className="position-relative bg-dark" style={{ height: '410px' }}>
                <img src={gallery[activeImage]} alt={property.title} className="w-100 h-100 object-fit-cover" />
                <button
                  onClick={() => setLightboxOpen(true)}
                  className="btn btn-dark btn-sm position-absolute bottom-0 end-0 m-3 rounded-3 d-inline-flex align-items-center gap-1 fw-semibold"
                  style={{ backgroundColor: 'rgba(15,23,42,0.8)' }}
                >
                  <Maximize2 size={14} /> View Full Gallery ({gallery.length})
                </button>
                <div className="position-absolute top-0 start-0 m-3 d-flex flex-wrap gap-2">
                  <span className="badge rounded-pill bg-brand-navy text-brand-gold-light px-3 py-2">
                    Zero Brokerage
                  </span>
                  <span className="badge rounded-pill bg-success px-3 py-2">{property.status}</span>
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="d-flex gap-2 overflow-auto p-3 bg-light border-bottom">
                  {gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className="p-0 border-2 rounded-3 overflow-hidden flex-shrink-0"
                      style={{
                        width: '96px',
                        height: '64px',
                        borderColor: activeImage === i ? '#EB6753' : 'transparent',
                        opacity: activeImage === i ? 1 : 0.65
                      }}
                    >
                      <img src={img} alt="" className="w-100 h-100 object-fit-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="p-4">
                <div className="d-flex flex-column flex-md-row align-items-md-start justify-content-between gap-3">
                  <div>
                    <span className="text-uppercase fw-bold text-brand-teal" style={{ fontSize: '12px' }}>
                      {property.category} • {property.propertyType}
                    </span>
                    <h1 className="fw-bold text-brand-navy mt-1 mb-1 fs-2">{property.title}</h1>
                    <p className="small text-muted mb-0 d-flex align-items-center gap-1">
                      <MapPin size={15} className="text-brand-coral flex-shrink-0" />
                      {property.address}
                    </p>
                  </div>

                  <div className="bg-light border rounded-3 px-4 py-3 text-md-end flex-shrink-0">
                    <span className="small text-muted d-block">Price Range</span>
                    <span className="fs-4 fw-bold text-brand-navy d-block">{property.priceDisplay}</span>
                    {property.pricePerSqFt && (
                      <span className="small fw-semibold text-brand-teal">{property.pricePerSqFt}</span>
                    )}
                  </div>
                </div>

                <div className="row g-3 border-top mt-4 pt-3 small">
                  <div className="col-6 col-sm-3 d-flex align-items-start gap-2">
                    <Home size={18} className="text-brand-coral flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-muted d-block">Configurations</span>
                      <strong>{property.bhkOptions?.join(', ')}</strong>
                    </div>
                  </div>
                  <div className="col-6 col-sm-3 d-flex align-items-start gap-2">
                    <Calendar size={18} className="text-brand-coral flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-muted d-block">Possession</span>
                      <strong>{property.possessionDate || 'TBA'}</strong>
                    </div>
                  </div>
                  <div className="col-6 col-sm-3 d-flex align-items-start gap-2">
                    <Layers size={18} className="text-brand-coral flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-muted d-block">Project Scale</span>
                      <strong>{property.totalTowers || property.landArea || 'Premium'}</strong>
                    </div>
                  </div>
                  <div className="col-6 col-sm-3 d-flex align-items-start gap-2">
                    <Building2 size={18} className="text-brand-coral flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-muted d-block">Developer</span>
                      <strong>{property.developer?.name}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overview */}
            <section className="card rounded-4 border shadow-sm p-4">
              <h4 className="fw-bold text-brand-navy mb-3">Project Overview</h4>
              <p className="text-secondary lh-base mb-0">{property.overview}</p>

              {property.highlights?.length > 0 && (
                <div className="mt-4">
                  <h6 className="text-uppercase fw-bold text-brand-navy small mb-3">Key Highlights</h6>
                  <div className="row g-2">
                    {property.highlights.map((hl, i) => (
                      <div key={i} className="col-12 col-sm-6">
                        <div className="bg-light rounded-3 p-3 small d-flex align-items-start gap-2">
                          <CheckCircle2 size={16} className="text-success flex-shrink-0 mt-1" />
                          <span>{hl}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Price & Configurations */}
            {property.configurations?.length > 0 && (
              <section className="card rounded-4 border shadow-sm p-4">
                <h4 className="fw-bold text-brand-navy mb-3">Price &amp; Configurations</h4>
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0 small">
                    <thead className="table-light text-uppercase">
                      <tr>
                        <th>Unit Type</th>
                        <th>Carpet Area</th>
                        <th>Super Built-Up</th>
                        <th>Indicative Price</th>
                        <th className="text-end">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {property.configurations.map((cfg, idx) => (
                        <tr key={idx}>
                          <td className="fw-bold text-brand-navy">{cfg.type}</td>
                          <td className="text-muted">{cfg.carpetArea || 'On Request'}</td>
                          <td className="text-muted">{cfg.superBuiltUpArea || 'On Request'}</td>
                          <td className="fw-bold text-brand-teal">{cfg.price}</td>
                          <td className="text-end">
                            <button
                              onClick={() => onEnquire(property)}
                              className="btn btn-sm btn-light border fw-bold text-brand-navy"
                            >
                              Request Cost Sheet
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Floor Plans */}
            {property.floorPlans?.length > 0 && (
              <section className="card rounded-4 border shadow-sm p-4">
                <h4 className="fw-bold text-brand-navy mb-3">Floor Plans</h4>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {property.floorPlans.map((fp, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveFloorPlan(i)}
                      className={`btn btn-sm rounded-3 fw-bold ${
                        activeFloorPlan === i ? 'btn-brand-navy' : 'btn-light border text-secondary'
                      }`}
                    >
                      {fp.title}
                    </button>
                  ))}
                </div>
                <div className="rounded-3 border bg-light p-3 text-center">
                  <img
                    src={property.floorPlans[activeFloorPlan].image}
                    alt={property.floorPlans[activeFloorPlan].title}
                    className="img-fluid rounded-2"
                    style={{ maxHeight: '360px' }}
                  />
                  <div className="d-flex justify-content-between align-items-center mt-3 small fw-bold">
                    <span className="text-brand-navy">{property.floorPlans[activeFloorPlan].title}</span>
                    <span className="text-brand-teal">{property.floorPlans[activeFloorPlan].price}</span>
                  </div>
                </div>
              </section>
            )}

            {/* Amenities */}
            {property.amenities?.length > 0 && (
              <section className="card rounded-4 border shadow-sm p-4">
                <h4 className="fw-bold text-brand-navy mb-3">Lifestyle &amp; Project Amenities</h4>
                <div className="row g-2">
                  {property.amenities.map((a) => (
                    <div key={a} className="col-6 col-sm-4">
                      <div className="bg-light border rounded-3 px-3 py-2 small fw-semibold d-flex align-items-center gap-2">
                        <CheckCircle2 size={15} className="text-brand-coral flex-shrink-0" />
                        <span>{a}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* RERA & Developer */}
            <div className="row g-4">
              <div className="col-12 col-md-6">
                <div className="card h-100 rounded-4 border-success border-opacity-50 bg-success bg-opacity-10 p-4">
                  <h5 className="fw-bold text-success d-flex align-items-center gap-2">
                    <ShieldCheck size={20} /> GujRERA Information
                  </h5>
                  <span className="text-uppercase text-muted fw-bold mt-2" style={{ fontSize: '11px' }}>
                    RERA Registration Number
                  </span>
                  <div className="bg-white border rounded-3 px-3 py-2 mt-1 font-monospace small fw-bold text-break">
                    {property.reraNumber || 'Registered Under GujRERA'}
                  </div>
                  <div className="mt-3 small d-grid gap-1">
                    <div><strong>Authority:</strong> Gujarat RERA</div>
                    <div><strong>Possession Target:</strong> {property.possessionDate || 'As per RERA schedule'}</div>
                    <div><strong>Total Units:</strong> {property.totalUnits || 'Verified Inventory'}</div>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="card h-100 rounded-4 border shadow-sm p-4">
                  <h5 className="fw-bold text-brand-navy d-flex align-items-center gap-2">
                    <Building2 size={20} className="text-brand-coral" /> About Developer
                  </h5>
                  <h6 className="fw-bold mt-2 mb-1">{property.developer?.name}</h6>
                  <span className="small fw-semibold text-brand-teal">
                    {property.developer?.experience} Experience • {property.developer?.completedProjects}+ Projects
                  </span>
                  <p className="small text-secondary mt-2 mb-0 lh-base">
                    {property.developer?.description ||
                      'Reputed developer in Gandhinagar known for quality construction and timely possession.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <section className="card rounded-4 border shadow-sm p-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <h4 className="fw-bold text-brand-navy mb-0">Location &amp; Connectivity Map</h4>
                <Link to={`/locations/${property.locationSlug}`} className="small fw-bold text-brand-teal text-decoration-none">
                  Explore {property.locationName} Guide →
                </Link>
              </div>
              <MapView
                lat={property.lat}
                lng={property.lng}
                zoom={14}
                markers={[
                  {
                    lat: property.lat,
                    lng: property.lng,
                    title: property.title,
                    subtitle: `${property.locationName} • ${property.priceDisplay}`
                  }
                ]}
              />
              {property.nearbyPlaces?.length > 0 && (
                <div className="row g-2 mt-3">
                  {property.nearbyPlaces.map((np, i) => (
                    <div key={i} className="col-12 col-sm-6">
                      <div className="bg-light rounded-3 px-3 py-2 small d-flex justify-content-between align-items-center">
                        <span className="fw-semibold">{np.name}</span>
                        <span className="badge bg-brand-navy text-white">{np.distance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT STICKY ENQUIRY SIDEBAR */}
          <aside className="col-12 col-lg-4">
            <div className="card rounded-4 border shadow sticky-top overflow-hidden" style={{ top: '5.5rem' }}>
              <div className="bg-brand-navy text-white p-4">
                <span className="text-uppercase fw-bold text-brand-gold-light" style={{ fontSize: '11px' }}>
                  0% Brokerage • Direct Builder Deal
                </span>
                <h5 className="fw-bold mb-0 mt-1">Enquire About {property.title}</h5>
              </div>

              <form onSubmit={handleSubmitLead} className="p-4 d-grid gap-3">
                {leadStatus.text && (
                  <div className={`alert py-2 small mb-0 ${leadStatus.type === 'success' ? 'alert-success' : 'alert-danger'}`}>
                    {leadStatus.text}
                  </div>
                )}

                <div>
                  <label className="form-label small fw-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="form-control rounded-3"
                  />
                </div>
                <div>
                  <label className="form-label small fw-semibold mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="form-control rounded-3"
                  />
                </div>
                <div>
                  <label className="form-label small fw-semibold mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="form-control rounded-3"
                  />
                </div>
                <div>
                  <label className="form-label small fw-semibold mb-1">Interested Configuration</label>
                  <select
                    value={form.preferredConfig}
                    onChange={(e) => setForm({ ...form, preferredConfig: e.target.value })}
                    className="form-select rounded-3"
                  >
                    {property.bhkOptions?.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label small fw-semibold mb-1">Message</label>
                  <textarea
                    rows={2}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Schedule site visit or request brochure..."
                    className="form-control rounded-3"
                  />
                </div>

                <div className="bg-light border rounded-3 p-3">
                  <div className="form-check form-switch d-flex justify-content-between align-items-center ps-0">
                    <label className="form-check-label small fw-semibold">Verify Phone with OTP</label>
                    <input
                      type="checkbox"
                      checked={otpEnabled}
                      onChange={(e) => setOtpEnabled(e.target.checked)}
                      className="form-check-input ms-0"
                    />
                  </div>
                  {otpEnabled && (
                    <div className="mt-2">
                      <div className="d-flex gap-2">
                        <button type="button" onClick={handleSendOtp} className="btn btn-brand-navy btn-sm rounded-3">
                          {otpSent ? 'Resend' : 'Send OTP'}
                        </button>
                        {otpSent && (
                          <input
                            type="text"
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value)}
                            placeholder="6-digit OTP"
                            className="form-control form-control-sm"
                          />
                        )}
                      </div>
                      {previewOtp && (
                        <div className="small text-warning mt-1">Demo OTP: <strong>{previewOtp}</strong></div>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn btn-brand-coral rounded-3 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <PhoneCall size={15} />
                  {sending ? 'Sending...' : 'Request Brochure & Site Visit'}
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hi, I am interested in ${property.title} (${property.locationName}) priced at ${property.priceDisplay}. Please share brochure and availability.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-success rounded-3 py-2 d-inline-flex align-items-center justify-content-center gap-2 fw-bold"
                >
                  <MessageCircle size={16} /> WhatsApp Project Expert
                </a>
              </form>
            </div>
          </aside>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="mt-5 pt-5 border-top">
            <h3 className="fw-bold text-brand-navy mb-4">More Projects in {property.locationName}</h3>
            <div className="row g-4">
              {related.map((p) => (
                <div key={p._id} className="col-12 col-md-4">
                  <PropertyCard property={p} onEnquire={onEnquire} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.92)', zIndex: 1080 }}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="btn btn-dark rounded-circle position-absolute top-0 end-0 m-4 p-2"
          >
            <X size={24} />
          </button>
          <div className="container text-center">
            <img
              src={gallery[activeImage]}
              alt={property.title}
              className="img-fluid rounded-3"
              style={{ maxHeight: '75vh' }}
            />
            <div className="d-flex justify-content-center gap-2 overflow-auto mt-3">
              {gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className="p-0 border-2 rounded-2 overflow-hidden"
                  style={{
                    width: '80px',
                    height: '56px',
                    borderColor: activeImage === i ? '#EB6753' : 'transparent',
                    opacity: activeImage === i ? 1 : 0.6
                  }}
                >
                  <img src={img} alt="" className="w-100 h-100 object-fit-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
