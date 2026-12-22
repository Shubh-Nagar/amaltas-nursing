import PageHero from '../components/ui/PageHero';
import ApprovalsSection from '../components/ui/ApprovalsSection';
import { usePageTitle } from '../hooks/usePageTitle';

/** Executive committee of Amaltas Educational Welfare Society (term 15/09/2024 – 15/09/2027). */
const EXECUTIVE_COMMITTEE = [
  ['Shri Mayankraj Singh Bhadoria', 'President'],
  ['Shri Devendra Dubey', 'Vice-President'],
  ['Shri Dhirendra Singh Bhadoria', 'Secretary'],
  ['Shri Kuldeep Singh Sengar', 'Joint Secretary'],
  ['Shri Akhilesh Pal', 'Treasurer'],
  ['Shri Dwarkanath Mishra', 'Member'],
  ['Shri Manoj Singh', 'Member'],
];

export default function AboutPage() {
  usePageTitle('About the Society');
  return (
    <>
      <PageHero image="activities/ceremony/12.jpeg" title="About the Society" />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="text-forest-600 font-semibold text-sm tracking-[.2em] uppercase mb-3">
                About the Institute
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-forest mb-6 leading-tight">
                Nurturing Excellence in Nursing since 2016
              </h2>
              <p className="text-slate leading-relaxed mb-5 text-[17px]">
                Amaltas Institute of Nursing Sciences, Bangar was started in <strong>2016</strong> with the foresight
                and vision of Honorable Chairperson <strong>Shri Suresh Singh Bhadoriya</strong> to prepare professional
                Nurses and improve the standard of Nursing services through quality education.
              </p>
              <p className="text-slate leading-relaxed text-[17px]">
                It is a constituent college of <strong className="text-forest">Amaltas University</strong>, approved by
                Indian Nursing Council (New Delhi), Madhya Pradesh Nurses Registration Council (Bhopal) and recognized
                by UGC.
              </p>
            </div>
            <div className="bg-forest text-white rounded-3xl p-8 sm:p-10">
              <h3 className="font-display text-2xl font-bold mb-6">About the Society</h3>
              <p className="text-white/80 text-sm mb-1">
                <strong>Name:</strong> Amaltas Educational Welfare Society
              </p>
              <p className="text-white/80 text-sm mb-4">
                <strong>Reg:</strong> 03/27/03/16579/13 • 18 Dec 2013
              </p>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                The Members of the Society are eminent and highly successful doctors, administrators, journalists,
                businessmen and other professionals of the highest caliber. They aim to implement objectives of the
                Society.
              </p>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 mb-1">
                <span className="text-gold text-xs font-bold tracking-wider uppercase">
                  Executive Committee Members
                </span>
                <span className="text-white/60 text-xs">Term: 15 Sep 2024 – 15 Sep 2027</span>
              </div>
              <div className="text-sm divide-y divide-white/10 border-y border-white/10">
                {EXECUTIVE_COMMITTEE.map(([name, post]) => (
                  <div key={name} className="flex justify-between gap-3 py-3.5">
                    <span>{name}</span>
                    <span className="text-gold font-medium text-right">{post}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <ApprovalsSection />
    </>
  );
}
