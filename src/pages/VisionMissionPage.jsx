import PageHero from '../components/ui/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';

const MISSION_POINTS = [
  'The college will maintain high standards of integrity and performance leading to the achievement of academic and career goals.',
  'Research that advances the scientific and theoretical foundation of Nursing.',
  'Innovative Programs that reflect the needs and current trends in health care of neighboring communities and the wider geographic region.',
  'Nursing is committed to, and accountable for, safe, interprofessional practice as evidenced by consistent utilization of the nursing process, collaboration with our colleagues and achievement of quality outcomes.',
  'Planning and providing nursing care that will achieve an optimal level of wellness.',
  'We are advocates for people by promoting the delivery of the right care at the right time.',
  'Meeting students’ needs by creating an educational environment in which students can attain a variety of goals.',
];

export default function VisionMissionPage() {
  usePageTitle('Vision & Mission');
  return (
    <>
      <PageHero image="activities/lamp/1.jpg" title="Vision & Mission" />
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="space-y-6">
            <div id="motto" className="bg-forest text-white rounded-3xl p-8 sm:p-12 shadow-sm">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gold text-forest flex items-center justify-center text-2xl">
                  💚
                </div>
                <h2 className="font-display text-3xl font-bold">Our Motto</h2>
              </div>
              <p className="text-white/85 text-lg leading-relaxed">
                A Patient is the most important person in our Hospital. He/she is not an outsider but a part of our
                Hospital.
              </p>
            </div>
            <div id="mission" className="bg-white border border-forest/8 rounded-3xl p-8 sm:p-12 shadow-sm">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gold text-forest flex items-center justify-center text-2xl">
                  🎯
                </div>
                <h2 className="font-display text-3xl font-bold text-forest">Our Mission</h2>
              </div>
              <p className="text-slate text-lg leading-relaxed">
                To provide Accessible, Affordable High-Quality Education to diverse students for the development of
                Nursing Practitioners at all levels of Practice through research and innovation.
              </p>
              <h3 className="font-semibold text-forest mt-7 mb-3">The mission will be accomplished through:</h3>
              <ul className="space-y-2.5">
                {MISSION_POINTS.map((point) => (
                  <li key={point} className="flex gap-3 text-slate leading-relaxed">
                    <span className="text-forest-600 font-bold">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div id="vision" className="bg-white border border-forest/8 rounded-3xl p-8 sm:p-12 shadow-sm">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gold text-forest flex items-center justify-center text-2xl">
                  🌟
                </div>
                <h2 className="font-display text-3xl font-bold text-forest">Our Vision</h2>
              </div>
              <p className="text-slate text-lg leading-relaxed">
                To excel in Nursing education and research, producing compassionate and skilled health care
                professionals who lead and innovate National and Global health care.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
