import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  Search,
  RotateCcw,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import api from '../lib/api';
import PropertyCard from '../components/PropertyCard';
import SeoHead from '../components/SeoHead';

export default function PropertiesPage({ onEnquire }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') || 'All';
  const location = searchParams.get('location') || 'All';
  const bhk = searchParams.get('bhk') || 'All';
  const status = searchParams.get('status') || 'All';
  const minB = searchParams.get('minBudget');
  const maxB = searchParams.get('maxBudget');
  const budgetRange = minB || maxB ? `${minB || 0}-${maxB || 2000}` : 'All';
  const urlSearch = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'featured';
  const page = Number(searchParams.get('page')) || 1;

  const [searchText, setSearchText] = useState(urlSearch);
  const [viewMode, setViewMode] = useState('grid');
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSearchText(urlSearch);
  }, [urlSearch]);

  const updateFilter = (updates, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === 'All') {
        next.delete(k);
      } else {
        next.set(k, v);
      }
    });
    if (resetPage) next.set('page', '1');
    setSearchParams(next);
  };

  const setCategory = (v) => updateFilter({ category: v });
  const setLocation = (v) => updateFilter({ location: v });
  const setBhk = (v) => updateFilter({ bhk: v });
  const setStatus = (v) => updateFilter({ status: v });
  const setSort = (v) => updateFilter({ sort: v });
  const setPage = (fnOrVal) => {
    const nextVal = typeof fnOrVal === 'function' ? fnOrVal(page) : fnOrVal;
    updateFilter({ page: String(nextVal) }, false);
  };
  const setBudgetRange = (v) => {
    if (v === 'All') {
      updateFilter({ minBudget: '', maxBudget: '' });
    } else {
      const [min, max] = v.split('-');
      updateFilter({ minBudget: min, maxBudget: max });
    }
  };

  const fetchProperties = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (location !== 'All') params.set('location', location);
    if (bhk !== 'All') params.set('bhk', bhk);
    if (status !== 'All') params.set('status', status);
    if (urlSearch.trim()) params.set('search', urlSearch.trim());
    if (budgetRange !== 'All') {
      const [min, max] = budgetRange.split('-');
      if (min) params.set('minBudget', min);
      if (max) params.set('maxBudget', max);
    }
    params.set('sort', sort);
    params.set('page', page.toString());
    params.set('limit', '6');

    api
      .get(`/properties?${params.toString()}`)
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProperties();
  }, [searchParams.toString()]);

  const handleReset = () => {
    setSearchText('');
    setSearchParams({});
  };

  return (
    <div className="container py-5">
      <SeoHead
        title="Properties & RERA Verified Projects | Property"
        description="Search residential flats, luxury villas, commercial offices, and NA plots across Sargasan, Kudasan, Raysan, GIFT City, Randesan, and Koba."
      />

      {/* Header */}
      <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
        <div>
          <span className="text-uppercase fw-bold text-brand-coral" style={{ fontSize: '11px', letterSpacing: '0.14em' }}>
            Zero Brokerage Listings
          </span>
          <h1 className="fw-bold text-brand-navy mt-1 mb-1">
            Properties &amp; Projects in Gandhinagar
          </h1>
          <p className="text-muted small mb-0">
            Showing <strong className="text-brand-navy">{data.total}</strong> RERA-verified listings
          </p>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="form-select form-select-sm rounded-3 fw-semibold"
            style={{ width: 'auto' }}
          >
            <option value="featured">Sort: Featured First</option>
            <option value="newest">Sort: Newest Added</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Most Viewed</option>
          </select>

          <div className="btn-group btn-group-sm" role="group">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`btn ${viewMode === 'grid' ? 'btn-brand-navy' : 'btn-outline-secondary'}`}
              title="Grid View"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`btn ${viewMode === 'list' ? 'btn-brand-navy' : 'btn-outline-secondary'}`}
              title="List View"
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Filter Sidebar */}
        <aside className="col-12 col-lg-3">
          <div className="card rounded-4 border shadow-sm p-4 sticky-top" style={{ top: '5.5rem' }}>
            <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
              <h6 className="fw-bold text-brand-navy text-uppercase mb-0 d-flex align-items-center gap-2">
                <SlidersHorizontal size={15} className="text-brand-coral" /> Filters
              </h6>
              <button
                onClick={handleReset}
                className="btn btn-link btn-sm text-decoration-none text-secondary fw-semibold p-0 d-inline-flex align-items-center gap-1"
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateFilter({ search: searchText.trim() });
              }}
              className="mb-3"
            >
              <label className="form-label small fw-bold mb-1">Search</label>
              <div className="input-group input-group-sm">
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Project, builder, area..."
                  className="form-control"
                />
                <button type="submit" className="btn btn-brand-navy">
                  <Search size={14} />
                </button>
              </div>
            </form>

            <div className="mb-3">
              <label className="form-label small fw-bold mb-1">Property Category</label>
              <div className="row g-2">
                {['All', 'Residential', 'Commercial', 'Plot'].map((c) => (
                  <div key={c} className="col-6">
                    <button
                      type="button"
                      onClick={() => {
                        setCategory(c);
                        setPage(1);
                      }}
                      className={`btn btn-sm w-100 rounded-3 fw-semibold ${
                        category === c ? 'btn-brand-navy' : 'btn-outline-secondary'
                      }`}
                    >
                      {c}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold mb-1">Location</label>
              <select
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setPage(1);
                }}
                className="form-select form-select-sm rounded-3"
              >
                <option value="All">All Gandhinagar Areas</option>
                <option value="sargasan">Sargasan</option>
                <option value="kudasan">Kudasan</option>
                <option value="raysan">Raysan</option>
                <option value="gift-city">GIFT City</option>
                <option value="randesan">Randesan</option>
                <option value="koba">Koba</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold mb-1">Budget Range</label>
              <select
                value={budgetRange}
                onChange={(e) => {
                  setBudgetRange(e.target.value);
                  setPage(1);
                }}
                className="form-select form-select-sm rounded-3"
              >
                <option value="All">Any Budget</option>
                <option value="0-75">Under ₹75 Lakh</option>
                <option value="75-150">₹75 Lakh - ₹1.50 Cr</option>
                <option value="150-300">₹1.50 Cr - ₹3.00 Cr</option>
                <option value="300-2000">₹3.00 Cr+</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold mb-1">Configuration (BHK / Type)</label>
              <select
                value={bhk}
                onChange={(e) => {
                  setBhk(e.target.value);
                  setPage(1);
                }}
                className="form-select form-select-sm rounded-3"
              >
                <option value="All">Any Configuration</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="4 BHK">4 BHK</option>
                <option value="5 BHK">5 BHK</option>
                <option value="Villa / Bungalow">Villa / Bungalow</option>
                <option value="Commercial Office">Commercial Office</option>
                <option value="Showroom">Showroom</option>
                <option value="Residential Plot">Residential Plot</option>
              </select>
            </div>

            <div>
              <label className="form-label small fw-bold mb-1">Possession Status</label>
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
                className="form-select form-select-sm rounded-3"
              >
                <option value="All">Any Status</option>
                <option value="Ready to Move">Ready to Move</option>
                <option value="Under Construction">Under Construction</option>
                <option value="New Launch">New Launch</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="col-12 col-lg-9">
          {loading ? (
            <div className="row g-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="col-12 col-md-6">
                  <div className="rounded-4 bg-light" style={{ height: '350px' }} />
                </div>
              ))}
            </div>
          ) : data.items.length === 0 ? (
            <div className="card rounded-4 border border-dashed p-5 text-center">
              <h5 className="fw-bold text-brand-navy">No Matching Properties Found</h5>
              <p className="small text-muted">
                Try relaxing your budget, BHK, or location filters, or speak with our advisor for off-market inventory.
              </p>
              <div>
                <button onClick={handleReset} className="btn btn-brand-navy btn-sm rounded-3 px-4 py-2">
                  Clear All Filters
                </button>
              </div>
            </div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                <div className="row g-4">
                  {data.items.map((prop) => (
                    <div key={prop._id} className="col-12 col-md-6 col-xl-4">
                      <PropertyCard property={prop} onEnquire={onEnquire} viewMode="grid" />
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  {data.items.map((prop) => (
                    <PropertyCard key={prop._id} property={prop} onEnquire={onEnquire} viewMode="list" />
                  ))}
                </div>
              )}

              {data.pages > 1 && (
                <nav className="mt-4 d-flex justify-content-center">
                  <ul className="pagination pagination-sm mb-0 gap-1">
                    <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}>
                      <button
                        className="page-link rounded-3 d-inline-flex align-items-center gap-1"
                        onClick={() => setPage((p) => p - 1)}
                      >
                        <ChevronLeft size={14} /> Prev
                      </button>
                    </li>
                    {Array.from({ length: data.pages }).map((_, idx) => {
                      const p = idx + 1;
                      return (
                        <li key={p} className={`page-item ${page === p ? 'active' : ''}`}>
                          <button
                            className={`page-link rounded-3 ${
                              page === p ? 'bg-brand-navy border-brand-navy text-white' : 'text-dark'
                            }`}
                            onClick={() => setPage(p)}
                          >
                            {p}
                          </button>
                        </li>
                      );
                    })}
                    <li className={`page-item ${page >= data.pages ? 'disabled' : ''}`}>
                      <button
                        className="page-link rounded-3 d-inline-flex align-items-center gap-1"
                        onClick={() => setPage((p) => p + 1)}
                      >
                        Next <ChevronRight size={14} />
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
