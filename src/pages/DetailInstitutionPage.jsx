import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import DataTable from '../components/ui/DataTable';
import ApprovalsSection from '../components/ui/ApprovalsSection';
import SafeImg from '../components/ui/SafeImg';
import { asset } from '../config/site';
import { usePageTitle } from '../hooks/usePageTitle';

export default function DetailInstitutionPage() {
  usePageTitle('Details of Institution');
  return (
    <>
      <PageHero image="images/building.jpg" title="Details of Institution" />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Welcome to Amaltas Institute of Nursing Sciences" />
          <div className="max-w-4xl mx-auto">
            <p className="text-slate leading-relaxed mb-5 text-[17px]">
              Amaltas Institute of Nursing Sciences, Bangar was started in <strong>2016</strong> with the foresight and
              vision of Honorable Chairperson <strong>Shri Suresh Singh Bhadoriya</strong> to prepare professional
              Nurses and improve the standard of Nursing services through quality education.
            </p>
            <p className="text-slate leading-relaxed text-[17px]">
              It is a constituent college of <strong className="text-forest">Amaltas University</strong>, approved by
              Indian Nursing Council (New Delhi), Madhya Pradesh Nurses Registration Council (Bhopal) and recognized by
              UGC.
            </p>
            <p className="text-slate leading-relaxed text-[17px] mt-5">
              Amaltas institute of Nursing sciences continually strive to maintain quality environment which is
              conducive for effective learning.
            </p>
          </div>
        </div>
      </section>
      <section className="pb-16">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-start">
          <div className="imgbox rounded-3xl overflow-hidden shadow-lg">
            <SafeImg
              src={asset('images/building.jpg')}
              alt="Amaltas Institute of Nursing Sciences building"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4 text-slate leading-relaxed">
            <p>
              Amaltas Institute of Nursing Sciences, run under the auspices of Amaltas Educational Welfare Society,
              started in September 2016. The institute is situated in an open green area of Dewas, just 10 km from the
              city, with a large green campus.
            </p>
            <p>
              After receiving permission from the State Government of Madhya Pradesh, Indian Nursing Council New Delhi
              and Madhya Pradesh Nurses Registration Council Bhopal, the Nursing Programs were started.
            </p>
            <p>
              At present Amaltas Institute of Nursing Sciences is running Ph.D. Nursing, M.Sc. Nursing with 34 seats
              (OBG 5, Psychiatric 5, Pediatric 9, Community Health Nursing 5 and Medical Surgical 10), Post Basic B.Sc.
              Nursing with 50 seats, B.Sc. Nursing with 105 seats and G.N.M. Nursing with 100 seats under its own
              Amaltas University.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-8 space-y-4 text-slate leading-relaxed">
          <p>
            We have well ventilated, spacious classrooms equipped with Smart boards, L.C.D Projectors and other A.V
            Aids, with seating capacity for 150 students. We have a well equipped Nursing Foundation including Adult
            Health Nursing & Advance Nursing Lab, Community Health Nursing Lab, Nutrition Lab, Obstetrics & Gynaecology
            Lab, Child Health Nursing Lab, Pre-Clinical Science Lab, Computer Lab, A.V. Aid Lab and a 5000 sq. feet
            multipurpose hall which is furnished, well-ventilated and has a sound system, used for examinations,
            meetings & other activities.
          </p>
          <p>
            The best part of our nursing sciences is that we have a 1500+ bedded Amaltas Hospital functioning where the
            MBBS UG and PG programs are also conducted. This helps our students clear their doubts with experts of the
            Senior Medical college and Nursing college while working in various departments of the hospital during their
            clinical experience.
          </p>
        </div>
      </section>
      <section className="py-16 bg-forest text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold mb-6">Philosophy of College</h2>
          <div className="space-y-4 text-white/85 leading-relaxed text-[17px]">
            <p>
              Amaltas Institute of Nursing Sciences Philosophy is rooted in recognizing that every individual is unique
              and created by God. Our focus is to shape the students into a beautiful and useful vessel. The Amaltas
              Institute of Nursing Sciences is a community of scholars and practitioners dedicated to the enhancement of
              human well-being through education of inquisitive students, creative innovation within practice,
              development and dissemination of research.
            </p>
            <p>
              The Amaltas Institute of Nursing Sciences strives for an environment in which all who come are welcomed
              and in which those who join our community will be challenged and supported to reach their full potential.
              We support diversity of thought and persons and foster a desire for excellence.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 bg-ivory-paper">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeading title="Institution at a Glance" />
          <DataTable
            head={['Particular', 'Details']}
            rows={[
              ['Name of Institution', 'Amaltas Institute of Nursing Sciences, Bangar'],
              ['Established', '2016'],
              ['Chairperson (Founder)', 'Shri Suresh Singh Bhadoriya'],
              ['Society', 'Amaltas Educational Welfare Society (Reg. 03/27/03/16579/13, 18 Dec 2013)'],
              ['Constituent College of', 'Amaltas University, Banger, Dewas (M.P.)'],
              [
                'Approved by',
                'Indian Nursing Council, New Delhi • Madhya Pradesh Nurses Registration Council, Bhopal • UGC',
              ],
              ['Address', 'Amaltas University, Gram Bangar, Dewas – Ujjain Highway, Dewas (M.P.) 455001'],
              ['Phone', '+91-7880154601, 7880154602'],
              ['Email', 'nursing@amaltasgroup.co.in, ainsmp@gmail.com'],
            ]}
          />
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeading title="Programs & Seats" />
          <DataTable
            head={['Programme', 'Duration / Type', 'Seats']}
            rows={[
              ['B.Sc Nursing', '4-Year Undergraduate Degree', '150'],
              ['Post Basic B.Sc Nursing', '2-Year for GNM holders', '50'],
              ['M.Sc Nursing', '2-Year Postgraduate', '34'],
              ['GNM', 'General Nursing & Midwifery', '100'],
              ['Ph.D Nursing', 'Doctoral programme', 'Available'],
            ]}
          />
          <div className="text-center mt-8">
            <Link className="green-btn inline-block px-8 py-3.5 rounded-full font-semibold" to="/courses">
              View Course Details
            </Link>
          </div>
        </div>
      </section>
      <ApprovalsSection />
    </>
  );
}
