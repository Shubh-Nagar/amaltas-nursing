import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { asset } from '../../config/site';

const SEEN_KEY = 'admissionPopupSeen';

/**
 * Admission poster shown when the home page opens, as on the old site (images/popup.jpeg).
 * Shown once per browser session; closes with ×, Escape or a click outside the poster.
 */
export default function AdmissionPopup() {
  const [open, setOpen] = useState(() => {
    try {
      return !sessionStorage.getItem(SEEN_KEY);
    } catch {
      return true;
    }
  });

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // storage unavailable (private mode): the popup simply shows again next visit
    }
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[120] bg-black/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Admissions Open 2026-27"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="relative max-w-md w-full">
        <button
          type="button"
          onClick={close}
          className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gold text-forest text-2xl leading-none shadow-lg"
          aria-label="Close"
        >
          ×
        </button>
        <Link to="/admission" onClick={close} className="block">
          <img
            src={asset('images/popup.jpeg')}
            alt="Admissions Open 2026-2027: B.Sc Nursing, Post Basic B.Sc Nursing, M.Sc Nursing, PhD Nursing, General Nursing. For admission enquiry call 78801 54601, 78801 54602."
            className="w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            onError={close}
          />
        </Link>
      </div>
    </div>
  );
}
