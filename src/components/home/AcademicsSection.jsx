import { Link } from 'react-router-dom';

const CARDS = [
  {
    to: '/recognition',
    icon: '🏛️',
    title: 'Recognition & Affiliation',
    text: 'Amaltas University Dewas (M.P.), Indian Nursing Council New Delhi, MP Nurses Registration Council Bhopal and U.G.C.',
  },
  {
    to: '/admission',
    icon: '📝',
    title: 'Admissions',
    text: 'First preference to domicile of M.P. Eligibility, seats and documents for every programme in one place.',
  },
  {
    to: '/antiragging',
    icon: '🛡️',
    title: 'Anti-Ragging Measures',
    text: 'As per UGC Regulation 2007 and the directions of the Honorable Supreme Court — a safe campus for every student.',
  },
];

export default function AcademicsSection() {
  return (
    <section id="academics" className="py-20 bg-forest text-white relative overflow-hidden">
      <div className="absolute -top-32 -left-24 w-96 h-96 bg-forest-500/25 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-24 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="text-center mb-14 rv">
          <div className="text-gold font-semibold text-xs tracking-[.25em] uppercase mb-2">Academics</div>
          <h2 className="font-display text-3xl lg:text-5xl font-bold">Recognised. Approved. Trusted.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 relative">
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%] border-t-2 border-dashed border-white/25" />
          {CARDS.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="rv lift relative bg-white/10 backdrop-blur border border-white/15 rounded-3xl p-8 block"
            >
              <div
                className="w-14 h-14 rounded-2xl bg-gold text-forest flex items-center justify-center text-2xl font-bold mb-5 relative"
                aria-hidden="true"
              >
                {c.icon}
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">{c.title}</h3>
              <p className="text-white/75 text-sm leading-relaxed mb-5">{c.text}</p>
              <span className="text-gold font-semibold text-sm">Read More →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
