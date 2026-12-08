import { Link } from 'react-router-dom';
import { MapPin, Building2, CheckCircle2, ArrowUpRight, Scale, Zap } from 'lucide-react';
import { useCompare } from '../context/CompareContext';

export default function PropertyCard({ property, onEnquire, viewMode = 'grid' }) {
  const { compareIds, toggleCompare } = useCompare();
  const isCompared = compareIds.includes(property._id);

  const image =
    property.gallery?.[0] ||
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80';

  if (viewMode === 'list') {
    return (
      <div className="card property-card shadow-sm mb-3">
        <div className="row g-0">
          <div className="col-12 col-md-4 position-relative overflow-hidden bg-light" style={{ minHeight: '220px' }}>
            <Link to={`/projects/${property.slug}`} className="d-block h-100">
              <img
                src={image}
                alt={property.title}
                className="property-thumb w-100 h-100 object-fit-cover"
              />
            </Link>
            <div className="position-absolute top-0 start-0 p-3 d-flex flex-wrap gap-1">
              {property.featured && (
                <span className="badge bg-brand-coral text-white text-uppercase d-inline-flex align-items-center gap-1 py-1 px-2">
                  <Zap size={11} /> Featured
                </span>
              )}
              <span className="badge bg-brand-navy text-white py-1 px-2">{property.status}</span>
            </div>
          </div>

          <div className="col-12 col-md-8 d-flex flex-column justify-content-between p-4">
            <div>
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
                <div>
                  <span className="text-uppercase text-muted fw-bold" style={{ fontSize: '11px' }}>
                    {property.category} • {property.propertyType}
                  </span>
                  <Link to={`/projects/${property.slug}`} className="text-decoration-none">
                    <h4 className="fw-bold text-brand-navy mt-1 mb-1">{property.title}</h4>
                  </Link>
                  <p className="small text-muted mb-0 d-flex align-items-center gap-1">
                    <MapPin size={14} className="text-brand-coral" />
                    {property.locationName}, Gandhinagar
                  </p>
                </div>
                <div className="text-md-end">
                  <div className="fs-5 fw-bold text-brand-navy">{property.priceDisplay}</div>
                  <div className="small fw-semibold text-success">Zero Brokerage</div>
                </div>
              </div>

              <div className="row g-2 bg-light rounded-3 p-3 mt-3 small">
                <div className="col-6 col-sm-3">
                  <span className="text-muted d-block" style={{ fontSize: '11px' }}>Configurations</span>
                  <strong className="text-dark">{property.bhkOptions?.join(', ')}</strong>
                </div>
                <div className="col-6 col-sm-3">
                  <span className="text-muted d-block" style={{ fontSize: '11px' }}>Area</span>
                  <strong className="text-dark">{property.areaDisplay || 'On Request'}</strong>
                </div>
                <div className="col-6 col-sm-3">
                  <span className="text-muted d-block" style={{ fontSize: '11px' }}>Developer</span>
                  <strong className="text-dark">{property.developer?.name}</strong>
                </div>
                <div className="col-6 col-sm-3">
                  <span className="text-muted d-block" style={{ fontSize: '11px' }}>Possession</span>
                  <strong className="text-dark">{property.possessionDate || 'TBA'}</strong>
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-3 mt-3 border-top">
              <button
                type="button"
                onClick={() => toggleCompare(property._id)}
                className={`btn btn-sm rounded-3 d-inline-flex align-items-center gap-1 fw-semibold ${
                  isCompared ? 'btn-brand-navy' : 'btn-outline-secondary'
                }`}
              >
                <Scale size={13} />
                {isCompared ? 'Added to Compare' : 'Compare'}
              </button>

              <div className="d-flex gap-2">
                {onEnquire && (
                  <button
                    type="button"
                    onClick={() => onEnquire(property)}
                    className="btn btn-sm btn-outline-dark rounded-3 fw-bold"
                  >
                    Enquire
                  </button>
                )}
                <Link
                  to={`/projects/${property.slug}`}
                  className="btn btn-sm btn-brand-navy rounded-3 d-inline-flex align-items-center gap-1"
                >
                  View Details <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card property-card h-100 shadow-sm bg-white">
      <div className="position-relative overflow-hidden bg-light" style={{ height: '235px' }}>
        <Link to={`/projects/${property.slug}`} className="d-block w-100 h-100">
          <img
            src={image}
            alt={property.title}
            className="property-thumb w-100 h-100 object-fit-cover"
          />
        </Link>
        <div
          className="position-absolute bottom-0 start-0 end-0"
          style={{ height: '95px', background: 'linear-gradient(to top, rgba(2,6,23,0.78), transparent)' }}
        />

        {/* Coral FEATURED badge */}
        <div className="position-absolute top-0 start-0 p-3">
          {property.featured ? (
            <span className="badge bg-brand-coral text-white text-uppercase d-inline-flex align-items-center gap-1 py-1 px-2 shadow-sm">
              <Zap size={11} /> FEATURED
            </span>
          ) : (
            <span className="badge bg-brand-navy text-white text-uppercase py-1 px-2">
              {property.status}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleCompare(property._id)}
          title="Compare Project"
          className={`btn btn-sm rounded-pill position-absolute top-0 end-0 m-3 px-2 py-1 fw-semibold shadow-sm d-inline-flex align-items-center gap-1 ${
            isCompared ? 'btn-brand-coral' : 'bg-white text-dark'
          }`}
          style={{ fontSize: '11px' }}
        >
          <Scale size={12} />
          {isCompared ? 'Compared' : 'Compare'}
        </button>

        <div className="position-absolute bottom-0 start-0 end-0 p-3 d-flex align-items-end justify-content-between text-white">
          <div>
            <span className="d-block text-uppercase opacity-75" style={{ fontSize: '10px' }}>
              {property.status}
            </span>
            <span className="fs-5 fw-bold">{property.priceDisplay}</span>
          </div>
          {property.reraNumber && (
            <span
              className="badge border border-white border-opacity-25 d-inline-flex align-items-center gap-1"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(6px)', fontSize: '10px' }}
            >
              <CheckCircle2 size={11} /> RERA
            </span>
          )}
        </div>
      </div>

      <div className="card-body d-flex flex-column justify-content-between p-4">
        <div>
          <Link to={`/projects/${property.slug}`} className="text-decoration-none">
            <h5 className="card-title fw-bold text-brand-navy mb-1 line-clamp-1">{property.title}</h5>
          </Link>

          <p className="small text-muted mb-3 d-flex align-items-center gap-1 line-clamp-1">
            <MapPin size={14} className="text-brand-coral flex-shrink-0" />
            {property.locationName}, Gandhinagar
          </p>

          <div className="d-flex flex-wrap gap-1 mb-2">
            {property.bhkOptions?.map((b) => (
              <span key={b} className="badge bg-light text-dark border fw-semibold">
                {b}
              </span>
            ))}
            {property.areaDisplay && (
              <span className="badge bg-light text-secondary border fw-normal">{property.areaDisplay}</span>
            )}
          </div>
        </div>

        <div className="pt-3 mt-2 border-top d-flex align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-1 small text-muted text-truncate">
            <Building2 size={14} className="flex-shrink-0" />
            <span className="text-truncate">{property.developer?.name}</span>
          </div>

          <div className="d-flex align-items-center gap-2 flex-shrink-0">
            {onEnquire && (
              <button
                type="button"
                onClick={() => onEnquire(property)}
                className="btn btn-link btn-sm text-decoration-none text-secondary fw-bold p-0"
              >
                Enquire
              </button>
            )}
            <Link
              to={`/projects/${property.slug}`}
              className="btn btn-light btn-sm fw-bold text-brand-navy d-inline-flex align-items-center gap-1 rounded-3"
            >
              Details <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
