import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';

export default function CurricularPage() {
  usePageTitle('Curricular Zone');
  return (
    <>
      <PageHero
        image="images/Amaltas%20Nursing%20Curricular.jpg"
        title="Curricular Zone"
        parent={{ label: 'Infrastructure', to: '/facilities' }}
      />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm">
              <div className="w-12 h-1 bg-gold rounded mb-5"></div>
              <h2 className="font-display text-2xl font-bold text-forest mb-4">Lecture Hall</h2>
              <p className="text-slate leading-relaxed">
                All lecture halls are equipped with Smart boards, LCD Projector, well ventilated and comfortable seating
                facility for effective teaching and learning experience.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm">
              <div className="w-12 h-1 bg-gold rounded mb-5"></div>
              <h2 className="font-display text-2xl font-bold text-forest mb-4">Institute Library</h2>
              <p className="text-slate leading-relaxed">
                The library is having seating capacity of 150 students, well ventilated spacious and stocked, equipped
                with more than 5762 Books with 750 Titled Nursing Books &amp; More than 600 reference Books, National
                and International E-Journals, Newspapers, Periodicals &amp; Magazines. E-Journals can be accessed
                through internet using software.
              </p>
            </div>
          </div>
          <SectionHeading title="Available Labs" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">Nursing Foundation Lab</h3>
              <p className="text-slate text-sm leading-relaxed">
                Including Adult Health Nursing &amp; Advance Nursing Lab. Fully equipped with 15 demonstration beds,
                advanced mannequins/simulators, IV Hands, I/M Injection Modules, Adult CPR Dummy, Endotracheal
                Intubation dummy, sufficient instruments, articles, linens with furniture as per INC sanctions.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">Community Health Nursing Lab</h3>
              <p className="text-slate text-sm leading-relaxed">
                College lab having a community set-up and 60 Community bags with full articles required for Rural &amp;
                Urban Community Practice.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">Nutrition Lab</h3>
              <p className="text-slate text-sm leading-relaxed">
                Facility for imparting basic knowledge of various methods of cooking for healthy as well as sick
                patients. Equipped with cooking cutlery, plates, trays, dietetic scales, utensils, Microwave,
                Refrigerator, Food Items, Mixer Grinder with Storage Facility &amp; sufficient Gas Stoves.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">Obstetric &amp; Gynaecology Lab</h3>
              <p className="text-slate text-sm leading-relaxed">
                Equipped with antenatal examination simulator, Gynaecological examination model, delivery model, Charts
                and other equipment. Maternal and Child health is given prime attention.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">Child Health Nursing Lab</h3>
              <p className="text-slate text-sm leading-relaxed">
                Pediatric bed with neonatal, infant, Pre-school baby models, Child CPR model, incubator, Photo therapy
                machine and various articles and instruments needed for child health care and treatment.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">Pre Clinical Science Lab</h3>
              <p className="text-slate text-sm leading-relaxed">
                Equipped with anatomy and physiology models, bones, skeletons, Charts and other equipment needed for lab
                investigations with adequate seating capacity.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">Computer Lab</h3>
              <p className="text-slate text-sm leading-relaxed">
                Well established computer lab with internet facility accessible to all learners to keep themselves
                updated with the current trends &amp; technologies in nursing.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">A.V. Aid Lab</h3>
              <p className="text-slate text-sm leading-relaxed">
                Audio, Video &amp; Audio-video equipment, VCR, TV, LCD Projectors &amp; Other Projected and
                Non-projected AIDS which enhance teaching and learning activity.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-forest/8 shadow-sm lift">
              <h3 className="font-display font-bold text-forest text-lg mb-3">Multipurpose Hall (Auditorium)</h3>
              <p className="text-slate text-sm leading-relaxed">
                5000 sq. feet multipurpose hall which is furnished, well-ventilated, having sound system facility used
                for examinations, meetings &amp; other activities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
