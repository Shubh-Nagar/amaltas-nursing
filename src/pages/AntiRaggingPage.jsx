import PageHero from '../components/ui/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';

export default function AntiRaggingPage() {
  usePageTitle('Anti-Ragging Measures');
  return (
    <>
      <PageHero image="images/photogallery/5.jpg" title="Anti-Ragging Measures" crumb="Anti-Ragging" />
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-gold/20 border border-gold rounded-3xl p-6 sm:p-8 mb-10">
            <p className="text-forest font-semibold leading-relaxed">
              The UGC Regulation on curbing the menace of ragging in higher educational institutions, 2007, in view of
              the direction of the Honorable Supreme Court of India, will be followed strictly.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm mb-10">
            <h2 className="font-display text-2xl font-bold text-forest mb-5">Zero Tolerance Policy</h2>
            <p className="text-slate leading-relaxed mb-4">
              Ragging in any form is <strong>strictly prohibited</strong>, within or outside the premises of the
              college/institution.
            </p>
            <p className="text-slate leading-relaxed mb-4">
              Any act of misconduct or malpractice by which dominant power or status of senior students is brought to
              bear on students freshly enrolled or students who are in any way considered junior or inferior by other
              students includes individual or collective acts or practices which:
            </p>
            <ul className="space-y-3 text-slate">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 mt-0.5 rounded-full bg-forest text-gold text-xs flex items-center justify-center flex-shrink-0">
                  ✓
                </span>
                <span>Involve physical assault or threat or use of physical force</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 mt-0.5 rounded-full bg-forest text-gold text-xs flex items-center justify-center flex-shrink-0">
                  ✓
                </span>
                <span>Violate the status, dignity and honour of female students</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 mt-0.5 rounded-full bg-forest text-gold text-xs flex items-center justify-center flex-shrink-0">
                  ✓
                </span>
                <span>
                  Violate the status, dignity and honour of students belonging to the Scheduled Castes and Scheduled
                  Tribes
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 mt-0.5 rounded-full bg-forest text-gold text-xs flex items-center justify-center flex-shrink-0">
                  ✓
                </span>
                <span>Expose students to ridicule or contempt and affect their self-esteem</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 mt-0.5 rounded-full bg-forest text-gold text-xs flex items-center justify-center flex-shrink-0">
                  ✓
                </span>
                <span>Entail verbal abuse and aggression, indecent gestures and obscene behaviour</span>
              </li>
            </ul>
            <p className="text-slate leading-relaxed mt-6">
              The Principal / Director / Chairperson of the Anti-Ragging Committee shall take immediate action on any
              information of the occurrence of ragging.
            </p>
          </div>
          <div className="bg-forest text-white rounded-3xl p-8 sm:p-10">
            <h2 className="font-display text-2xl font-bold mb-5">Punishments for Ragging</h2>
            <p className="text-white/80 mb-6">
              Ragging is strictly forbidden in or outside the campus. A student indulging in ragging can face:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-2xl p-4 border border-white/15">Cancellation of admission</div>
              <div className="bg-white/10 rounded-2xl p-4 border border-white/15">
                Suspension from attending classes
              </div>
              <div className="bg-white/10 rounded-2xl p-4 border border-white/15">
                Withholding / withdrawing Scholarship and other benefits
              </div>
              <div className="bg-white/10 rounded-2xl p-4 border border-white/15">
                Debarring from appearing in any test / examination or withholding result
              </div>
              <div className="bg-white/10 rounded-2xl p-4 border border-white/15 sm:col-span-2">
                Debarring from representing the institution in any regional, national or international meet, tournament
                or youth festival
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
