import SeoHead from '../components/SeoHead';

export function PrivacyPolicyPage() {
  return (
    <div className="container py-5" style={{ maxWidth: '880px' }}>
      <SeoHead title="Privacy Policy | Property" />
      <div className="card rounded-4 border shadow-sm p-4 p-sm-5 d-grid gap-3 small text-secondary lh-lg">
        <h1 className="fw-bold text-brand-navy mb-0">Privacy Policy</h1>
        <p className="text-muted mb-0">Last updated: December 2026 • Property</p>
        <p className="mb-0">
          Property respects your privacy and is committed to protecting personal information you share when exploring properties, submitting enquiry or callback forms, or verifying your phone number via OTP.
        </p>
        <h5 className="fw-bold text-brand-navy mt-2 mb-0">1. Information We Collect</h5>
        <p className="mb-0">
          We collect contact details you voluntarily submit (name, phone number, email address, budget, and preferred locality) along with standard analytics data to improve search relevance.
        </p>
        <h5 className="fw-bold text-brand-navy mt-2 mb-0">2. How We Use Information</h5>
        <p className="mb-0">
          Your information is used strictly to share requested brochures, schedule site visits, facilitate zero-brokerage builder introductions, and send optional OTP or email confirmations. We never sell user contact lists to third-party telemarketers.
        </p>
        <h5 className="fw-bold text-brand-navy mt-2 mb-0">3. Data Security &amp; Contact</h5>
        <p className="mb-0">
          For data access or deletion requests, email <strong>info@property.com</strong> or call <strong>+91 98240 74454</strong>.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="container py-5" style={{ maxWidth: '880px' }}>
      <SeoHead title="Terms & Conditions | Property" />
      <div className="card rounded-4 border shadow-sm p-4 p-sm-5 d-grid gap-3 small text-secondary lh-lg">
        <h1 className="fw-bold text-brand-navy mb-0">Terms &amp; Conditions</h1>
        <p className="text-muted mb-0">Last updated: December 2026 • Property</p>
        <p className="mb-0">
          By accessing Property, you agree to the following terms governing property listings, project information, and advisory services.
        </p>
        <h5 className="fw-bold text-brand-navy mt-2 mb-0">1. RERA &amp; Project Information Disclaimer</h5>
        <p className="mb-0">
          Floor plans, indicative pricing, carpet areas, and possession dates displayed on this portal are sourced from respective developers and GujRERA filings. Final specifications and allotment terms are governed by the executed Agreement for Sale with the developer.
        </p>
        <h5 className="fw-bold text-brand-navy mt-2 mb-0">2. Zero Brokerage Policy</h5>
        <p className="mb-0">
          Zero buyer brokerage applies to all primary developer-listed residential and commercial projects featured on Property.
        </p>
        <h5 className="fw-bold text-brand-navy mt-2 mb-0">3. Jurisdiction</h5>
        <p className="mb-0">
          All disputes arising from the use of this platform are subject to the jurisdiction of courts in Gandhinagar, Gujarat, India.
        </p>
      </div>
    </div>
  );
}
