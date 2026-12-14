import { Link } from 'react-router-dom';
import { asset } from '../../config/site';
import { EVENTS } from '../../data/events';
import { useEventLightbox } from '../events/EventLightbox';
import SafeImg from '../ui/SafeImg';

/** Latest event as a large feature card + the next two as compact cards. Clicking opens the lightbox. */
export default function EventsPreview() {
  const openEvent = useEventLightbox();
  const [featured, ...rest] = EVENTS.slice(0, 3);

  const handleOpen = (index) => (e) => {
    e.preventDefault();
    openEvent(index);
  };

  return (
    <section id="events" className="py-20 bg-ivory-paper">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 rv">
          <div>
            <div className="text-forest-600 font-semibold text-xs tracking-[.25em] uppercase mb-2">
              What's Happening
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-forest">Events &amp; Activities</h2>
          </div>
          <Link to="/events" className="text-forest-600 font-semibold hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid lg:grid-cols-5 gap-5">
          <Link
            to="/events"
            onClick={handleOpen(0)}
            className="rv lg:col-span-3 group relative rounded-3xl overflow-hidden min-h-[360px] imgbox img-zoom"
          >
            <SafeImg src={asset(featured.image)} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/30 to-transparent" />
            <div className="absolute bottom-0 p-8 text-white">
              <span className="bg-gold text-forest text-xs font-bold px-3 py-1 rounded-full">{featured.date}</span>
              <h3 className="font-display text-2xl lg:text-3xl font-bold mt-3">{featured.title}</h3>
              <span className="inline-block mt-3 text-gold font-semibold text-sm">Read More →</span>
            </div>
          </Link>

          <div className="lg:col-span-2 grid gap-5">
            {rest.map((ev, i) => (
              <Link
                key={ev.image}
                to="/events"
                onClick={handleOpen(i + 1)}
                className="rv lift flex gap-4 bg-white rounded-3xl p-4 border border-forest/10 img-zoom"
              >
                <div className="imgbox w-28 h-28 rounded-2xl overflow-hidden shrink-0">
                  <SafeImg src={asset(ev.image)} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-xs font-bold text-forest-600 tracking-wider">{ev.date}</span>
                  <h3 className="font-display font-bold text-forest mt-1">{ev.title}</h3>
                  <span className="text-forest-600 text-sm font-semibold mt-2">Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
