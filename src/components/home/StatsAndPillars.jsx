import { Link } from 'react-router-dom';

const STATS = [
  { value: '2016', label: 'Established' },
  { value: '1500+', label: 'Bed Teaching Hospital' },
  { value: '5', label: 'Nursing Programmes' },
  { value: '24×7', label: 'Clinical Exposure' },
];

const PILLARS = [
  {
    to: '/vision-mission',
    icon: '💚',
    kicker: '01 · MOTTO',
    title: 'Our Motto',
    text: 'A Patient is the most important person in our Hospital. He/she is not an outsider but a part of our Hospital.',
    card: 'bg-forest text-white',
    iconOpacity: 'opacity-10',
    kickerColor: 'text-gold',
    titleColor: '',
    textColor: 'text-white/80',
  },
  {
    to: '/vision-mission',
    icon: '🎯',
    kicker: '02 · MISSION',
    title: 'Our Mission',
    text: 'To provide Accessible, Affordable High-Quality Education to diverse students for the development of Nursing Practitioners at all levels of Practice.',
    card: 'bg-white border border-forest/10',
    iconOpacity: 'opacity-10',
    kickerColor: 'text-forest-600',
    titleColor: 'text-forest',
    textColor: 'text-slate',
  },
  {
    to: '/vision-mission#vision',
    icon: '🌟',
    kicker: '03 · VISION',
    title: 'Our Vision',
    text: 'To excel in Nursing education and research, producing compassionate and skilled health care professionals...',
    card: 'bg-gold',
    iconOpacity: 'opacity-15',
    kickerColor: 'text-forest',
    titleColor: 'text-forest',
    textColor: 'text-forest/80',
  },
];

/** Floating stats panel + Motto / Mission / Vision cards (overlaps the hero). */
export default function StatsAndPillars() {
  return (
    <section id="vision" className="relative z-10 -mt-28 lg:-mt-32">
      <div className="max-w-7xl mx-auto px-4">
        <div className="glass rounded-[2rem] shadow-2xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-forest/10 overflow-hidden rv">
          {STATS.map((s) => (
            <div key={s.label} className="p-6 lg:p-8 text-center">
              <div className="font-display text-4xl lg:text-5xl font-bold text-forest-600">{s.value}</div>
              <div className="text-xs lg:text-sm text-slate mt-1 tracking-wide uppercase">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {PILLARS.map((p) => (
            <Link
              key={p.title}
              to={p.to}
              className={`lift rv relative overflow-hidden ${p.card} rounded-3xl p-8 block group`}
            >
              <div
                className={`absolute -right-6 -top-6 text-[8rem] ${p.iconOpacity} group-hover:rotate-12 transition duration-500`}
                aria-hidden="true"
              >
                {p.icon}
              </div>
              <div className={`text-xs tracking-[.25em] ${p.kickerColor} font-bold mb-3`}>{p.kicker}</div>
              <h3 className={['font-display text-2xl font-bold', p.titleColor, 'mb-3'].filter(Boolean).join(' ')}>
                {p.title}
              </h3>
              <p className={`${p.textColor} text-sm leading-relaxed`}>{p.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
