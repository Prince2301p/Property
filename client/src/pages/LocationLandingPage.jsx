import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, TrendingUp, CheckCircle2, PhoneCall } from 'lucide-react';
import api from '../lib/api';
import PropertyCard from '../components/PropertyCard';
import MapView from '../components/MapView';
import SeoHead from '../components/SeoHead';

export default function LocationLandingPage({ onEnquire }) {
  const { slug } = useParams();
  const [location, setLocation] = useState(null);
  const [allLocations, setAllLocations] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    Promise.all([api.get(`/locations/${slug}`), api.get('/locations')])
      .then(([locRes, allRes]) => {
        setLocation(locRes.data.location);
        setProperties(locRes.data.properties || []);
        setAllLocations(allRes.data || []);
      })
      .catch(() => setLocation(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container py-5">
        <div className="rounded-4 bg-light mb-4" style={{ height: '240px' }} />
        <div className="rounded-4 bg-light" style={{ height: '280px' }} />
      </div>
    );
  }

  if (!location) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold text-brand-navy">Location Not Found</h2>
        <Link to="/properties" className="btn btn-brand-navy mt-3 rounded-3">
          Explore All Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-5">
      <SeoHead
        title={location.metaTitle || `Properties in ${location.name}, Gandhinagar | Property`}
        description={location.metaDescription || location.description}
      />

      {/* Locality Switcher Strip */}
      <div className="bg-white border-bottom py-3 overflow-auto">
        <div className="container d-flex align-items-center gap-2 text-nowrap">
          <span className="small fw-bold text-muted me-1">Gandhinagar Areas:</span>
          {allLocations.map((loc) => (
            <Link
              key={loc.slug}
              to={`/locations/${loc.slug}`}
              className={`btn btn-sm rounded-pill fw-bold ${
                loc.slug === slug ? 'btn-brand-navy' : 'btn-light border text-secondary'
              }`}
            >
              {loc.name} ({loc.propertyCount})
            </Link>
          ))}
        </div>
      </div>

      {/* Hero Banner */}
      <section className="position-relative bg-brand-navy text-white py-5">
        <img
          src={location.image}
          alt=""
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
          style={{ opacity: 0.25 }}
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ background: 'linear-gradient(90deg, rgba(22,35,68,0.96), rgba(22,35,68,0.72))' }}
        />
        <div className="container position-relative py-3" style={{ zIndex: 5 }}>
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-8">
              <span className="badge rounded-pill bg-warning bg-opacity-25 text-brand-gold-light px-3 py-2 d-inline-flex align-items-center gap-1">
                <MapPin size={13} /> Gandhinagar Micro-Market Guide
              </span>
              <h1 className="fw-bold mt-3 mb-2">
                Properties &amp; Projects in {location.name}, Gandhinagar
              </h1>
              <p className="fw-semibold text-brand-gold-light mb-2">{location.tagline}</p>
              <p className="text-white-50 mb-0 lh-base">{location.description}</p>
            </div>

            <div className="col-12 col-lg-4">
              <div
                className="rounded-4 border border-white border-opacity-25 p-4"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}
              >
                <div className="d-flex justify-content-between align-items-center border-bottom border-white border-opacity-25 pb-2 mb-2">
                  <span className="small text-white-50">Avg. Rate</span>
                  <strong className="text-brand-gold">{location.avgPricePerSqFt}</strong>
                </div>
                <div className="d-flex justify-content-between align-items-center border-bottom border-white border-opacity-25 pb-2 mb-3">
                  <span className="small text-white-50">Annual Appreciation</span>
                  <strong className="text-info d-inline-flex align-items-center gap-1">
                    <TrendingUp size={15} /> {location.growthRate}
                  </strong>
                </div>
                <button
                  onClick={() => onEnquire({ locationName: location.name, title: `${location.name} Projects` })}
                  className="btn btn-brand-coral w-100 rounded-3 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <PhoneCall size={15} /> Get {location.name} Price List
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Map */}
      <section className="container py-5">
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="card h-100 rounded-4 border shadow-sm p-4">
              <h4 className="fw-bold text-brand-navy mb-3">Why Invest in {location.name}?</h4>
              <div className="d-grid gap-2">
                {location.highlights?.map((h, i) => (
                  <div key={i} className="small text-secondary d-flex align-items-start gap-2">
                    <CheckCircle2 size={16} className="text-success flex-shrink-0 mt-1" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {location.nearbyLandmarks?.length > 0 && (
                <div className="mt-4 pt-3 border-top">
                  <h6 className="text-uppercase fw-bold text-muted small mb-2">
                    Key Connectivity Landmarks
                  </h6>
                  <div className="row g-2">
                    {location.nearbyLandmarks.map((lm, i) => (
                      <div key={i} className="col-12 col-sm-6">
                        <div className="bg-light rounded-3 px-3 py-2 small d-flex justify-content-between">
                          <span className="fw-semibold">{lm.name}</span>
                          <strong className="text-brand-navy">{lm.distance}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <MapView
              lat={location.lat}
              lng={location.lng}
              zoom={13}
              height="330px"
              markers={
                properties.length > 0
                  ? properties.map((p) => ({
                      lat: p.lat,
                      lng: p.lng,
                      title: p.title,
                      subtitle: p.priceDisplay
                    }))
                  : [{ lat: location.lat, lng: location.lng, title: location.name }]
              }
            />
          </div>
        </div>
      </section>

      {/* Listings */}
      <section className="container">
        <h3 className="fw-bold text-brand-navy mb-4">
          Verified Projects in {location.name} ({properties.length})
        </h3>
        {properties.length === 0 ? (
          <div className="card rounded-4 border border-dashed p-5 text-center text-muted small">
            New verified inventory in {location.name} is being updated. Request a callback for upcoming launches.
          </div>
        ) : (
          <div className="row g-4">
            {properties.map((p) => (
              <div key={p._id} className="col-12 col-md-6 col-lg-4">
                <PropertyCard property={p} onEnquire={onEnquire} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
