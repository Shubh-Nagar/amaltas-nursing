import { Link } from 'react-router-dom';
import { asset } from '../../config/site';
import { LEADERS } from '../../data/leaders';
import SafeImg from '../ui/SafeImg';

export default function LeadershipMessages() {
  return (
    <section id="messages" className="py-20 bg-ivory-paper">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12 rv">
          <div className="text-forest-600 font-semibold text-xs tracking-[.25em] uppercase mb-2">Leadership</div>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-forest">Words that guide us</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {LEADERS.map((l, i) => {
            const featured = i === 1; // the middle (Chairman) card is green and raised
            return (
              <Link
                key={l.slug}
                to={`/${l.slug}`}
                className={
                  featured
                    ? 'rv lift block bg-forest text-white rounded-[2rem] p-7 pt-0 text-center mt-16 md:mt-8'
                    : 'rv lift block bg-white rounded-[2rem] p-7 pt-0 border border-forest/10 text-center mt-16'
                }
              >
                <div className="imgbox w-32 h-32 -mt-16 mx-auto rounded-full overflow-hidden ring-4 ring-gold shadow-lg">
                  <SafeImg src={asset(l.image)} alt={l.name} className="w-full h-full object-cover" />
                </div>
                <div className="font-display text-6xl text-gold leading-none mt-4 h-8" aria-hidden="true">
                  “
                </div>
                <p className={`${featured ? 'text-white/80' : 'text-slate'} text-sm italic leading-relaxed mt-2`}>
                  {l.teaser}
                </p>
                <h3 className={`font-display font-bold ${featured ? '' : 'text-forest '}text-lg mt-5`}>{l.name}</h3>
                <p className={`${featured ? 'text-gold' : 'text-forest-600'} text-sm font-semibold`}>{l.role}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
