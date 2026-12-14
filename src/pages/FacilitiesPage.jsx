import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import SafeImg from '../components/ui/SafeImg';
import { asset } from '../config/site';
import SectionHeading from '../components/ui/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';

export default function FacilitiesPage() {
  usePageTitle('Facilities');
  return (
    <>
      <PageHero image="images/library.jpg" title="Facilities" />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Our Zones" />
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              className="lift group bg-white rounded-3xl overflow-hidden border border-forest/8 shadow-sm flex flex-col"
              to="/curricular"
            >
              <div className="imgbox aspect-[3/2] overflow-hidden">
                <SafeImg
                  src={asset('images/Amaltas%20Nursing%20Curricular.jpg')}
                  alt="Curricular Zone"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-forest">CURRICULAR ZONE</h3>
                <span className="w-11 h-11 rounded-full bg-forest text-gold flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-forest transition">
                  →
                </span>
              </div>
            </Link>
            <Link
              className="lift group bg-white rounded-3xl overflow-hidden border border-forest/8 shadow-sm flex flex-col"
              to="/clinical"
            >
              <div className="imgbox aspect-[3/2] overflow-hidden">
                <SafeImg
                  src={asset('images/Amaltas%20Nursing%20Clinical.jpg')}
                  alt="Clinical Zone"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-forest">CLINICAL ZONE</h3>
                <span className="w-11 h-11 rounded-full bg-forest text-gold flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-forest transition">
                  →
                </span>
              </div>
            </Link>
            <Link
              className="lift group bg-white rounded-3xl overflow-hidden border border-forest/8 shadow-sm flex flex-col"
              to="/co-curricular"
            >
              <div className="imgbox aspect-[3/2] overflow-hidden">
                <SafeImg
                  src={asset('images/Amaltas%20Nursing%20Co-Curricular.jpg')}
                  alt="Co-Curricular Zone"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-forest">CO-CURRICULAR ZONE</h3>
                <span className="w-11 h-11 rounded-full bg-forest text-gold flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-forest transition">
                  →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <section className="py-16 bg-ivory-paper">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Campus Facilities" />
          <div className="grid md:grid-cols-3 gap-5">
            <Link className="lift bg-white rounded-3xl p-7 border border-forest/8 shadow-sm block" to="/hostel">
              <div className="text-3xl mb-3">🏠</div>
              <h3 className="font-display font-bold text-forest text-xl mb-2">Hostel</h3>
              <p className="text-sm text-slate">
                Separate hostels for Boys &amp; Girls — a home away from home with modern amenities.
              </p>
            </Link>
            <Link
              className="lift bg-white rounded-3xl p-7 border border-forest/8 shadow-sm block"
              to="/academic_hospital_facilities"
            >
              <div className="text-3xl mb-3">🏥</div>
              <h3 className="font-display font-bold text-forest text-xl mb-2">Academic &amp; Hospital facilities</h3>
              <p className="text-sm text-slate">
                World-class medical care and excellent clinical exposure for nursing students.
              </p>
            </Link>
            <Link
              className="lift bg-white rounded-3xl p-7 border border-forest/8 shadow-sm block"
              to="/hostel#auditorium"
            >
              <div className="text-3xl mb-3">🎭</div>
              <h3 className="font-display font-bold text-forest text-xl mb-2">Auditorium</h3>
              <p className="text-sm text-slate">
                500 seating capacity • Air-conditioned • Modern AV aids • Green rooms
              </p>
            </Link>
          </div>
        </div>
      </section>
      <section className="py-16 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-center mb-10">Nursing Laboratories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🧪</div>
              <div className="text-sm font-medium">Nursing Foundation</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">👶</div>
              <div className="text-sm font-medium">Paediatric Lab</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🤰</div>
              <div className="text-sm font-medium">OBG Lab</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🌍</div>
              <div className="text-sm font-medium">Community Health</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🍎</div>
              <div className="text-sm font-medium">Nutrition Lab</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">📚</div>
              <div className="text-sm font-medium">Library</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">💻</div>
              <div className="text-sm font-medium">Computer / AV Lab</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🏥</div>
              <div className="text-sm font-medium">Advanced Nursing</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
