import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  Search,
  Menu,
  X,
  ChevronDown,
  UserCircle2,
  LogOut,
  LayoutDashboard,
  Building2,
  MapPin,
  ArrowUpRight
} from 'lucide-react';
import { PHONE_DISPLAY } from '../lib/api';
import { useCompare } from '../context/CompareContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onOpenCallback }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
  const { compareIds } = useCompare();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setDrawerOpen(false);
    setProjectsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setProjectsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const transparentMode = isHome && !scrolled;

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'All Properties', to: '/properties' },
    { label: 'Sargasan', to: '/locations/sargasan' },
    { label: 'Kudasan', to: '/locations/kudasan' },
    { label: 'Raysan', to: '/locations/raysan' },
    { label: 'GIFT City', to: '/locations/gift-city' },
    { label: 'Compare Projects', to: '/compare', badge: compareIds.length },
    { label: 'Our Services', to: '/services' },
    { label: 'Real Estate Blog', to: '/blog' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' }
  ];

  return (
    <>
      <header
        className={`${isHome ? 'fixed-top' : 'sticky-top'} ${
          transparentMode ? 'navbar-hero-transparent text-white py-3' : 'navbar-scrolled text-brand-navy py-2'
        }`}
        style={{ zIndex: 1030 }}
      >
        <div className="container">
          <div className="d-flex align-items-center justify-content-between gap-2">
            {/* Left: Logo + Projects Pill + Quick Links */}
            <div className="d-flex align-items-center gap-3 gap-lg-4">
              <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
                <div
                  className={`d-flex align-items-center justify-content-center rounded-3 fw-bold fs-5 ${
                    transparentMode ? 'bg-white text-brand-navy shadow' : 'bg-brand-navy text-white shadow-sm'
                  }`}
                  style={{ width: '40px', height: '40px' }}
                >
                  P.
                </div>
                <div className="lh-1">
                  <span className={`d-block fs-5 fw-bold ${transparentMode ? 'text-white' : 'text-brand-navy'}`}>
                    Property
                  </span>
                  <span
                    className={`d-block text-uppercase mt-1 ${transparentMode ? 'text-white-50' : 'text-muted'}`}
                    style={{ fontSize: '10px', letterSpacing: '0.14em' }}
                  >
                    Zero Brokerage
                  </span>
                </div>
              </Link>

              {/* Projects Dropdown Pill */}
              <div className="position-relative d-none d-md-block">
                <button
                  type="button"
                  onClick={() => setProjectsMenuOpen((v) => !v)}
                  className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1 ${
                    transparentMode ? 'text-white' : 'bg-light text-brand-navy border'
                  }`}
                  style={
                    transparentMode
                      ? { backgroundColor: 'rgba(255,255,255,0.16)', borderColor: 'rgba(255,255,255,0.25)' }
                      : {}
                  }
                >
                  Projects <ChevronDown size={14} />
                </button>

                {projectsMenuOpen && (
                  <div
                    onMouseLeave={() => setProjectsMenuOpen(false)}
                    className="position-absolute start-0 mt-2 bg-white rounded-4 shadow-lg border p-2"
                    style={{ width: '255px', zIndex: 1050 }}
                  >
                    {[
                      { label: 'Residential Apartments & Villas', to: '/properties?category=Residential' },
                      { label: 'Commercial Offices & Retail', to: '/properties?category=Commercial' },
                      { label: 'NA Residential Plots', to: '/properties?category=Plot' },
                      { label: 'Ready to Move Homes', to: '/properties?status=Ready+to+Move' },
                      { label: 'Compare Projects (Up to 3)', to: '/compare' }
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="d-flex align-items-center justify-content-between rounded-3 px-3 py-2 text-decoration-none text-dark small fw-semibold"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={14} className="text-brand-coral" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Desktop Quick Links */}
              <nav className="d-none d-xl-flex align-items-center gap-4 ms-2 small fw-semibold">
                <Link
                  to="/locations/gift-city"
                  className={`text-decoration-none ${transparentMode ? 'text-white' : 'text-secondary'}`}
                >
                  GIFT City
                </Link>
                <Link
                  to="/compare"
                  className={`text-decoration-none d-inline-flex align-items-center gap-1 ${
                    transparentMode ? 'text-white' : 'text-secondary'
                  }`}
                >
                  Compare
                  {compareIds.length > 0 && (
                    <span className="badge rounded-pill bg-brand-coral text-white">{compareIds.length}</span>
                  )}
                </Link>
                <Link
                  to="/blog"
                  className={`text-decoration-none ${transparentMode ? 'text-white' : 'text-secondary'}`}
                >
                  Insights
                </Link>
              </nav>
            </div>

            {/* Right: Phone + Find Property + Drawer Button */}
            <div className="d-flex align-items-center gap-2 gap-sm-3">
              <a
                href="tel:+919824074454"
                className={`d-none d-md-inline-flex align-items-center gap-2 text-decoration-none small fw-semibold ${
                  transparentMode ? 'text-white' : 'text-brand-navy'
                }`}
              >
                <Phone size={15} />
                {PHONE_DISPLAY}
              </a>

              <Link
                to="/properties"
                className={`d-none d-sm-inline-flex align-items-center gap-2 btn btn-sm rounded-pill px-3 py-2 fw-bold ${
                  transparentMode ? 'btn-outline-light' : 'btn-outline-dark'
                }`}
              >
                Find Property <Search size={14} />
              </Link>

              {user && (user.role === 'admin' || user.role === 'agent') && (
                <Link
                  to="/admin"
                  className="d-none d-md-inline-flex align-items-center gap-1 btn btn-sm btn-brand-coral rounded-pill px-3 py-2"
                >
                  <LayoutDashboard size={14} /> Admin
                </Link>
              )}

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open Navigation Menu"
                className={`btn btn-sm rounded-3 p-2 ${transparentMode ? 'text-white' : 'text-brand-navy'}`}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Responsive Offcanvas Navigation Drawer */}
      {drawerOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-end"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', zIndex: 1060 }}
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="bg-white h-100 d-flex flex-column justify-content-between p-4 shadow-lg overflow-auto"
            style={{ width: '100%', maxWidth: '360px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="d-flex align-items-center justify-content-between border-bottom pb-3">
                <div className="d-flex align-items-center gap-2">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-3 bg-brand-navy text-white fw-bold"
                    style={{ width: '36px', height: '36px' }}
                  >
                    P.
                  </div>
                  <div className="lh-1">
                    <span className="fw-bold text-brand-navy d-block">Property</span>
                    <span className="text-muted text-uppercase" style={{ fontSize: '10px', letterSpacing: '0.14em' }}>
                      Navigation
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="btn btn-light btn-sm rounded-3"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-3 d-grid gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `d-flex align-items-center justify-content-between rounded-3 px-3 py-2 text-decoration-none small fw-semibold ${
                        isActive ? 'bg-brand-navy text-white' : 'text-dark'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    {item.badge > 0 && (
                      <span className="badge rounded-pill bg-brand-coral text-white">{item.badge}</span>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-top d-grid gap-2">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenCallback();
                }}
                className="btn btn-brand-coral rounded-3 py-2"
              >
                Request Free Callback
              </button>

              {user ? (
                <div className="d-flex gap-2">
                  {(user.role === 'admin' || user.role === 'agent') && (
                    <Link to="/admin" className="btn btn-brand-navy btn-sm flex-grow-1 rounded-3 py-2">
                      Admin CRM
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="btn btn-outline-secondary btn-sm rounded-3 py-2 d-inline-flex align-items-center gap-1"
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="btn btn-outline-dark btn-sm rounded-3 py-2 d-inline-flex align-items-center justify-content-center gap-2 fw-bold"
                >
                  <UserCircle2 size={16} /> Login / Admin Access
                </Link>
              )}

              <div className="pt-2 text-muted" style={{ fontSize: '11px' }}>
                <p className="mb-1 d-flex align-items-center gap-1">
                  <MapPin size={13} className="text-brand-coral" /> Sargasan &amp; GIFT City Offices
                </p>
                <p className="mb-0 d-flex align-items-center gap-1">
                  <Building2 size={13} className="text-brand-coral" /> 100% Zero Buyer Brokerage
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
