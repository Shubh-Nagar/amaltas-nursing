import PageHero from '../components/ui/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';

export default function RecognitionPage() {
  usePageTitle('Recognition & Affiliation');
  return (
    <>
      <PageHero image="activities/ncmsap/15.jpeg" title="Recognition & Affiliation" />
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-slate text-lg leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            Amaltas Institute of Nursing Sciences is a constituent college of Amaltas University and is fully approved
            and recognized by the following statutory bodies.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm lift flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-forest text-gold flex items-center justify-center text-2xl flex-shrink-0 font-bold">
                1
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-forest mb-2">Amaltas University</h3>{' '}
                <p className="text-slate text-sm">Banger, Dewas (M.P.) — Constituent College</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm lift flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-forest text-gold flex items-center justify-center text-2xl flex-shrink-0 font-bold">
                2
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-forest mb-2">Indian Nursing Council</h3>{' '}
                <p className="text-slate text-sm">New Delhi — INC Approved</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm lift flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-forest text-gold flex items-center justify-center text-2xl flex-shrink-0 font-bold">
                3
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-forest mb-2">M.P. Nurses Registration Council</h3>{' '}
                <p className="text-slate text-sm">Bhopal — MPNRC Approved</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm lift flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-forest text-gold flex items-center justify-center text-2xl flex-shrink-0 font-bold">
                4
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-forest mb-2">University Grants Commission</h3>{' '}
                <p className="text-slate text-sm">UGC Recognized</p>
              </div>
            </div>
          </div>
          <div className="mt-12 bg-forest text-white rounded-3xl p-8 sm:p-10 text-center">
            <h3 className="font-display text-2xl font-bold mb-3">Quality Education, Recognized Credentials</h3>
            <p className="text-white/85 max-w-2xl mx-auto leading-relaxed">
              All programmes (B.Sc Nursing, Post Basic B.Sc, M.Sc Nursing, GNM &amp; Ph.D) are conducted under the
              approvals of these bodies, ensuring national validity of the degrees and diplomas awarded.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
