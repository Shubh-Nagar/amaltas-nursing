import { Link } from 'react-router-dom';
import CourseDetails from '../components/ui/CourseDetails';
import PageHero from '../components/ui/PageHero';
import SafeImg from '../components/ui/SafeImg';
import { asset } from '../config/site';
import { usePageTitle } from '../hooks/usePageTitle';

export default function CoursesPage() {
  usePageTitle('Courses Offered');
  return (
    <>
      <PageHero image="images/photogallery/4.jpg" title="Courses Offered" crumb="Courses" />
      <section id="msc" className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div
              className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg"
              style={{ background: 'linear-gradient(135deg,#1A6B3C,#1F9D4F)' }}
            >
              <SafeImg src={asset('images/11.jpg')} alt="M.Sc. Nursing" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-gold text-forest text-xs font-bold px-3 py-1 rounded-full">34 Seats</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-forest mb-2">M.Sc. Nursing</h2>
              <p className="text-slate mb-6">2-Year Postgraduate</p>
              <ul className="space-y-3 text-sm text-forest-800">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>Seat distribution: Med-Surg 10 • Ped 9 • OBG 5 • Psych 5 • Community 5</span>
                </li>
              </ul>
            </div>
          </div>
          <CourseDetails course="msc" />
        </div>
      </section>
      <section id="bsc" className="py-14 bg-ivory-paper">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-gold text-forest text-xs font-bold px-3 py-1 rounded-full">150 Seats</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-forest mb-2">B.Sc. Nursing</h2>
              <p className="text-slate mb-6">4-Year Undergraduate Degree</p>
              <ul className="space-y-3 text-sm text-forest-800">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>10+2 PCB &amp; English (45%)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>Age 17–35 years</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>PNST Entrance based</span>
                </li>
              </ul>
            </div>
            <div
              className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg"
              style={{ background: 'linear-gradient(135deg,#1A6B3C,#1F9D4F)' }}
            >
              <SafeImg src={asset('images/1new.jpg')} alt="B.Sc. Nursing" className="w-full h-full object-cover" />
            </div>
          </div>
          <CourseDetails course="bsc" />
        </div>
      </section>
      <section id="gnm" className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div
              className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg"
              style={{ background: 'linear-gradient(135deg,#1A6B3C,#1F9D4F)' }}
            >
              <SafeImg src={asset('images/2new.jpg')} alt="GNM" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-gold text-forest text-xs font-bold px-3 py-1 rounded-full">100 Seats</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-forest mb-2">GNM</h2>
              <p className="text-slate mb-6">General Nursing &amp; Midwifery</p>
              <ul className="space-y-3 text-sm text-forest-800">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>10+2 English (40%)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>Age 17–35 years</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>Direct Admission</span>
                </li>
              </ul>
            </div>
          </div>
          <CourseDetails course="gnm" />
        </div>
      </section>
      <section id="pbsc" className="py-14 bg-ivory-paper">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-gold text-forest text-xs font-bold px-3 py-1 rounded-full">50 Seats</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-forest mb-2">Post basic B.Sc. Nursing</h2>
              <p className="text-slate mb-6">2-Year for GNM holders</p>
              <ul className="space-y-3 text-sm text-forest-800">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>GNM + R.N.R.M.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>Direct Admission</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>Married eligible</span>
                </li>
              </ul>
            </div>
            <div
              className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg"
              style={{ background: 'linear-gradient(135deg,#1A6B3C,#1F9D4F)' }}
            >
              <SafeImg
                src={asset('images/3new.jpg')}
                alt="Post basic B.Sc. Nursing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <CourseDetails course="pbsc" />
        </div>
      </section>
      <section id="phd" className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div
              className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg"
              style={{ background: 'linear-gradient(135deg,#1A6B3C,#1F9D4F)' }}
            >
              <SafeImg src={asset('images/4new.jpg')} alt="Ph.D. Nursing" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-gold text-forest text-xs font-bold px-3 py-1 rounded-full">Available</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-forest mb-2">Ph.D. Nursing</h2>
              <p className="text-slate mb-6">Doctoral programme</p>
              <ul className="space-y-3 text-sm text-forest-800">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span>Contact the admission office for details</span>
                </li>
              </ul>
            </div>
          </div>
          <CourseDetails course="phd" />
        </div>
      </section>
      <section className="py-12 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <p className="text-white/70 mb-5">As per UGC and Indian Nursing Council guidelines</p>
            <Link className="gold-btn inline-block px-8 py-3.5 rounded-full font-bold" to="/admission">
              Apply Now 2026-27
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
