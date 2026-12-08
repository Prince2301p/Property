import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Star,
  CheckCircle2,
  PhoneCall,
  TrendingUp
} from 'lucide-react';
import api from '../lib/api';
import PropertyCard from '../components/PropertyCard';
import SeoHead from '../components/SeoHead';
import { Reveal } from '../components/ScrollEffects';

const HERO_SLIDES = [
  {
    bigNumber: '21',
    bigUnit: 'STOREYS',
    projectTitle: 'Shreeya Amazia',
    scriptAccent: 'sky living',
    subtitle: '3, 4 & 5 BHK PREMIUM APARTMENTS @ SARGASAN, GANDHINAGAR',
    slug: '/projects/shreeya-amazia-sargasan',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85',
    badge: 'Sargasan • SG Highway'
  },
  {
    bigNumber: '60K',
    bigUnit: 'SQ.FT. GREENS',
    projectTitle: 'Vinayak Saral Courtyard',
    scriptAccent: 'resort living',
    subtitle: '2 & 3 BHK COURTYARD HOMES @ RAYSAN, OPP. PDEU METRO',
    slug: '/projects/vinayak-saral-courtyard-raysan',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
    badge: 'Raysan • GIFT City Road'
  },
  {
    bigNumber: '32',
    bigUnit: 'STOREYS',
    projectTitle: 'Shivalik Curv',
    scriptAccent: 'future ready',
    subtitle: 'GRADE-A CORPORATE OFFICES @ GIFT CITY, GANDHINAGAR',
    slug: '/projects/shivalik-curv-gift-city',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
    badge: 'GIFT City • IFSC & DTA'
  }
];

