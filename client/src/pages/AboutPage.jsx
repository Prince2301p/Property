import { Award, Building2, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function AboutPage({ onEnquire }) {
  return (
    <div className="pb-5">
      <SeoHead
        title="About Us | Property"
        description="Learn how Property delivers verified listings, transparent pricing, and zero-brokerage real estate advisory across Gandhinagar and GIFT City."
      />

      <section className="bg-brand-navy text-white py-5 text-center">
        <div className="container py-3" style={{ maxWidth: '850px' }}>
          <span className="text-uppercase fw-bold text-brand-gold small">Our Story &amp; Legacy Since 2002</span>
          <h1 className="fw-bold mt-2 mb-3">Transforming Real Estate in Gandhinagar &amp; GIFT City</h1>
          <p className="text-white-50 mb-0 lh-base">
            Built on over two decades of real estate &amp; construction excellence since 2002, <strong>Property</strong> brings verified listings, transparent pricing, and 0% buyer brokerage under one modern digital roof.
          </p>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-5 align-items-center">
          <div className="col-12 col-lg-6">
            <h2 className="fw-bold text-brand-navy mb-3">22+ Years of Local Mastery, Zero Brokerage Transparency</h2>
            <p className="text-secondary lh-base">
              Buying a home or investing in commercial real estate in Gandhinagar shouldn’t involve opaque pricing, unverified promises, or hefty brokerage fees. Our advisors sit across two dedicated offices in <strong>Sargasan</strong> and <strong>GIFT City Road (Raysan)</strong> to guide families, corporate executives, and NRIs through every step.
            </p>
            <div className="d-grid gap-2 mt-4">
              {[
                'Direct developer tie-ups across 50+ GujRERA registered schemes',
                'Zero brokerage for primary residential & commercial buyers',
                'In-house home loan, title verification & registration support',
                'Dedicated GIFT City IFSC & DTA commercial investment desk'
              ].map((point) => (
                <div key={point} className="small fw-semibold d-flex align-items-center gap-2">
                  <CheckCircle2 size={18} className="text-success flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <button onClick={() => onEnquire(null)} className="btn btn-brand-navy rounded-3 px-4 py-2 mt-4">
              Connect With Our Advisory Team
            </button>
          </div>

          <div className="col-12 col-lg-6">
            <div className="row g-3">
              {[
                { icon: Award, value: '2002', label: 'Trusted Legacy Since' },
                { icon: Building2, value: '50+', label: 'RERA Verified Projects' },
                { icon: Users, value: '4,500+', label: 'Families & Investors Served' },
                { icon: ShieldCheck, value: '0%', label: 'Buyer Brokerage Fee' }
              ].map((card) => (
                <div key={card.label} className="col-6">
                  <div className="card h-100 rounded-4 border shadow-sm p-4">
                    <card.icon size={28} className="text-brand-coral mb-2" />
                    <div className="fs-2 fw-bold text-brand-navy">{card.value}</div>
                    <div className="small fw-semibold text-muted">{card.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
