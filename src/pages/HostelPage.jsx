import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';

const HOSTEL_FACILITIES = [
  'The hostel rooms are spacious, clean, and well maintained with attached bathrooms.',
  'The rooms are available on single occupancy basis as well as on sharing basis.',
  'Each room is furnished with beds, wardrobes, study tables, chairs and air-cooler.',
  'Heaters have been installed in all the hostels to supply hot water conserving electricity.',
  'Water purifiers and water coolers are installed to provide potable water.',
  'Round the clock power back-up helps students to study without interruption.',
  'Each hostel has a visitor’s room.',
  'Laundry facility is available in-house with commercial washing machine and tumble drier.',
  'Spacious dining rooms and modern kitchens ensure that students are served with nutritious food in a good ambiance.',
  'A dedicated team of wardens and caretakers helps and resolves the problems of the boarders.',
  'Hygienic Mess serving quality food (all messes are laced with automated equipment and automatic chapatti making machines).',
  'Recreation room (with subscription to major daily national newspapers and magazines, indoor games and LCD TV).',
];

const AUDITORIUM = [
  'In campus.',
  'Seating capacity of approximately 500 individuals.',
  'Air conditioned.',
  'Sound amplification.',
  'Electronically equipped with modern audio visual aids.',
  'Architected for clear vision, sound and comprehension.',
  'Green rooms with appropriate preparation facilities.',
];

const CANTEEN = [
  'Food variety options.',
  'Availability for all.',
  'Subsidized cost and economical rates.',
  'Spacious and comfortable seating.',
  'Hygiene maintenance.',
];

function Tick() {
  return (
    <span className="w-5 h-5 mt-0.5 rounded-full bg-forest-600 text-white text-[11px] flex items-center justify-center flex-shrink-0">
      ✓
    </span>
  );
}

function InfoCard({ icon, title, id, children }) {
  return (
    <div id={id} className="bg-white rounded-3xl p-8 border border-forest/8 shadow-sm">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-display font-bold text-forest text-xl mb-3">{title}</h3>
      {children}
    </div>
  );
}

function PointList({ items }) {
  return (
    <ul className="space-y-2 text-sm text-slate">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="text-forest-600 font-bold">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function HostelPage() {
  usePageTitle('Hostel & Campus Facilities');
  return (
    <>
      <PageHero image="images/building.jpg" title="Hostel & Campus Facilities" crumb="Hostel" />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Hostel Accommodation & Mess Facility" />
          <div className="max-w-4xl mx-auto space-y-4 text-slate leading-relaxed text-[17px] mb-10">
            <p>
              Separate hostels for Boys &amp; Girls with shared accommodation, and mess facilities, are available for
              both Boys &amp; Girls.
            </p>
            <p>
              The campus has the uniqueness of many state-of-the-art buildings, sprawling lawns and well maintained
              playgrounds along with supporting facilities. It has been planned, designed and constructed to address
              broader issues that relate to resource and energy conservation.
            </p>
            <p>
              We call our hostels home for students. The hostels at campus are a home away from home, with the onus of
              developing the students academically, strengthening their culture and taking care of their physical
              fitness. Life in hostel is a stepping stone to further independence, an essential right for many, enabling
              them to reach out to their destiny. The following facilities are available in the hostel.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm">
            {HOSTEL_FACILITIES.map((item) => (
              <li key={item} className="bg-white border border-forest/8 rounded-xl px-4 py-3 flex items-start gap-3">
                <Tick />
                <span className="text-slate">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 bg-ivory-paper">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          <InfoCard icon="🍽️" title="Mess">
            <p className="text-sm text-slate leading-relaxed">
              A separate well-furnished Mess for boys and girls is available in the college campus, which is spacious
              and well ventilated. Students are given ozonised, purified water and hygienically prepared, high quality
              vegetarian and non-vegetarian food.
            </p>
          </InfoCard>
          <InfoCard icon="🏸" title="Indoor & Outdoor Games">
            <p className="text-sm text-slate leading-relaxed">
              Students have facilities for indoor and outdoor games. Other recreational facilities like Gym, colour TV,
              LCD Projector, Multiple Theater, Wi-Fi Zone (Campus) etc. are also provided.
            </p>
          </InfoCard>
          <InfoCard icon="🚌" title="Transportation">
            <p className="text-sm text-slate leading-relaxed">
              Our Institute has its own buses for safe transport for outreach services and observational visits for
              students and staff. Every year students are also taken on an educational trip, and on observational visits
              to places like a milk dairy, orphanage homes, old age homes, TB centre, cold storage plant, Deaf and Dumb
              schools and water purification plant.
            </p>
          </InfoCard>
          <InfoCard icon="🎭" title="Auditorium" id="auditorium">
            <PointList items={AUDITORIUM} />
          </InfoCard>
          <InfoCard icon="☕" title="Canteen">
            <PointList items={CANTEEN} />
          </InfoCard>
        </div>
      </section>
    </>
  );
}
