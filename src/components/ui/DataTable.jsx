/** Rounded white table card. The first column is emphasised, as in the original design. */
export default function DataTable({ head, rows }) {
  return (
    <div className="bg-white rounded-3xl p-3 border border-forest/8 shadow-sm overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-forest text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-5 py-4 text-left">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('|')} className="border-b border-forest/5 hover:bg-ivory transition">
              {row.map((cell, i) => (
                <td key={i} className={i === 0 ? 'px-5 py-4 font-medium text-forest' : 'px-5 py-4 text-slate'}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
