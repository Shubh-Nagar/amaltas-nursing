import PageHero from '../components/ui/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';

export default function CoCurricularPage() {
  usePageTitle('Co-Curricular Zone');
  return (
    <>
      <PageHero
        image="images/Amaltas%20Nursing%20Co-Curricular.jpg"
        title="Co-Curricular Zone"
        parent={{ label: 'Infrastructure', to: '/facilities' }}
      />
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-forest/8 shadow-sm lift">
              <div className="w-14 h-14 rounded-2xl bg-gold text-forest flex items-center justify-center text-2xl mb-6">
                🏸
              </div>
              <h2 className="font-display text-2xl font-bold text-forest mb-4">Recreational Activities</h2>
              <p className="text-slate leading-relaxed">
                Facilities of Indoor and Outdoor games like chess, badminton, Carom, Volley Ball, handball, Tennis,
                Cricket, Hockey and Football are available for the Nursing students. One hour of outdoor activity per
                day is promoted for better physical health of students.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-forest/8 shadow-sm lift">
              <div className="w-14 h-14 rounded-2xl bg-gold text-forest flex items-center justify-center text-2xl mb-6">
                🎭
              </div>
              <h2 className="font-display text-2xl font-bold text-forest mb-4">Cultural Activities</h2>
              <p className="text-slate leading-relaxed">
                Cultural Programmes are organized on various occasions. The students are encouraged to participate in
                dance, skits, mime shows etc. and also motivated to celebrate various events like Diwali, Holi,
                Christmas, Children's Day &amp; Teachers' Day which help to promote inherent talent of the Nursing
                students.
              </p>
            </div>
          </div>
          <div className="mt-12 bg-forest text-white rounded-3xl p-8 sm:p-10 text-center">
            <h3 className="font-display text-2xl font-bold mb-3">Holistic Development</h3>
            <p className="text-white/85 max-w-2xl mx-auto leading-relaxed">
              At Amaltas Institute of Nursing Sciences, co-curricular activities are an integral part of student life.
              We believe in nurturing not just skilled nurses but well-rounded individuals with strong physical fitness,
              creativity and social values.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
