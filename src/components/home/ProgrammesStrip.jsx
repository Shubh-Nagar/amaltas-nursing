import { Link } from 'react-router-dom';
import { asset } from '../../config/site';
import { PROGRAMMES } from '../../data/programmes';
import SafeImg from '../ui/SafeImg';

/** Horizontally scrolling programme cards ("Pick your path in nursing"). */
export default function ProgrammesStrip() {
  return (
    <section id="courses" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 rv">
          <div>
            <div className="text-forest-600 font-semibold text-xs tracking-[.25em] uppercase mb-2">Programmes</div>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-forest">
              Pick your path
              <br />
              in nursing
            </h2>
          </div>
          <Link to="/admission" className="green-btn px-7 py-3 rounded-full font-semibold text-sm">
            Apply 2026-27 →
          </Link>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 hide-sb">
          {PROGRAMMES.map((p) => (
            <Link
              key={p.title}
              to={p.to}
              className="rv snap-start shrink-0 w-[270px] group relative rounded-3xl overflow-hidden aspect-[3/4] imgbox img-zoom"
            >
              <SafeImg src={asset(p.image)} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/25 to-transparent" />
              <span className="absolute top-4 left-4 bg-gold text-forest text-[11px] font-bold px-3 py-1 rounded-full">
                {p.badge}
              </span>
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="text-white/70 text-xs mt-1">{p.subtitle}</p>
                <span className="inline-block mt-3 text-gold text-sm font-semibold group-hover:translate-x-1 transition">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="text-xs text-slate mt-2 md:hidden">← swipe →</p>
      </div>
    </section>
  );
}
