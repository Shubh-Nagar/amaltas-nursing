import SectionHeading from './SectionHeading';

const APPROVALS = [
  { title: 'INC Approved', body: 'Indian Nursing Council', accent: 'border-l-forest-600' },
  { title: 'MPNRC', body: 'M.P. Nurses Registration', accent: 'border-l-gold' },
  { title: 'UGC Recognized', body: 'Amaltas University', accent: 'border-l-gold' },
  { title: '1500+ Beds', body: 'Teaching Hospital', accent: 'border-l-forest-600' },
];

/** "Approvals & Recognition" strip shared by the About and Details of Institution pages. */
export default function ApprovalsSection() {
  return (
    <section className="py-16 bg-ivory-paper">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title="Approvals & Recognition" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {APPROVALS.map((a) => (
            <div
              key={a.title}
              className={`bg-white rounded-2xl p-5 border border-forest/8 border-l-4 ${a.accent} shadow-sm`}
            >
              <div className="font-bold text-forest">{a.title}</div>
              <div className="text-xs text-slate mt-1">{a.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
