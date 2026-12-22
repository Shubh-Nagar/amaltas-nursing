import { Link } from 'react-router-dom';
import { asset } from '../../config/site';
import SafeImg from '../ui/SafeImg';

const ZONES = [
  {
    to: '/curricular',
    zone: 'ZONE 1',
    title: 'Curricular Zone',
    note: 'Lecture halls, labs & library',
    image: 'images/lecture_room.jpg',
    size: 'md:col-span-2 md:row-span-2 min-h-[260px]',
    pad: 'p-7',
    heading: 'text-2xl mt-3',
  },
  {
    to: '/clinical',
    zone: 'ZONE 2',
    title: 'Clinical Zone',
    image: 'images/nursing_foundation_lab.jpg',
    size: 'md:col-span-2 min-h-[220px]',
    pad: 'p-6',
    heading: 'text-xl mt-2',
  },
  {
    to: '/co-curricular',
    zone: 'ZONE 3',
    title: 'Co-Curricular',
    image: 'images/library.jpg',
    size: 'min-h-[200px]',
    pad: 'p-5',
    heading: 'text-lg mt-2',
  },
];

export default function FacilitiesBento() {
  return (
    <section id="facilities" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 rv">
          <div>
            <div className="text-forest-600 font-semibold text-xs tracking-[.25em] uppercase mb-2">Campus Life</div>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-forest">
              Facilities built for
              <br />
              real learning
            </h2>
          </div>
          <Link to="/facilities" className="text-forest-600 font-semibold hover:underline">
            All facilities →
          </Link>
        </div>

        <div className="grid md:grid-cols-4 md:grid-rows-2 gap-4 md:h-[520px]">
          {ZONES.map((z) => (
            <Link
              key={z.to}
              to={z.to}
              className={`rv group relative rounded-3xl overflow-hidden ${z.size} imgbox img-zoom`}
            >
              <SafeImg src={asset(z.image)} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/20 to-transparent" />
              <div className={`absolute bottom-0 ${z.pad} text-white`}>
                <span className="bg-gold text-forest text-[11px] font-bold px-3 py-1 rounded-full">{z.zone}</span>
                <h3 className={`font-display ${z.heading} font-bold`}>{z.title}</h3>
                {z.note && <p className="text-white/75 text-sm mt-1">{z.note}</p>}
              </div>
            </Link>
          ))}
          {/* The source linked to "#hospital", which doesn't exist; it now opens the hospital facilities page. */}
          <Link
            to="/academic_hospital_facilities"
            className="rv lift rounded-3xl bg-forest-600 text-white p-6 flex flex-col justify-between min-h-[200px]"
          >
            <div className="text-4xl" aria-hidden="true">
              🏥
            </div>
            <div>
              <div className="font-display text-3xl font-bold">1500+ Beds</div>
              <div className="text-white/80 text-sm">Own teaching hospital →</div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
