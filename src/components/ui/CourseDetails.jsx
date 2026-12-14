import { COURSE_ELIGIBILITY } from '../../data/courseEligibility';

/** Expandable "Eligibility criteria (as per INC) & required documents" panel for one course on the Courses page. */
export default function CourseDetails({ course }) {
  const data = COURSE_ELIGIBILITY[course];
  if (!data) return null;
  return (
    <details className="group mt-10 bg-white rounded-3xl border border-forest/10 shadow-sm open:shadow-md">
      <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-6 sm:px-8 py-5 font-display text-lg font-bold text-forest">
        <span>Eligibility Criteria (as per INC){data.documents ? ' & Required Documents' : ''}</span>
        <span className="w-9 h-9 rounded-full bg-forest text-gold flex items-center justify-center text-xl transition group-open:rotate-45 flex-shrink-0">
          +
        </span>
      </summary>
      <div className="px-6 sm:px-8 pb-8 grid lg:grid-cols-[1.4fr_1fr] gap-8 text-sm text-slate leading-relaxed">
        <div className="space-y-5">
          {data.eligibility.map((block, i) => (
            <div key={i}>
              {block.heading && <h4 className="font-semibold text-forest mb-2">{block.heading}</h4>}
              {block.items && (
                <ul className={block.sub ? 'grid sm:grid-cols-2 gap-x-6 gap-y-1 pl-6' : 'space-y-2'}>
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-forest-600 font-bold">{block.sub ? '–' : '•'}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {block.table && (
                <table className="my-3 w-full max-w-xs border border-forest/10 rounded-xl overflow-hidden">
                  <tbody>
                    {block.table.map(([subject, marks]) => (
                      <tr key={subject} className="border-b border-forest/10 last:border-0">
                        <td className="px-3 py-1.5 font-medium text-forest">{subject}</td>
                        <td className="px-3 py-1.5 text-right">{marks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {block.text?.map((t) => (
                <p key={t} className="mt-2">
                  {t}
                </p>
              ))}
            </div>
          ))}
        </div>
        {data.documents && (
          <div className="bg-ivory rounded-2xl p-5 self-start">
            <h4 className="font-semibold text-forest mb-3">Required Documents</h4>
            <ol className="list-decimal pl-5 space-y-1.5">
              {data.documents.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </details>
  );
}
