import { asset } from '../../config/site';
import SafeImg from '../ui/SafeImg';

/** Card used in the Events page grid. Clicking opens the lightbox. */
export default function EventCard({ event, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="lift text-left bg-white rounded-3xl overflow-hidden border border-forest/10 shadow-sm flex flex-col img-zoom"
    >
      <div className="imgbox aspect-[16/9] overflow-hidden">
        <SafeImg src={asset(event.image)} alt="" loading="lazy" className="w-full h-full object-cover" />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-bold text-forest-600">{event.date}</span>
        <h3 className="font-display font-bold text-forest mt-1 mb-3 text-base leading-snug">{event.title}</h3>
        <span className="text-forest-600 font-semibold text-sm mt-auto">View Details &amp; Photos →</span>
      </div>
    </button>
  );
}
