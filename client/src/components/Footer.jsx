import { Link } from 'react-router-dom';
import { Building2, MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { CONTACT_EMAIL, PHONE_DISPLAY } from '../lib/api';

export default function Footer() {
  const locations = ['Sargasan', 'Kudasan', 'Raysan', 'GIFT City', 'Randesan', 'Koba'];

  return (
    <footer className="bg-brand-navy text-light pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4 pb-5 border-bottom border-secondary border-opacity-25">
          {/* Brand */}
          <div className="col-12 col-md-6 col-lg-3">
            <Link to="/" className="d-flex align-items-center gap-2 text-white text-decoration-none">
              <div
                className="d-flex align-items-center justify-content-center rounded-3 bg-white bg-opacity-10 text-brand-gold"
                style={{ width: '40px', height: '40px' }}
              >
                <Building2 size={22} />
              </div>
              <div className="lh-1">
                <span className="d-block fs-5 fw-bold">
                  Pro<span className="text-brand-gold">perty</span>
                </span>
                <span
                  className="d-block text-uppercase text-white-50 mt-1"
                  style={{ fontSize: '10px', letterSpacing: '0.14em' }}
                >
                  Zero Brokerage Advisory
                </span>
              </div>
            </Link>
            <p className="mt-3 small text-white-50 lh-base">
              Property is Gandhinagar’s trusted zero-brokerage real estate advisory &amp; listing portal, helping families &amp; investors find RERA-verified homes and commercial spaces.
            </p>
            <div className="d-flex gap-2 mt-3">
              {[
                { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' }
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="d-inline-flex align-items-center justify-content-center rounded-3 bg-white bg-opacity-10 text-white"
                  style={{ width: '36px', height: '36px' }}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-6 col-lg-3">
            <h6 className="text-uppercase fw-bold text-white small mb-3">Quick Links</h6>
            <ul className="list-unstyled small d-grid gap-2">
              <li><Link to="/properties" className="text-white-50 text-decoration-none">All Properties &amp; Projects</Link></li>
              <li><Link to="/properties?category=Residential" className="text-white-50 text-decoration-none">Residential Flats &amp; Villas</Link></li>
              <li><Link to="/properties?category=Commercial" className="text-white-50 text-decoration-none">Commercial Shops &amp; Offices</Link></li>
              <li><Link to="/compare" className="text-white-50 text-decoration-none">Compare Projects</Link></li>
              <li><Link to="/services" className="text-white-50 text-decoration-none">Our Services</Link></li>
              <li><Link to="/blog" className="text-white-50 text-decoration-none">Real Estate Blog</Link></li>
              <li><Link to="/about" className="text-white-50 text-decoration-none">About Us</Link></li>
            </ul>
          </div>

          {/* Popular Locations */}
          <div className="col-6 col-md-6 col-lg-3">
            <h6 className="text-uppercase fw-bold text-white small mb-3">Popular Localities</h6>
            <ul className="list-unstyled small d-grid gap-2">
              {locations.map((loc) => (
                <li key={loc}>
                  <Link
                    to={`/locations/${loc.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-white-50 text-decoration-none"
                  >
                    Properties in {loc}
                  </Link>
                </li>
              ))}
              <li>
                <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="text-white-50 text-decoration-none">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>

          {/* Offices */}
          <div className="col-12 col-md-6 col-lg-3">
            <h6 className="text-uppercase fw-bold text-white small mb-3">Our Offices</h6>
            <div className="small d-grid gap-3">
              <div className="d-flex align-items-start gap-2">
                <MapPin size={16} className="text-brand-gold flex-shrink-0 mt-1" />
                <div>
                  <strong className="text-white d-block">Main Branch (Sargasan)</strong>
                  <span className="text-white-50" style={{ fontSize: '12px' }}>
                    414, Pramukh Square, Above D-Mart, Sargasan, Gandhinagar 382421
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-start gap-2">
                <MapPin size={16} className="text-brand-gold flex-shrink-0 mt-1" />
                <div>
                  <strong className="text-white d-block">GIFT City Branch</strong>
                  <span className="text-white-50" style={{ fontSize: '12px' }}>
                    Vinayak Courtyard - Office 303, Opp. PDEU Metro Station, Raysan - GIFT City Road, Gandhinagar 382007
                  </span>
                </div>
              </div>
              <div className="d-grid gap-1">
                <a href="tel:+919824074454" className="text-white-50 text-decoration-none d-inline-flex align-items-center gap-2">
                  <Phone size={15} className="text-brand-gold" /> {PHONE_DISPLAY}
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-white-50 text-decoration-none d-inline-flex align-items-center gap-2">
                  <Mail size={15} className="text-brand-gold" /> {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 small text-white-50">
          <p className="mb-0">© {new Date().getFullYear()} Property. All rights reserved.</p>
          <div className="d-flex gap-4">
            <Link to="/privacy-policy" className="text-white-50 text-decoration-none">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="text-white-50 text-decoration-none">Terms &amp; Conditions</Link>
            <Link to="/contact" className="text-white-50 text-decoration-none">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
