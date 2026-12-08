import { Building2, Compass, FileCheck2, Globe2, Landmark, TrendingUp, PhoneCall } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function ServicesPage({ onEnquire }) {
  const services = [
    {
      icon: Building2,
      title: 'Zero-Brokerage Home Buying',
      desc: 'Explore verified 2, 3, 4 & 5 BHK apartments, penthouses, and bungalows with direct developer allotment and zero buyer commission.'
    },
    {
      icon: TrendingUp,
      title: 'GIFT City & Commercial Advisory',
      desc: 'ROI-focused commercial investment guidance for Grade-A offices, pre-leased assets, and retail showrooms across GIFT City & Sargasan.'
    },
    {
      icon: FileCheck2,
      title: 'GujRERA, Legal & Home Loan Desk',
      desc: 'Complete title & NA/NOC checks, GujRERA verification, stamp duty guidance, and fast-track home loan sanctions with leading banks.'
    },
    {
      icon: Compass,
      title: 'Chauffeured Site Visits & Vastu Consulting',
      desc: 'Curated multi-project site tours across Sargasan, Kudasan, Raysan & GIFT City along with Vastu-compliant unit shortlisting.'
    },
    {
      icon: Globe2,
      title: 'NRI Real Estate Concierge',
      desc: 'Live video tours, Power of Attorney documentation, FEMA compliance, and portfolio management for NRIs investing in Gandhinagar.'
    },
    {
      icon: Landmark,
      title: 'Land & Plotting Investments',
      desc: 'Clear-title NA residential villa plots and commercial land parcels along high-growth corridors near GIFT City and S.G. Highway.'
    }
  ];

  return (
    <div className="container py-5">
      <SeoHead
        title="Our Real Estate Services | Property"
        description="Zero-brokerage property buying, GIFT City commercial investment advisory, legal/RERA support, home loans, and NRI concierge services."
      />

      <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
        <span className="text-uppercase fw-bold text-brand-coral small">End-to-End Real Estate Advisory</span>
        <h1 className="fw-bold text-brand-navy mt-1 mb-2">Our Services</h1>
        <p className="text-muted small mb-0">
          From shortlisting projects to key handover and rental management—everything under one trusted roof.
        </p>
      </div>

      <div className="row g-4">
        {services.map((s) => (
          <div key={s.title} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 rounded-4 border shadow-sm p-4">
              <div
                className="d-flex align-items-center justify-content-center rounded-3 bg-brand-navy text-brand-gold mb-3"
                style={{ width: '48px', height: '48px' }}
              >
                <s.icon size={22} />
              </div>
              <h5 className="fw-bold text-brand-navy">{s.title}</h5>
              <p className="small text-secondary mb-0 lh-base">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card rounded-4 bg-brand-navy text-white p-4 p-md-5 mt-5 border-0 shadow">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <h3 className="fw-bold mb-1">Ready to Tour Top Gandhinagar Projects?</h3>
            <p className="small text-white-50 mb-0">
              Schedule a complimentary consultation at our Sargasan or GIFT City branch today.
            </p>
          </div>
          <button
            onClick={() => onEnquire(null)}
            className="btn btn-brand-coral rounded-3 px-4 py-2 d-inline-flex align-items-center gap-2 flex-shrink-0"
          >
            <PhoneCall size={16} /> Book Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
