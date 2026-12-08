import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Scale, Check, X, Plus, Trash2, MessageCircle, PhoneCall } from 'lucide-react';
import api, { buildWhatsAppUrl } from '../lib/api';
import { useCompare } from '../context/CompareContext';
import SeoHead from '../components/SeoHead';

export default function ComparePage({ onEnquire }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { compareIds, setCompareIds, removeCompare } = useCompare();

  const [allProperties, setAllProperties] = useState([]);
  const [comparedProjects, setComparedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urlIds = searchParams.get('ids');
    if (urlIds) {
      const parsed = urlIds.split(',').filter(Boolean).slice(0, 3);
      if (parsed.length > 0) setCompareIds(parsed);
    }
    api.get('/properties/all-minimal').then((res) => setAllProperties(res.data || []));
  }, []);

  useEffect(() => {
    if (compareIds.length === 0) {
      setComparedProjects([]);
      setLoading(false);
      setSearchParams({}, { replace: true });
      return;
    }
    setSearchParams({ ids: compareIds.join(',') }, { replace: true });
    setLoading(true);
    api
      .get(`/properties/compare?ids=${compareIds.join(',')}`)
      .then((res) => setComparedProjects(res.data || []))
      .finally(() => setLoading(false));
  }, [compareIds]);

  const handleAddOrReplace = (slotIndex, newId) => {
    if (!newId) return;
    setCompareIds((prev) => {
      const filtered = prev.filter((id) => id !== newId);
      const next = [...filtered];
      if (slotIndex < next.length) {
        next[slotIndex] = newId;
      } else {
        next.push(newId);
      }
      return next.slice(0, 3);
    });
  };

  const allAmenities = Array.from(new Set(comparedProjects.flatMap((p) => p.amenities || [])));

  return (
    <div className="container py-5">
      <SeoHead
        title="Compare Projects Side-by-Side | Property"
        description="Compare up to 3 residential or commercial projects in Gandhinagar across price, carpet area, amenities, location, and RERA status."
      />

      <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-3 mb-4">
        <div>
          <span className="text-uppercase fw-bold text-brand-coral small d-inline-flex align-items-center gap-1">
            <Scale size={15} /> Smart Project Comparison
          </span>
          <h1 className="fw-bold text-brand-navy mt-1 mb-1">Compare Properties Side-by-Side</h1>
          <p className="text-muted small mb-0">
            Select 2 to 3 projects in Gandhinagar to evaluate pricing, configurations, locations, and amenities.
          </p>
        </div>

        <Link
          to="/properties"
          className="btn btn-outline-dark btn-sm rounded-3 px-3 py-2 fw-bold d-inline-flex align-items-center gap-1"
        >
          <Plus size={15} /> Browse More Properties
        </Link>
      </div>

      {/* Selector Bar */}
      <div className="card rounded-4 border shadow-sm p-4 mb-4">
        <div className="row g-3">
          {[0, 1, 2].map((slot) => {
            const current = comparedProjects[slot];
            return (
              <div key={slot} className="col-12 col-md-4">
                <div className="d-flex justify-content-between align-items-center small fw-bold text-muted mb-1">
                  <span>Project Slot #{slot + 1}</span>
                  {current && (
                    <button
                      onClick={() => removeCompare(current._id)}
                      className="btn btn-link btn-sm text-danger text-decoration-none p-0 d-inline-flex align-items-center gap-1"
                    >
                      <Trash2 size={12} /> Remove
                    </button>
                  )}
                </div>
                <select
                  value={current?._id || ''}
                  onChange={(e) => handleAddOrReplace(slot, e.target.value)}
                  className="form-select rounded-3 fw-semibold text-brand-navy"
                >
                  <option value="">+ Select a Project to Compare</option>
                  {allProperties.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.title} ({p.locationName}) — {p.priceDisplay}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="rounded-4 bg-light" style={{ height: '300px' }} />
      ) : comparedProjects.length === 0 ? (
        <div className="card rounded-4 border border-dashed p-5 text-center">
          <Scale size={44} className="mx-auto text-brand-coral" />
          <h4 className="fw-bold text-brand-navy mt-3">No Projects Selected Yet</h4>
          <p className="small text-muted mx-auto" style={{ maxWidth: '460px' }}>
            Use the dropdown slots above or click “Compare” on any property card to compare up to 3 projects side-by-side.
          </p>
        </div>
      ) : (
        <div className="card rounded-4 border shadow-sm overflow-hidden">
          <div className="table-responsive">
            <table className="table table-bordered align-middle mb-0 small" style={{ minWidth: '720px' }}>
              <thead className="table-light">
                <tr>
                  <th className="p-4 align-top text-uppercase text-muted" style={{ width: '210px' }}>
                    Comparison Criteria
                  </th>
                  {comparedProjects.map((p) => (
                    <th key={p._id} className="p-4 align-top" style={{ minWidth: '230px' }}>
                      <Link to={`/projects/${p.slug}`} className="text-decoration-none d-block">
                        <img
                          src={p.gallery?.[0]}
                          alt={p.title}
                          className="w-100 rounded-3 object-fit-cover mb-2"
                          style={{ height: '140px' }}
                        />
                        <span className="fs-6 fw-bold text-brand-navy">{p.title}</span>
                      </Link>
                      <div className="text-muted fw-normal">{p.locationName}, Gandhinagar</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 fw-bold bg-light">Price Range</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3 fs-6 fw-bold text-brand-navy">{p.priceDisplay}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">Price per Sq.Ft.</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3 fw-semibold text-brand-teal">{p.pricePerSqFt || 'On Request'}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">Location</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3">{p.locationName}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">Category &amp; Type</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3">{p.category} • {p.propertyType}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">Configurations</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3 fw-semibold">{p.bhkOptions?.join(', ')}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">Area Options</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3">{p.areaDisplay || 'Multiple Sizes'}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">Possession Status</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id}>
                      <span className="badge bg-light text-brand-navy border">{p.status} ({p.possessionDate})</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">Developer</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3">
                      <strong className="d-block">{p.developer?.name}</strong>
                      <span className="text-muted">{p.developer?.experience}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">RERA Number</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3 font-monospace text-success text-break">
                      {p.reraNumber || 'Verified'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 fw-bold bg-light">Zero Brokerage</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3 fw-bold text-success">
                      {p.zeroBrokerage ? 'Yes (0% Fee)' : 'Standard'}
                    </td>
                  ))}
                </tr>

                <tr className="table-secondary">
                  <td colSpan={comparedProjects.length + 1} className="px-3 py-2 fw-bold text-uppercase text-brand-navy">
                    Amenities Matrix
                  </td>
                </tr>
                {allAmenities.map((amenity) => (
                  <tr key={amenity}>
                    <td className="p-3 fw-semibold bg-light">{amenity}</td>
                    {comparedProjects.map((p) => {
                      const has = p.amenities?.includes(amenity);
                      return (
                        <td key={p._id} className="p-3">
                          {has ? (
                            <span className="text-success fw-semibold d-inline-flex align-items-center gap-1">
                              <Check size={15} /> Included
                            </span>
                          ) : (
                            <span className="text-muted d-inline-flex align-items-center gap-1">
                              <X size={15} /> —
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}

                <tr className="bg-light">
                  <td className="p-3 fw-bold">Take Action</td>
                  {comparedProjects.map((p) => (
                    <td key={p._id} className="p-3">
                      <div className="d-grid gap-2">
                        <button
                          onClick={() => onEnquire(p)}
                          className="btn btn-brand-navy btn-sm rounded-3 d-inline-flex align-items-center justify-content-center gap-1"
                        >
                          <PhoneCall size={14} className="text-brand-gold" /> Enquire Now
                        </button>
                        <a
                          href={buildWhatsAppUrl(`Hi, I compared ${p.title} on Property and want details.`)}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-success btn-sm rounded-3 fw-bold d-inline-flex align-items-center justify-content-center gap-1"
                        >
                          <MessageCircle size={14} /> WhatsApp
                        </a>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
