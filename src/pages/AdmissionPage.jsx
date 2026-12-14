import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import DataTable from '../components/ui/DataTable';
import { useEnquirySubmit } from '../hooks/useEnquirySubmit';
import { usePageTitle } from '../hooks/usePageTitle';

const ADMISSION_RULES = [
  'First preference for admission to the course would be given to the domicile of M.P. In case of non-availability, candidates from outside M.P. may be considered.',
  'Age of the candidate should not be less than 17 years as on 31st Dec. of the year of admission.',
  'Candidates must be medically fit. They will have to appear before a medical board constituted for this purpose by the medical college.',
  'Candidates who are already in service will be required to apply through proper channel along with N.O.C. from their employer.',
  'Selection of the candidate will be based on merit of the entrance examination and personal interview held by the institution.',
  'List of selected candidates will be displayed on the notice board of the college, on the next day of the last interview.',
  'All the courses are full time. The candidate shall not register for any other degree/diploma along with nursing course. If found guilty, legal action will be taken against him/her.',
];

export default function AdmissionPage() {
  usePageTitle('Admission 2026-27');
  const handleSubmit = useEnquirySubmit('Thank you! Our admission team will contact you soon.');

  return (
    <>
      <PageHero image="images/lecture_room.jpg" title="Admission 2026-27" crumb="Admissions" />
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4">
          <a
            href="https://dme.mponline.gov.in"
            target="_blank"
            className="block bg-gold rounded-3xl p-6 sm:p-8 text-forest shadow-lg lift"
            rel="noopener noreferrer"
          >
            <div className="font-display text-2xl font-bold mb-2">Admission started for 2026-27</div>
            <p className="text-forest-800/85 text-sm leading-relaxed">
              In BSc Nursing appearing PNST examination for BSc Nursing &nbsp;|&nbsp; Form date: 9th June 2026 to 23rd
              June 2026 &nbsp;|&nbsp; GNM, Post basic BSc and MSc Direct Admission Started &nbsp;|&nbsp; Contact Us
              immediately for Admissions
            </p>
            <span className="inline-block mt-4 font-semibold text-sm underline">Apply on DME MP Online →</span>
          </a>
        </div>
      </section>
      <section className="py-12 bg-ivory-paper">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm">
              <h2 className="font-display font-bold text-forest text-2xl mb-5">Eligibility Criteria for Admission</h2>
              <ul className="grid grid-cols-1 gap-3 text-sm">
                {ADMISSION_RULES.map((rule) => (
                  <li key={rule} className="bg-ivory rounded-xl px-4 py-3 flex items-start gap-3">
                    <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
                      ✓
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-semibold text-forest">
                Contact Us: <a href="tel:+917880154601">7880154601</a>, <a href="tel:+917880154602">7880154602</a>
              </p>
            </div>
            <div className="bg-forest text-white rounded-3xl p-8">
              <h2 className="font-display font-bold text-2xl mb-5">Required Documents</h2>
              <ul className="space-y-2.5 text-sm text-white/90">
                <li>• Application form + self-addressed stamped envelope</li>
                <li>• 10th &amp; 12th mark sheets (attested)</li>
                <li>• Transfer &amp; Migration Certificate (Original)</li>
                <li>• Domicile &amp; Caste Certificate</li>
                <li>• Aadhaar + PAN Card</li>
                <li>• Medical Fitness Certificate</li>
                <li>• 10 Passport size photographs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Programs, Seats & Eligibility" />
          <DataTable
            head={['Programme', 'Seats', 'Eligibility', 'Mode']}
            rows={[
              ['B.Sc Nursing', '150', '10+2 PCB & English (45%) • Age 17–35 years', 'PNST Entrance based'],
              ['Post Basic B.Sc Nursing', '50', 'GNM + R.N.R.M. • Married eligible', 'Direct Admission'],
              ['M.Sc Nursing', '34', 'Med-Surg 10 • Ped 9 • OBG 5 • Psych 5 • Community 5', '—'],
              ['GNM', '100', '10+2 English (40%) • Age 17–35 years', 'Direct Admission'],
              ['Ph.D Nursing', 'Available', '—', '—'],
            ]}
          />
        </div>
      </section>
      <section className="py-16 bg-ivory-paper">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border-t-8 border-gold">
            <div className="text-center mb-7">
              <span className="inline-block bg-gold text-forest text-xs font-bold px-4 py-1.5 rounded-full">
                LIMITED SEATS
              </span>
              <h2 className="font-display text-3xl font-bold text-forest mt-3">Quick Enquiry</h2>
              <p className="text-slate text-sm mt-1">Our team will contact you shortly</p>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                required
                placeholder="Full Name *"
                className="w-full px-5 py-4 rounded-2xl border border-forest/15 bg-ivory focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
              />
              <input
                type="tel"
                required
                placeholder="Mobile Number *"
                className="w-full px-5 py-4 rounded-2xl border border-forest/15 bg-ivory focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
              />
              <select
                required
                className="w-full px-5 py-4 rounded-2xl border border-forest/15 bg-ivory focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
              >
                <option value="">Select Course *</option>
                <option>B.Sc Nursing (150 seats)</option>
                <option>Post Basic B.Sc Nursing (50 seats)</option>
                <option>M.Sc Nursing (34 seats)</option>
                <option>GNM (100 seats)</option>
                <option>Ph.D Nursing</option>
              </select>
              <textarea
                rows="3"
                placeholder="Message (optional)"
                className="w-full px-5 py-4 rounded-2xl border border-forest/15 bg-ivory focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
              ></textarea>
              <button type="submit" className="w-full green-btn py-4 rounded-2xl font-semibold">
                Submit Enquiry →
              </button>
            </form>
            <div className="mt-6 text-center text-sm text-slate">
              Or call directly:{' '}
              <a href="tel:+917880154601" className="text-forest font-bold">
                +91-7880154601
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