export default function HomePage({ onEnquire }) {
  const navigate = useNavigate();

  // Hero carousel
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState('next');
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  // Search widget state
  const [searchLocation, setSearchLocation] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [searchBudget, setSearchBudget] = useState('');
  const [searchStatus, setSearchStatus] = useState('');
  const [searchBhk, setSearchBhk] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Data state
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [latestProperties, setLatestProperties] = useState([]);
  const [latestFilter, setLatestFilter] = useState('All');
  const [locations, setLocations] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [openFaq, setOpenFaq] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isHeroPaused) return;
    const timer = setInterval(() => {
      setSlideDir('next');
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isHeroPaused, slideIdx]);

  const goToSlide = (nextIndex, dir = 'next') => {
    setSlideDir(dir);
    setSlideIdx(nextIndex);
  };

  useEffect(() => {
    Promise.all([
      api.get('/properties?featured=true&limit=6'),
      api.get('/properties?sort=newest&limit=6'),
      api.get('/locations'),
      api.get('/content/testimonials'),
      api.get('/content/faqs'),
      api.get('/blogs')
    ])
      .then(([featRes, latestRes, locRes, testRes, faqRes, blogRes]) => {
        setFeaturedProperties(featRes.data.items || []);
        setLatestProperties(latestRes.data.items || []);
        setLocations(locRes.data || []);
        setTestimonials(testRes.data || []);
        setFaqs(faqRes.data || []);
        setBlogs((blogRes.data || []).slice(0, 3));
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCategory) params.set('category', searchCategory);
    if (searchLocation) params.set('location', searchLocation);
    if (searchBhk) params.set('bhk', searchBhk);
    if (searchStatus) params.set('status', searchStatus);
    if (searchKeyword.trim()) params.set('search', searchKeyword.trim());
    if (searchBudget) {
      const [min, max] = searchBudget.split('-');
      if (min) params.set('minBudget', min);
      if (max) params.set('maxBudget', max);
    }
    navigate(`/properties?${params.toString()}`);
  };

  const activeSlide = HERO_SLIDES[slideIdx];
  const filteredLatest =
    latestFilter === 'All'
      ? latestProperties
      : latestProperties.filter((p) => p.category === latestFilter);

  return (
    <div className="bg-white">
      <SeoHead
        title="Property | Zero Brokerage Homes & Commercial Real Estate"
        description="Discover RERA-verified 2, 3, 4 & 5 BHK flats, villas, commercial offices, and plots across Sargasan, Kudasan, Raysan, GIFT City, Randesan & Koba with Zero Brokerage."
      />

      {/* 1. ARCHITECTURAL FULL-BLEED HERO BANNER */}
      <section
        onMouseEnter={() => setIsHeroPaused(true)}
        onMouseLeave={() => setIsHeroPaused(false)}
        className="position-relative overflow-hidden text-white"
        style={{ backgroundColor: '#262E59', paddingTop: '6.5rem', paddingBottom: '4.75rem' }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.projectTitle}
            src={slide.image}
            alt=""
            aria-hidden="true"
            className={`position-absolute top-0 start-0 w-100 h-100 object-fit-cover ${
              slideIdx === idx ? 'animate-ken-burns' : ''
            }`}
            style={{
              opacity: slideIdx === idx ? 0.32 : 0,
              transition: 'opacity 1s ease-in-out'
            }}
          />
        ))}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background: 'linear-gradient(90deg, rgba(33,41,84,0.95) 0%, rgba(44,53,102,0.8) 50%, rgba(22,35,68,0.95) 100%)'
          }}
        />

        <div className="container position-relative" style={{ zIndex: 5 }}>
          <div key={slideIdx} className="row align-items-center g-4" style={{ minHeight: '280px' }}>
            {/* Left Tower Preview Card (desktop) */}
            <div
              className={`col-lg-4 d-none d-lg-flex justify-content-center ${
                slideDir === 'prev' ? 'animate-hero-left' : 'animate-hero-right'
              }`}
            >
              <Link
                to={activeSlide.slug}
                className="position-relative rounded-4 overflow-hidden shadow-lg border border-white border-opacity-25 text-decoration-none"
                style={{ width: '250px', height: '275px' }}
              >
                <img
                  src={activeSlide.image}
                  alt={activeSlide.projectTitle}
                  className="w-100 h-100 object-fit-cover"
                />
                <div
                  className="position-absolute bottom-0 start-0 end-0 p-3"
                  style={{ background: 'linear-gradient(to top, rgba(2,6,23,0.9), transparent)' }}
                >
                  <span className="text-uppercase fw-bold text-brand-gold-light" style={{ fontSize: '10px', letterSpacing: '0.14em' }}>
                    {activeSlide.badge}
                  </span>
                </div>
              </Link>
            </div>

            {/* Center/Right Editorial Typography */}
            <div className="col-12 col-lg-8">
              <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-4">
                <div className="flex-shrink-0 animate-hero-num">
                  <span className="d-block fw-light lh-1 text-white" style={{ fontSize: 'clamp(3.25rem, 6vw, 5.5rem)' }}>
                    {activeSlide.bigNumber}
                  </span>
                  <span
                    className="d-block text-uppercase fw-bold text-white-50 mt-1"
                    style={{ fontSize: '12px', letterSpacing: '0.26em' }}
                  >
                    {activeSlide.bigUnit}
                  </span>
                </div>

                <div
                  className="animate-hero-copy ps-sm-4"
                  style={{ borderLeft: '1px solid rgba(255,255,255,0.22)' }}
                >
                  <div className="d-flex flex-wrap align-items-baseline gap-3">
                    <span
                      className="text-uppercase fw-bold text-white-50"
                      style={{ fontSize: '12px', letterSpacing: '0.2em' }}
                    >
                      {activeSlide.projectTitle}
                    </span>
                    <span className="font-serif-editorial fst-italic text-white fs-1 fw-semibold">
                      {activeSlide.scriptAccent}
                    </span>
                  </div>

                  <p
                    className="mt-2 mb-0 text-uppercase fw-semibold text-white"
                    style={{ fontSize: '13px', letterSpacing: '0.14em', maxWidth: '540px' }}
                  >
                    {activeSlide.subtitle}
                  </p>

                  <div className="mt-4 d-flex flex-wrap align-items-center gap-3">
                    <Link
                      to={activeSlide.slug}
                      className="btn btn-outline-light rounded-0 px-4 py-2 text-uppercase fw-bold"
                      style={{ fontSize: '11px', letterSpacing: '0.2em' }}
                    >
                      Learn More
                    </Link>

                    <button
                      type="button"
                      onClick={() => onEnquire(null)}
                      className="btn btn-link text-white text-decoration-underline small fw-semibold p-0"
                    >
                      Request Brochure
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Dots Indicator */}
          <div className="mt-3 d-flex align-items-center gap-2">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.projectTitle}
                onClick={() => goToSlide(i, i < slideIdx ? 'prev' : 'next')}
                aria-label={`Slide ${i + 1}`}
                className="border-0 p-0 position-relative rounded-pill overflow-hidden"
                style={{
                  height: '6px',
                  width: slideIdx === i ? '40px' : '10px',
                  backgroundColor: slideIdx === i ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.4)',
                  transition: 'width 0.3s ease'
                }}
              >
                {slideIdx === i && (
                  <span
                    key={`prog-${slideIdx}-${isHeroPaused}`}
                    className={`position-absolute top-0 start-0 w-100 h-100 bg-brand-coral rounded-pill ${
                      isHeroPaused ? '' : 'animate-slide-progress'
                    }`}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FLOATING OVERLAPPING SEARCH BAR (Bootstrap Grid) */}
      <section className="container">
        <div className="bg-white p-3 p-md-4 hero-search-card mx-auto" style={{ maxWidth: '1120px' }}>
          <form onSubmit={handleSearch}>
            <div className="row g-2 g-md-3 align-items-center">
              <div className="col-12 col-sm-6 col-lg-3">
                <select
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  aria-label="Location"
                  className="form-select py-2 rounded-3"
                >
                  <option value="">Location</option>
                  <option value="sargasan">Sargasan</option>
                  <option value="kudasan">Kudasan</option>
                  <option value="raysan">Raysan</option>
                  <option value="gift-city">GIFT City</option>
                  <option value="randesan">Randesan</option>
                  <option value="koba">Koba</option>
                </select>
              </div>

              <div className="col-12 col-sm-6 col-lg-2">
                <select
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  aria-label="Property Type"
                  className="form-select py-2 rounded-3"
                >
                  <option value="">Property Type</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Plot">NA Plots</option>
                </select>
              </div>

              <div className="col-12 col-sm-6 col-lg-2">
                <select
                  value={searchBudget}
                  onChange={(e) => setSearchBudget(e.target.value)}
                  aria-label="Price"
                  className="form-select py-2 rounded-3"
                >
                  <option value="">Price</option>
                  <option value="0-75">Under ₹75 Lakh</option>
                  <option value="75-150">₹75L – ₹1.5 Cr</option>
                  <option value="150-300">₹1.5 Cr – ₹3 Cr</option>
                  <option value="300-2000">₹3 Cr+</option>
                </select>
              </div>

              <div className="col-12 col-sm-6 col-lg-2">
                <select
                  value={searchStatus}
                  onChange={(e) => setSearchStatus(e.target.value)}
                  aria-label="Possession"
                  className="form-select py-2 rounded-3"
                >
                  <option value="">Possession</option>
                  <option value="Ready to Move">Ready to Move</option>
                  <option value="Under Construction">Under Construction</option>
                  <option value="New Launch">New Launch</option>
                </select>
              </div>

              <div className="col-12 col-lg-3 d-flex align-items-center justify-content-lg-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdvanced((v) => !v)}
                  className="btn btn-light btn-sm rounded-3 px-3 py-2 fw-bold text-secondary d-inline-flex align-items-center gap-1"
                >
                  <SlidersHorizontal size={15} /> Advanced
                </button>

                <button
                  type="submit"
                  className="btn btn-brand-coral rounded-3 px-4 py-2 flex-grow-1 flex-lg-grow-0 d-inline-flex align-items-center justify-content-center gap-2 shadow-sm"
                >
                  <Search size={15} /> Search
                </button>
              </div>
            </div>

            {showAdvanced && (
              <div className="row g-2 g-md-3 mt-2 pt-3 border-top">
                <div className="col-12 col-md-6">
                  <select
                    value={searchBhk}
                    onChange={(e) => setSearchBhk(e.target.value)}
                    className="form-select rounded-3"
                  >
                    <option value="">Any BHK / Configuration</option>
                    <option value="2 BHK">2 BHK</option>
                    <option value="3 BHK">3 BHK</option>
                    <option value="4 BHK">4 BHK</option>
                    <option value="5 BHK">5 BHK</option>
                    <option value="Villa / Bungalow">Villa / Bungalow</option>
                    <option value="Commercial Office">Commercial Office</option>
                    <option value="Showroom">Retail Showroom</option>
                  </select>
                </div>
                <div className="col-12 col-md-6">
                  <input
                    type="text"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    placeholder="Keyword: project name, builder, RERA ID..."
                    className="form-control rounded-3"
                  />
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* 3. FEATURED PROPERTIES */}
      <section className="container py-5 my-2">
        <Reveal>
          <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-2 mb-4">
            <div>
              <h2 className="fw-bold text-brand-navy mb-1">
                Find Your Dream Residential Property in Gandhinagar
              </h2>
              <p className="text-muted small mb-0">
                Gandhinagar finest properties — RERA verified with 0% buyer brokerage
              </p>
            </div>

            <Link
              to="/properties"
              className="text-decoration-none fw-bold text-brand-navy small d-inline-flex align-items-center gap-1 flex-shrink-0"
            >
              See All Properties <ArrowUpRight size={15} />
            </Link>
          </div>
        </Reveal>

        {loading ? (
          <div className="row g-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="col-12 col-md-6 col-lg-4">
                <div className="placeholder-glow rounded-4 bg-light" style={{ height: '380px' }} />
              </div>
            ))}
          </div>
        ) : (
          <div className="row g-4">
            {featuredProperties.map((prop, idx) => (
              <div key={prop._id} className="col-12 col-md-6 col-lg-4">
                <Reveal delay={(idx % 3) * 90} className="h-100">
                  <PropertyCard property={prop} onEnquire={onEnquire} />
                </Reveal>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. POPULAR LOCATIONS */}
      <section className="bg-light py-5 border-top border-bottom">
        <div className="container">
          <Reveal>
            <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-2 mb-4">
              <div>
                <h2 className="fw-bold text-brand-navy mb-1">Explore Prime Localities in Gandhinagar</h2>
                <p className="text-muted small mb-0">
                  Compare growth corridors, average rates per sq.ft., and metro connectivity
                </p>
              </div>
              <Link
                to="/locations/sargasan"
                className="text-decoration-none fw-bold text-brand-navy small d-inline-flex align-items-center gap-1"
              >
                View Area Guides <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="row g-4">
            {locations.map((loc, idx) => (
              <div key={loc._id} className="col-12 col-sm-6 col-lg-4">
                <Reveal delay={(idx % 3) * 90} variant="scale">
                  <Link to={`/locations/${loc.slug}`} className="location-card bg-brand-navy text-white text-decoration-none shadow-sm">
                    <img
                      src={loc.image}
                      alt={loc.name}
                      className="w-100 object-fit-cover"
                      style={{ height: '240px', opacity: 0.78 }}
                    />
                    <div
                      className="position-absolute top-0 start-0 w-100 h-100"
                      style={{ background: 'linear-gradient(to top, rgba(2,6,23,0.9), rgba(2,6,23,0.25), transparent)' }}
                    />
                    <span className="badge bg-white text-brand-navy rounded-pill position-absolute top-0 end-0 m-3 px-3 py-2 fw-bold shadow-sm">
                      {loc.propertyCount} {loc.propertyCount === 1 ? 'Project' : 'Projects'}
                    </span>
                    <div className="position-absolute bottom-0 start-0 end-0 p-4">
                      <div className="small fw-bold text-info d-inline-flex align-items-center gap-1">
                        <TrendingUp size={13} /> {loc.growthRate}
                      </div>
                      <h4 className="fw-bold mt-1 mb-1 d-flex align-items-center gap-1">
                        <MapPin size={16} className="text-brand-coral" /> {loc.name}
                      </h4>
                      <p className="small text-white-50 mb-1 line-clamp-1">{loc.tagline}</p>
                      <p className="small fw-semibold mb-0">Avg: {loc.avgPricePerSqFt}</p>
                    </div>
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST PROPERTIES */}
      <section className="container py-5 my-2">
        <Reveal>
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
            <div>
              <h2 className="fw-bold text-brand-navy mb-1">Latest Properties &amp; Commercial Spaces</h2>
              <p className="text-muted small mb-0">
                Curated residential homes, GIFT City corporate suites, and NA villa plots
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              {['All', 'Residential', 'Commercial', 'Plot'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setLatestFilter(tab)}
                  className={`btn btn-sm rounded-pill px-3 py-1 fw-bold ${
                    latestFilter === tab ? 'btn-brand-navy' : 'btn-light border text-secondary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="row g-4">
          {filteredLatest.slice(0, 6).map((prop, idx) => (
            <div key={prop._id} className="col-12 col-md-6 col-lg-4">
              <Reveal delay={(idx % 3) * 90} className="h-100">
                <PropertyCard property={prop} onEnquire={onEnquire} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* 6. DESIGN-LED ARCHITECTURAL ADVISORY SHOWCASE */}
      <section className="bg-brand-navy text-white py-5">
        <div className="container py-3">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <Reveal>
                <span
                  className="text-uppercase fw-bold text-brand-coral d-block"
                  style={{ fontSize: '12px', letterSpacing: '0.2em' }}
                >
                  Design-Led Advisory • Since 2002
                </span>
                <h2 className="font-serif-editorial display-5 fw-semibold mt-2 lh-sm">
                  Thoughtful Spaces, <span className="fst-italic text-brand-gold-light">Zero Brokerage</span> Transparency.
                </h2>
                <p className="text-white-50 mt-3 lh-base">
                  Every project we represent is vetted across architecture, carpet-area efficiency, GujRERA compliance, and long-term neighborhood value—guided directly from our Sargasan and GIFT City advisory studios.
                </p>

                <div className="row g-3 border-top border-secondary border-opacity-25 pt-4 mt-4">
                  {[
                    { val: '22+', lbl: 'Years Legacy' },
                    { val: '0%', lbl: 'Buyer Brokerage' },
                    { val: '50+', lbl: 'RERA Projects' },
                    { val: '4,500+', lbl: 'Happy Families' }
                  ].map((stat) => (
                    <div key={stat.lbl} className="col-6 col-sm-3">
                      <div className="fs-3 fw-bold text-white">{stat.val}</div>
                      <div className="text-white-50" style={{ fontSize: '12px' }}>{stat.lbl}</div>
                    </div>
                  ))}
                </div>

                <div className="d-flex flex-wrap gap-3 mt-4">
                  <button
                    onClick={() => onEnquire(null)}
                    className="btn btn-brand-coral rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
                  >
                    <PhoneCall size={15} /> Book Free Consultation
                  </button>
                  <Link
                    to="/compare"
                    className="btn btn-outline-light rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 fw-bold"
                  >
                    Compare Projects <ArrowUpRight size={15} />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="col-12 col-lg-6">
              <Reveal delay={140} variant="scale">
                <div className="row g-3">
                  <div className="col-6">
                    <img
                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80"
                      alt="Modern Architecture Gandhinagar"
                      className="w-100 rounded-4 object-fit-cover shadow-lg"
                      style={{ height: '250px' }}
                    />
                  </div>
                  <div className="col-6 mt-4">
                    <img
                      src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=80"
                      alt="Luxury Residence Interior"
                      className="w-100 rounded-4 object-fit-cover shadow-lg"
                      style={{ height: '250px' }}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="container py-5 my-2">
        <Reveal>
          <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-2 mb-4">
            <div>
              <h2 className="fw-bold text-brand-navy mb-1">Stories From Homebuyers &amp; Investors</h2>
              <p className="text-muted small mb-0">
                Verified experiences across Sargasan, Kudasan, Raysan &amp; GIFT City
              </p>
            </div>
            <span className="badge rounded-pill bg-success bg-opacity-10 text-success px-3 py-2 fw-bold d-inline-flex align-items-center gap-1">
              <CheckCircle2 size={14} /> 4.9 / 5 Average Rating
            </span>
          </div>
        </Reveal>

        <div className="row g-4">
          {testimonials.map((t, idx) => (
            <div key={t._id} className="col-12 col-md-6 col-lg-3">
              <Reveal delay={idx * 80} className="h-100">
                <div className="card h-100 rounded-4 border shadow-sm p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex gap-1 text-brand-coral mb-3">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="#EB6753" />
                    ))}
                  </div>
                  <p className="small text-secondary lh-base">“{t.comment}”</p>
                </div>
                <div className="pt-3 mt-3 border-top">
                  <div className="fw-bold text-brand-navy small">{t.name}</div>
                  <div className="text-muted" style={{ fontSize: '12px' }}>{t.role}</div>
                  {t.propertyBought && (
                    <div className="text-brand-teal fw-semibold mt-1" style={{ fontSize: '11px' }}>
                      {t.propertyBought}
                    </div>
                  )}
                </div>
              </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FAQS & MARKET INSIGHTS */}
      <section className="bg-light py-5 border-top">
        <div className="container">
          <div className="row g-5">
            <div className="col-12 col-lg-7">
              <Reveal>
                <h2 className="fw-bold text-brand-navy mb-4">Frequently Asked Questions</h2>
                <div className="d-grid gap-3">
                  {faqs.map((faq, idx) => (
                    <div key={faq._id} className="card rounded-4 border shadow-sm overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                        className="btn bg-white text-start p-3 px-4 d-flex align-items-center justify-content-between fw-bold text-brand-navy border-0"
                      >
                        <span className="pe-2">{faq.question}</span>
                        <ChevronDown
                          size={18}
                          className="text-brand-coral flex-shrink-0"
                          style={{
                            transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease'
                          }}
                        />
                      </button>
                      {openFaq === idx && (
                        <div className="px-4 pb-3 pt-2 border-top small text-secondary lh-base">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="col-12 col-lg-5">
              <Reveal delay={120}>
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <h2 className="fw-bold text-brand-navy mb-0">Market Insights</h2>
                  <Link
                    to="/blog"
                    className="text-decoration-none small fw-bold text-brand-navy d-inline-flex align-items-center gap-1"
                  >
                    See All <ArrowUpRight size={14} />
                  </Link>
                </div>
                <div className="d-grid gap-3">
                  {blogs.map((post) => (
                    <Link
                      key={post._id}
                      to={`/blog/${post.slug}`}
                      className="card rounded-4 border shadow-sm p-3 text-decoration-none"
                    >
                      <div className="d-flex gap-3 align-items-center">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="rounded-3 object-fit-cover flex-shrink-0"
                          style={{ width: '92px', height: '92px' }}
                        />
                        <div>
                          <span className="text-uppercase fw-bold text-brand-coral" style={{ fontSize: '10px' }}>
                            {post.category}
                          </span>
                          <h6 className="fw-bold text-brand-navy mt-1 mb-1 line-clamp-2">{post.title}</h6>
                          <span className="text-muted" style={{ fontSize: '12px' }}>{post.readTime}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
