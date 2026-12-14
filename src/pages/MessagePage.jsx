import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import SafeImg from '../components/ui/SafeImg';
import { asset } from '../config/site';
import { LEADERS } from '../data/leaders';
import { usePageTitle } from '../hooks/usePageTitle';

/** Chancellor / Chairman / Principal message page. `slug` picks the leader from data/leaders.js. */
export default function MessagePage({ slug }) {
  const leader = LEADERS.find((l) => l.slug === slug);
  const others = LEADERS.filter((l) => l.slug !== slug);
  usePageTitle(leader.pageTitle);

  return (
    <>
      <PageHero image="images/building.jpg" title={leader.pageTitle} />
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-[320px_1fr] gap-12 items-start">
            <div className="text-center">
              <div
                className="w-64 h-64 mx-auto rounded-full overflow-hidden ring-8 ring-gold shadow-xl"
                style={{ background: 'linear-gradient(135deg,#1A6B3C,#1F9D4F)' }}
              >
                <SafeImg src={asset(leader.image)} alt={leader.name} className="w-full h-full object-cover" />
              </div>
              <h2 className="font-display text-2xl font-bold text-forest mt-6">{leader.name}</h2>
              <p className="text-forest-600 font-semibold mt-1">{leader.role}</p>
            </div>
            <div className="relative bg-white rounded-3xl p-8 sm:p-12 border border-forest/8 shadow-sm">
              <div
                className="absolute top-4 right-8 font-display text-8xl text-forest/10 leading-none"
                aria-hidden="true"
              >
                “
              </div>
              <p className="font-display text-2xl leading-relaxed text-forest relative mb-6">“{leader.teaser}”</p>
              <div className="space-y-4 text-slate leading-relaxed text-[17px] relative">
                {leader.message.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <div className="w-14 h-1 bg-gold rounded mt-8" />
              <p className="mt-4 font-semibold text-forest">{leader.name}</p>
              <p className="text-sm text-slate">{leader.signature}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-ivory-paper">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="font-display text-2xl font-bold text-forest text-center mb-6">Other Messages</h3>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/${o.slug}`}
                className="lift block bg-white rounded-2xl p-4 border border-forest/8 text-center"
              >
                <div className="font-display font-bold text-forest">{o.name}</div>
                <div className="text-xs text-forest-600 font-semibold mt-1">{o.role}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
