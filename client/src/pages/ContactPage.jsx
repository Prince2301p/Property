import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2 } from 'lucide-react';
import api, { buildWhatsAppUrl, CONTACT_EMAIL, PHONE_DISPLAY } from '../lib/api';
import MapView from '../components/MapView';
import SeoHead from '../components/SeoHead';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', locationInterest: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      await api.post('/leads', { ...form, source: 'Contact Form' });
      setSent(true);
      setForm({ name: '', phone: '', email: '', locationInterest: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not send message');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container py-5">
      <SeoHead
        title="Contact Us | Sargasan & GIFT City Offices | Property"
        description="Contact Property at our Sargasan Main Branch or GIFT City Branch on +91 98240 74454."
      />

      <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
        <span className="text-uppercase fw-bold text-brand-coral small">Visit or Call Our Advisory Desk</span>
        <h1 className="fw-bold text-brand-navy mt-1 mb-2">Contact Us</h1>
        <p className="text-muted small mb-0">
          Speak directly with our zero-brokerage advisors or drop by either of our Gandhinagar offices.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-6 d-grid gap-3">
          <div className="row g-3">
            <div className="col-12 col-sm-6">
              <div className="card h-100 rounded-4 border shadow-sm p-4">
                <h6 className="fw-bold text-brand-navy d-flex align-items-center gap-2">
                  <MapPin size={17} className="text-brand-coral" /> Sargasan Main Branch
                </h6>
                <p className="small text-muted mb-0">
                  414, Pramukh Square, Above D-Mart, Sargasan, Gandhinagar, Gujarat 382421
                </p>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="card h-100 rounded-4 border shadow-sm p-4">
                <h6 className="fw-bold text-brand-navy d-flex align-items-center gap-2">
                  <MapPin size={17} className="text-brand-coral" /> GIFT City Branch
                </h6>
                <p className="small text-muted mb-0">
                  Vinayak Courtyard - Office 303, Opp. PDEU Metro Station, Raysan - GIFT City Road, Gandhinagar 382007
                </p>
              </div>
            </div>
          </div>

          <div className="card rounded-4 border shadow-sm p-4">
            <div className="row g-3 small">
              <div className="col-12 col-sm-4 d-flex align-items-center gap-2">
                <Phone size={16} className="text-brand-coral flex-shrink-0" />
                <div>
                  <span className="text-muted d-block">Phone</span>
                  <a href="tel:+919824074454" className="fw-bold text-brand-navy text-decoration-none">{PHONE_DISPLAY}</a>
                </div>
              </div>
              <div className="col-12 col-sm-4 d-flex align-items-center gap-2">
                <Mail size={16} className="text-brand-coral flex-shrink-0" />
                <div>
                  <span className="text-muted d-block">Email</span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="fw-bold text-brand-navy text-decoration-none text-break">
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
              <div className="col-12 col-sm-4 d-flex align-items-center gap-2">
                <Clock size={16} className="text-brand-coral flex-shrink-0" />
                <div>
                  <span className="text-muted d-block">Hours</span>
                  <strong className="text-brand-navy">10 AM - 7:30 PM</strong>
                </div>
              </div>
            </div>
          </div>

          <MapView
            lat={23.178}
            lng={72.638}
            zoom={12}
            height="300px"
            markers={[
              {
                lat: 23.1925,
                lng: 72.6184,
                title: 'Main Branch — Pramukh Square, Sargasan',
                subtitle: '414, Above D-Mart, Sargasan'
              },
              {
                lat: 23.1639,
                lng: 72.6591,
                title: 'GIFT City Branch — Vinayak Courtyard',
                subtitle: 'Office 303, Opp. PDEU Metro Station'
              }
            ]}
          />
        </div>

        <div className="col-12 col-lg-6">
          <div className="card rounded-4 border shadow-sm p-4 p-sm-5 h-100">
            <h4 className="fw-bold text-brand-navy mb-1">Send Us a Message</h4>
            <p className="small text-muted mb-4">Our advisor responds within 15 minutes during business hours.</p>

            {sent ? (
              <div className="alert alert-success rounded-4 p-4 text-center">
                <CheckCircle2 size={36} className="mx-auto mb-2" />
                <h5 className="fw-bold">Message Sent Successfully!</h5>
                <p className="small mb-3">
                  We have also emailed your confirmation and alerted our Gandhinagar advisory team.
                </p>
                <button onClick={() => setSent(false)} className="btn btn-brand-navy btn-sm rounded-3">
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="row g-3">
                {error && (
                  <div className="col-12">
                    <div className="alert alert-danger py-2 small mb-0">{error}</div>
                  </div>
                )}
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="form-control rounded-3"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="form-control rounded-3"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="form-control rounded-3"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Area of Interest</label>
                  <select
                    value={form.locationInterest}
                    onChange={(e) => setForm({ ...form, locationInterest: e.target.value })}
                    className="form-select rounded-3"
                  >
                    <option value="">All Gandhinagar</option>
                    <option value="Sargasan">Sargasan</option>
                    <option value="Kudasan">Kudasan</option>
                    <option value="Raysan">Raysan</option>
                    <option value="GIFT City">GIFT City</option>
                    <option value="Randesan">Randesan</option>
                    <option value="Koba">Koba</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your budget, preferred configuration, or query..."
                    className="form-control rounded-3"
                  />
                </div>
                <div className="col-12 d-flex flex-column flex-sm-row gap-2 mt-3">
                  <button type="submit" disabled={sending} className="btn btn-brand-navy flex-grow-1 rounded-3 py-2">
                    {sending ? 'Submitting...' : 'Submit Message'}
                  </button>
                  <a
                    href={buildWhatsAppUrl('Hi Property team, I have a question regarding properties.')}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-success rounded-3 px-4 py-2 d-inline-flex align-items-center justify-content-center gap-2 fw-bold"
                  >
                    <MessageCircle size={16} /> WhatsApp Now
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
