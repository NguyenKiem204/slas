import { toConfidenceLabel } from '../../utils/formatters'

const statusStyles = {
  'Đang RAG': 'bg-blue-50 text-blue-700 ring-blue-200',
  'Cần soát xét': 'bg-amber-50 text-amber-700 ring-amber-200',
  'Hoàn tất': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
}

export function CaseTable({ cases }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-lg font-semibold text-slate-950">Hồ sơ gần đây</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-[0.05em] text-slate-500">
            <tr>
              <th className="px-5 py-3">Mã hồ sơ</th>
              <th className="px-5 py-3">Nội dung</th>
              <th className="px-5 py-3">Trạng thái</th>
              <th className="px-5 py-3">Tin cậy</th>
              <th className="px-5 py-3">Phụ trách</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cases.map((item) => (
              <tr key={item.id} className="odd:bg-white even:bg-slate-50/60">
                <td className="px-5 py-4 font-medium text-slate-950">{item.id}</td>
                <td className="px-5 py-4 text-slate-700">{item.title}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[item.status]}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 rounded-full bg-slate-200">
                      <div
                        className="h-2 rounded-full bg-slas-accent"
                        style={{ width: `${item.confidence}%` }}
                      />
                    </div>
                    <span className="font-medium text-slate-700">
                      {toConfidenceLabel(item.confidence)}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-700">{item.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
