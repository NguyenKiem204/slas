export function StatCard({ label, value, change, icon: Icon }) {
  const isPositive = change.startsWith('+')

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-slate-500">
            {label}
          </p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{value}</p>
        </div>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-slas-primary/10 text-slas-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <p
        className={`mt-5 text-sm font-medium ${
          isPositive ? 'text-emerald-700' : 'text-amber-700'
        }`}
      >
        {change} so với tháng trước
      </p>
    </article>
  )
}
