import { Link, useLocation } from 'react-router-dom';
import { Scale, MessageCircle, X } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { buildWhatsAppUrl } from '../lib/api';

export function CompareBar() {
  const { compareIds, clearCompare } = useCompare();
  const { pathname } = useLocation();

  if (compareIds.length === 0 || pathname === '/compare' || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <div
      className="position-fixed bottom-0 start-50 translate-middle-x mb-3 d-flex align-items-center gap-2 rounded-pill bg-brand-navy text-white px-4 py-2 shadow-lg"
      style={{ zIndex: 1040, border: '1px solid rgba(255,255,255,0.2)' }}
    >
      <Scale size={16} className="text-brand-coral" />
      <span className="small fw-bold text-nowrap">
        {compareIds.length} {compareIds.length === 1 ? 'Project' : 'Projects'}
      </span>
      <Link to={`/compare?ids=${compareIds.join(',')}`} className="btn btn-brand-coral btn-sm rounded-pill px-3">
        Compare
      </Link>
      <button
        onClick={clearCompare}
        title="Clear selection"
        className="btn btn-sm text-white-50 p-1 border-0"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export function WhatsAppFloat() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return null;

  return (
    <a
      href={buildWhatsAppUrl('Hi Property team, I would like assistance finding a property in Gandhinagar.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Message Us on WhatsApp"
      className="whatsapp-float-pill d-inline-flex align-items-center gap-2"
    >
      <MessageCircle size={18} />
      <span className="d-none d-sm-inline">Message Us</span>
    </a>
  );
}
