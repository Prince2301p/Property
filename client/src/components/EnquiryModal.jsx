import { useEffect, useState } from 'react';
import { X, PhoneCall, ShieldCheck, CheckCircle2, MessageCircle } from 'lucide-react';
import api, { buildWhatsAppUrl } from '../lib/api';

export default function EnquiryModal({
  isOpen,
  onClose,
  property = null,
  source = 'Request Callback',
  defaultLocation = ''
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    preferredConfig: property?.bhkOptions?.[0] || '',
    budget: '',
    locationInterest: property?.locationName || defaultLocation || '',
    message: ''
  });
  const [useOtp, setUseOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [previewOtp, setPreviewOtp] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: '',
        phone: '',
        email: '',
        preferredConfig: property?.bhkOptions?.[0] || '',
        budget: '',
        locationInterest: property?.locationName || defaultLocation || '',
        message: ''
      });
      setUseOtp(false);
      setOtpSent(false);
      setOtpCode('');
      setPreviewOtp('');
      setOtpVerified(false);
      setError('');
      setSuccess(false);
    }
  }, [isOpen, property?._id, property?.locationName, defaultLocation]);

  if (!isOpen) return null;

  const handleSendOtp = async () => {
    if (!form.phone.trim()) {
      setError('Enter your phone number first to receive an OTP.');
      return;
    }
    setError('');
    try {
      const { data } = await api.post('/auth/otp/send', { identifier: form.phone.trim() });
      setOtpSent(true);
      if (data.previewOtp) setPreviewOtp(data.previewOtp);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not send OTP');
    }
  };

  const handleVerifyOtp = async () => {
    setError('');
    try {
      await api.post('/auth/otp/verify', { identifier: form.phone.trim(), code: otpCode.trim() });
      setOtpVerified(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP code');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.post('/leads', {
        ...form,
        source,
        propertyId: property?._id || null,
        propertyTitle: property?.title || '',
        otpCode: useOtp && otpCode ? otpCode : undefined
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal d-block show"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1070 }}
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
          <div className="modal-header bg-brand-navy text-white border-0 px-4 py-3">
            <div>
              <span className="badge bg-warning bg-opacity-25 text-brand-gold-light text-uppercase mb-1">
                Zero Brokerage Advisory
              </span>
              <h5 className="modal-title fw-bold mb-0">
                {property ? `Enquire: ${property.title}` : source}
              </h5>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-sm text-white opacity-75 ms-auto"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          <div className="modal-body p-4">
            {success ? (
              <div className="text-center py-4">
                <div
                  className="mx-auto d-flex align-items-center justify-content-center rounded-circle bg-success bg-opacity-10 text-success"
                  style={{ width: '60px', height: '60px' }}
                >
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="fw-bold mt-3">Request Received!</h4>
                <p className="small text-muted">
                  Thank you, <strong>{form.name}</strong>. Our senior advisor will call you shortly on{' '}
                  <strong>{form.phone}</strong>.
                </p>
                <div className="d-flex flex-column flex-sm-row justify-content-center gap-2 mt-4">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi, I just submitted an enquiry on Property${
                        property ? ` for ${property.title}` : ''
                      }. Name: ${form.name}, Phone: ${form.phone}`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-success rounded-3 d-inline-flex align-items-center justify-content-center gap-2 fw-bold"
                  >
                    <MessageCircle size={16} /> Chat on WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setSuccess(false);
                      onClose();
                    }}
                    className="btn btn-outline-secondary rounded-3 fw-semibold"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="row g-3">
                {error && (
                  <div className="col-12">
                    <div className="alert alert-danger py-2 small mb-0">{error}</div>
                  </div>
                )}

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="form-control rounded-3"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="form-control rounded-3"
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="form-control rounded-3"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Preferred Area</label>
                  <select
                    value={form.locationInterest}
                    onChange={(e) => setForm({ ...form, locationInterest: e.target.value })}
                    className="form-select rounded-3"
                  >
                    <option value="">Any Gandhinagar Area</option>
                    <option value="Sargasan">Sargasan</option>
                    <option value="Kudasan">Kudasan</option>
                    <option value="Raysan">Raysan</option>
                    <option value="GIFT City">GIFT City</option>
                    <option value="Randesan">Randesan</option>
                    <option value="Koba">Koba</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Configuration</label>
                  <select
                    value={form.preferredConfig}
                    onChange={(e) => setForm({ ...form, preferredConfig: e.target.value })}
                    className="form-select rounded-3"
                  >
                    <option value="">Select Configuration</option>
                    <option value="2 BHK">2 BHK</option>
                    <option value="3 BHK">3 BHK</option>
                    <option value="4 BHK">4 BHK</option>
                    <option value="5 BHK / Penthouse">5 BHK / Penthouse</option>
                    <option value="Villa / Bungalow">Villa / Bungalow</option>
                    <option value="Commercial Office / Shop">Commercial Office / Shop</option>
                    <option value="Residential Plot">Residential Plot</option>
                  </select>
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold mb-1">Budget Range</label>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="form-select rounded-3"
                  >
                    <option value="">Select Budget</option>
                    <option value="Under ₹75 Lakh">Under ₹75 Lakh</option>
                    <option value="₹75 Lakh - ₹1.25 Cr">₹75 Lakh - ₹1.25 Cr</option>
                    <option value="₹1.25 Cr - ₹2.00 Cr">₹1.25 Cr - ₹2.00 Cr</option>
                    <option value="₹2.00 Cr - ₹4.00 Cr">₹2.00 Cr - ₹4.00 Cr</option>
                    <option value="₹4.00 Cr+">₹4.00 Cr+</option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label small fw-semibold mb-1">Message / Site Visit Preference</label>
                  <textarea
                    rows={2}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share preferred visit date, floor preference, or loan queries..."
                    className="form-control rounded-3"
                  />
                </div>

                <div className="col-12">
                  <div className="bg-light border rounded-3 p-3">
                    <div className="form-check form-switch d-flex justify-content-between align-items-center ps-0">
                      <label className="form-check-label small fw-semibold d-flex align-items-center gap-2">
                        <ShieldCheck size={16} className="text-brand-teal" />
                        Verify Phone via 6-digit OTP
                      </label>
                      <input
                        type="checkbox"
                        checked={useOtp}
                        onChange={(e) => setUseOtp(e.target.checked)}
                        className="form-check-input ms-0"
                      />
                    </div>

                    {useOtp && (
                      <div className="mt-2">
                        <div className="d-flex flex-wrap gap-2">
                          <button type="button" onClick={handleSendOtp} className="btn btn-brand-navy btn-sm rounded-3">
                            {otpSent ? 'Resend OTP' : 'Send OTP'}
                          </button>
                          {otpSent && (
                            <>
                              <input
                                type="text"
                                value={otpCode}
                                onChange={(e) => setOtpCode(e.target.value)}
                                placeholder="6-digit OTP"
                                className="form-control form-control-sm"
                                style={{ width: '130px' }}
                              />
                              <button type="button" onClick={handleVerifyOtp} className="btn btn-success btn-sm rounded-3">
                                {otpVerified ? 'Verified ✓' : 'Verify'}
                              </button>
                            </>
                          )}
                        </div>
                        {previewOtp && (
                          <div className="alert alert-warning py-1 px-2 mt-2 mb-0 small">
                            Demo OTP Preview: <strong>{previewOtp}</strong>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-brand-navy w-100 rounded-3 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    <PhoneCall size={16} className="text-brand-gold" />
                    {submitting ? 'Submitting...' : 'Get Instant Callback & Brochure'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
