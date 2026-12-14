import { Link } from 'react-router-dom';
import { CONTACT } from '../../config/site';

export default function AdmissionCta() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="rv relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-700 to-forest-600 text-white p-10 lg:p-14 flex flex-wrap items-center justify-between gap-6">
          <div className="absolute -right-10 -top-10 w-64 h-64 bg-gold/20 rounded-full blur-3xl" />
          <div className="relative">
            <div className="text-gold text-xs font-bold tracking-[.25em] mb-2">ADMISSION OPEN 2026-27</div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold">Start your nursing career with Amaltas</h2>
            <p className="text-white/80 mt-2 text-sm">GNM, Post Basic B.Sc. and M.Sc. direct admission started.</p>
          </div>
          <div className="relative flex gap-3 flex-wrap">
            <Link to="/admission" className="gold-btn px-8 py-3.5 rounded-full font-bold">
              Apply Now
            </Link>
            <a
              href={`tel:${CONTACT.phonePrimary}`}
              className="px-8 py-3.5 rounded-full font-semibold border-2 border-white/40 hover:bg-white/10 transition"
            >
              Call {CONTACT.phonePrimaryDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
