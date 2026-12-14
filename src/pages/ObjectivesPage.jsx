import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';

const OBJECTIVES = [
  'Utilize critical thinking to synthesize knowledge derived from physical, biological, behavioral sciences, and humanities in the practice of professional nursing and midwifery.',
  'Provide promotive, preventive and restorative health services in line with national health policies and programs.',
  'Integrate professional caring into practice decisions that encompass values, ethics, morals and legal aspects of nursing.',
  'Respect the dignity, worth, and uniqueness of self and others.',
  'Apply concepts of leadership, autonomy and management to the practice of nursing and midwifery to enhance quality and safety in health care.',
  'Utilize the latest knowledge and skills related to information and technology to enhance patient outcomes.',
  'Utilize the requisite knowledge, skills and technologies to practice independently and collaboratively with all health professionals applying the principles of safety and quality improvement.',
  'Integrate research findings and nursing theory in decision making in evidence-based practice.',
  'Accept responsibility and accountability for the effectiveness of one’s own nursing and midwifery practice and professional growth as a learner, clinician and leader.',
  'Participate in the advancement of the profession to improve health care for the betterment of the global society.',
];

export default function ObjectivesPage() {
  usePageTitle('Objectives');
  return (
    <>
      <PageHero image="images/photogallery/3.jpg" title="Objectives" />
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            title="Program Objectives"
            subtitle="After the completion of the course, students will be able to:"
          />
          <div className="grid sm:grid-cols-2 gap-x-14">
            {OBJECTIVES.map((text, i) => (
              <div key={text} className="flex gap-5 py-6 border-b border-forest/10">
                <div
                  className="font-display text-5xl leading-none w-16 flex-shrink-0 text-gold"
                  style={{ WebkitTextStroke: '1.5px #1F9D4F' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <p className="text-slate leading-relaxed pt-1">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
