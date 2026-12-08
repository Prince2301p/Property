import { createContext, useContext, useEffect, useState } from 'react';

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [compareIds, setCompareIds] = useState(() => {
    try {
      const saved = localStorage.getItem('gp_compare_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem('gp_compare_ids', JSON.stringify(compareIds));
  }, [compareIds]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 projects at a time.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const removeCompare = (id) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => setCompareIds([]);

  return (
    <CompareContext.Provider value={{ compareIds, setCompareIds, toggleCompare, removeCompare, clearCompare }}>
      {children}
      {toast && (
        <div
          className="position-fixed bg-brand-navy text-white px-3 py-2 rounded-3 shadow-lg small fw-semibold"
          style={{ bottom: '5rem', right: '1.25rem', zIndex: 1080, border: '1px solid rgba(200,155,60,0.5)' }}
        >
          {toast}
        </div>
      )}
    </CompareContext.Provider>
  );
}

export const useCompare = () => useContext(CompareContext);
