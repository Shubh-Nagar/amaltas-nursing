import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { asset } from '../../config/site';
import { EVENT_DETAILS } from '../../data/eventDetails';
import { EVENTS } from '../../data/events';
import SafeImg from '../ui/SafeImg';

const LightboxContext = createContext(null);

/** Opens the event viewer: `const openEvent = useEventLightbox(); openEvent(index)`. */
export function useEventLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error('useEventLightbox must be used inside <EventLightboxProvider>');
  return ctx;
}

const roundBtn =
  'w-10 h-10 rounded-full flex items-center justify-center text-2xl leading-none transition flex-shrink-0';

/**
 * Event viewer: write-up, PDF reports and the full photo album (data/eventDetails.js).
 * Clicking a photo opens it full-screen. Arrow keys step through photos when one is open, otherwise through events.
 */
export function EventLightboxProvider({ children }) {
  const [current, setCurrent] = useState(null); // index into EVENTS, or null when closed
  const [photo, setPhoto] = useState(null); // index into the current album, or null
  const panelRef = useRef(null);
  const total = EVENTS.length;

  const event = current === null ? null : EVENTS[current];
  const details = event ? EVENT_DETAILS[event.image] : null;
  const photos = details ? details.photos : event ? [event.image] : [];

  const open = useCallback((index) => setCurrent(((index % total) + total) % total), [total]);
  const close = useCallback(() => setCurrent(null), []);
  const stepEvent = useCallback((delta) => setCurrent((i) => (i === null ? i : (i + delta + total) % total)), [total]);
  const stepPhoto = useCallback(
    (delta) => setPhoto((p) => (p === null ? p : (p + delta + photos.length) % photos.length)),
    [photos.length],
  );

  // New event: close any open photo and scroll the panel back to the top
  useEffect(() => {
    setPhoto(null);
    panelRef.current?.scrollTo(0, 0);
  }, [current]);

  // Lock page scroll and enable keyboard controls while open
  useEffect(() => {
    if (current === null) return undefined;
    const onKey = (e) => {
      const photoOpen = photo !== null;
      if (e.key === 'Escape') photoOpen ? setPhoto(null) : close();
      if (e.key === 'ArrowLeft') photoOpen ? stepPhoto(-1) : stepEvent(-1);
      if (e.key === 'ArrowRight') photoOpen ? stepPhoto(1) : stepEvent(1);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [current, photo, close, stepEvent, stepPhoto]);

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {event && (
        <div
          ref={panelRef}
          className="fixed inset-0 z-[100] bg-black/80 overflow-y-auto p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={event.title}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="max-w-5xl mx-auto bg-ivory-paper rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-forest text-white px-5 sm:px-8 py-5 flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="text-gold text-xs font-bold tracking-wider">{event.date}</div>
                <h2 className="font-display text-xl sm:text-2xl font-bold mt-1 leading-snug">{event.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => stepEvent(-1)}
                className={`${roundBtn} bg-white/10 hover:bg-white/25`}
                aria-label="Previous event"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => stepEvent(1)}
                className={`${roundBtn} bg-white/10 hover:bg-white/25`}
                aria-label="Next event"
              >
                ›
              </button>
              <button
                type="button"
                onClick={close}
                className={`${roundBtn} bg-gold text-forest hover:bg-gold-light`}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="p-5 sm:p-8">
              {details && details.text.length > 0 && (
                <div className="space-y-3 text-slate leading-relaxed mb-6 max-w-3xl">
                  {details.text.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              )}

              {details && details.reports.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-6">
                  {details.reports.map((r) => (
                    <a
                      key={r.href}
                      href={asset(r.href)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-forest/15 text-forest font-semibold text-sm hover:border-forest-600"
                    >
                      <span className="text-xs font-bold bg-red-600 text-white rounded px-1.5 py-0.5">PDF</span>
                      {r.label}
                    </a>
                  ))}
                </div>
              )}

              <div className="text-xs font-bold tracking-wider text-forest-600 uppercase mb-3">
                Photos ({photos.length})
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setPhoto(i)}
                    className="imgbox aspect-[4/3] rounded-xl overflow-hidden bg-forest/5 group"
                    aria-label={`Open photo ${i + 1} of ${photos.length}`}
                  >
                    <SafeImg
                      src={asset(src)}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {event && photo !== null && (
        <div
          className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title}: photo ${photo + 1} of ${photos.length}`}
          onClick={(e) => e.target === e.currentTarget && setPhoto(null)}
        >
          <img
            src={asset(photos[photo])}
            alt={`${event.title} (${photo + 1}/${photos.length})`}
            className="max-h-[88vh] max-w-full object-contain rounded-lg"
          />
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/80 text-sm font-semibold">
            {photo + 1} / {photos.length}
          </div>
          <button
            type="button"
            onClick={() => setPhoto(null)}
            className={`${roundBtn} absolute top-4 right-4 bg-white/15 hover:bg-white/30 text-white`}
            aria-label="Close photo"
          >
            ×
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                className={`${roundBtn} absolute left-3 top-1/2 -translate-y-1/2 bg-white/15 hover:bg-white/30 text-white`}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => stepPhoto(1)}
                className={`${roundBtn} absolute right-3 top-1/2 -translate-y-1/2 bg-white/15 hover:bg-white/30 text-white`}
                aria-label="Next photo"
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </LightboxContext.Provider>
  );
}
