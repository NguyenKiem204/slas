export function InsightPanel({ insights }) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-slate-950">Gợi ý AI</h2>
      <div className="mt-5 space-y-4">
        {insights.map((insight) => {
          const Icon = insight.icon

          return (
            <article key={insight.title} className="rounded-lg bg-slate-50 p-4">
              <div className="flex gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-slas-primary to-slas-accent text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-950">{insight.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {insight.description}
                  </p>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </aside>
  )
}
