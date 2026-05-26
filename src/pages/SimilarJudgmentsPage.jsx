import { FormField } from '../components/common/FormField'
import { MaterialIcon } from '../components/common/MaterialIcon'
import { extractedFacts, judgmentMatches } from '../data/similarJudgmentsData'

function MatchCard({ judgment, featured = false }) {
  return (
    <article className={`rounded-lg border bg-white p-5 shadow-sm transition-colors hover:border-slas-primary ${featured ? 'border-slas-primary' : 'border-slas-outline'}`}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded bg-slas-secondary-container px-2 py-1 text-xs font-bold text-[#465c7f]">
              {judgment.level}
            </span>
            <span className="rounded bg-slas-surface-container px-2 py-1 text-xs font-bold text-slas-on-variant">
              {judgment.field}
            </span>
            <span className="text-xs font-semibold text-slas-on-variant">{judgment.date}</span>
          </div>
          <h3 className="text-lg font-bold leading-snug text-slas-primary">{judgment.title}</h3>
        </div>
        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-slas-primary text-white">
          <span className="text-xl font-black">{judgment.score}%</span>
          <span className="text-[10px] font-bold uppercase">Match</span>
        </div>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-slas-on-surface">{judgment.summary}</p>

      <div className="mb-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-lg bg-slas-surface-low p-3">
          <p className="text-[11px] font-bold uppercase text-slas-on-variant">Cấp tòa</p>
          <p className="mt-1 text-sm font-semibold">{judgment.court}</p>
        </div>
        <div className="rounded-lg bg-slas-surface-low p-3 md:col-span-2">
          <p className="text-[11px] font-bold uppercase text-slas-on-variant">Kết quả</p>
          <p className="mt-1 text-sm font-semibold">{judgment.result}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="mb-2 text-xs font-bold uppercase text-slas-on-variant">Dữ kiện AI so khớp</p>
        <div className="flex flex-wrap gap-2">
          {judgment.matchedFacts.map((fact) => (
            <span className="rounded-full border border-slas-outline bg-white px-3 py-1 text-xs font-semibold text-slas-primary" key={fact}>
              {fact}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-slas-outline pt-4 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-center gap-2 text-sm text-slas-on-variant">
          <MaterialIcon className="text-base">search</MaterialIcon>
          <span className="truncate">Từ khóa: {judgment.keywords.join(', ')}</span>
        </div>
        <a
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slas-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#082f55]"
          href={judgment.link}
          rel="noreferrer"
          target="_blank"
        >
          Xem bản án
          <MaterialIcon className="text-base">open_in_new</MaterialIcon>
        </a>
      </div>
    </article>
  )
}

export function SimilarJudgmentsPage() {
  return (
    <main className="flex-1 overflow-y-auto bg-slas-surface p-4 md:p-6">
      <div className="mx-auto grid max-w-[1500px] gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <aside className="space-y-4">
          <section className="rounded-lg border border-slas-outline bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slas-secondary-container text-slas-primary">
                <MaterialIcon>upload_file</MaterialIcon>
              </div>
              <div>
                <h2 className="text-lg font-bold text-slas-primary">Vụ án hiện tại</h2>
                <p className="text-sm text-slas-on-variant">Nhập nội dung hoặc import hồ sơ để AI trích xuất dữ kiện.</p>
              </div>
            </div>

            <div className="space-y-4">
              <FormField label="Tên vụ án / hồ sơ">
                <input
                  className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary"
                  defaultValue="Tranh chấp hợp đồng vay tài sản"
                />
              </FormField>
              <FormField label="Nội dung vụ việc">
                <textarea
                  className="min-h-44 w-full resize-none rounded-lg border border-slas-outline bg-slas-surface px-3 py-3 text-sm leading-relaxed outline-none focus:border-slas-primary"
                  defaultValue="Nguyên đơn yêu cầu bị đơn thanh toán khoản nợ gốc phát sinh từ hợp đồng vay tài sản, kèm lãi chậm trả. Hai bên có biên nhận giao tiền và tranh chấp về thời điểm phát sinh nghĩa vụ thanh toán."
                />
              </FormField>
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Ngày phát sinh">
                  <input className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary" defaultValue="20/12/2023" />
                </FormField>
                <FormField label="Loại vụ việc">
                  <select className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary">
                    <option>Dân sự</option>
                    <option>Kinh doanh thương mại</option>
                    <option>Lao động</option>
                    <option>Hành chính</option>
                  </select>
                </FormField>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 rounded-lg border border-slas-primary px-4 py-3 text-sm font-bold text-slas-primary transition-colors hover:bg-slas-primary/5" type="button">
                  <MaterialIcon className="text-base">attach_file</MaterialIcon>
                  Import hồ sơ
                </button>
                <button className="flex items-center justify-center gap-2 rounded-lg bg-slas-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#082f55]" type="button">
                  <MaterialIcon className="text-base">auto_awesome</MaterialIcon>
                  AI match
                </button>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-slas-outline bg-white p-5">
            <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slas-primary">
              <MaterialIcon>tune</MaterialIcon>
              Điều kiện tìm kiếm
            </h3>
            <div className="space-y-4">
              <FormField label="Nguồn dữ liệu">
                <select className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary">
                  <option>Công bố bản án của Tòa án</option>
                  <option>Kho nội bộ SLAS</option>
                </select>
              </FormField>
              <FormField label="Từ khóa trên cổng công bố">
                <input
                  className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary"
                  defaultValue="Số 13 ngày 26/03/2026"
                />
              </FormField>
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Từ ngày">
                  <input className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary" defaultValue="01/01/2020" />
                </FormField>
                <FormField label="Đến ngày">
                  <input className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary" defaultValue="21/05/2026" />
                </FormField>
              </div>
              <FormField label="Ngưỡng tương đồng">
                <input className="h-2 w-full accent-slas-primary" defaultValue="75" type="range" />
                <div className="mt-2 flex justify-between text-[11px] font-bold text-slas-on-variant">
                  <span>50%</span>
                  <span>75%</span>
                  <span>95%</span>
                </div>
              </FormField>
            </div>
          </section>
        </aside>

        <section className="min-w-0 space-y-5">
          <div className="rounded-lg border border-slas-outline bg-white p-5">
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slas-primary">Kết quả AI match bản án tương tự</h2>
                <p className="text-sm text-slas-on-variant">
                  So khớp theo dữ kiện, quan hệ pháp luật, yêu cầu khởi kiện, cấp tòa và kết quả xét xử.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-slas-primary-container px-4 py-2 text-sm font-bold text-white">
                <MaterialIcon className="text-base">verified</MaterialIcon>
                149.106 bản án đã lập chỉ mục
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-4">
              {extractedFacts.map(([label, value]) => (
                <div className="rounded-lg border border-slas-outline bg-slas-surface-low p-3" key={label}>
                  <p className="text-[11px] font-bold uppercase text-slas-on-variant">{label}</p>
                  <p className="mt-1 text-sm font-bold">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-slas-on-variant">
              Tìm thấy <b className="text-slas-primary">28</b> bản án phù hợp, hiển thị 3 kết quả có độ tương đồng cao nhất.
            </p>
            <div className="flex gap-2">
              <button className="rounded-lg border border-slas-outline bg-white px-3 py-2 text-sm font-semibold hover:bg-slas-surface-container" type="button">
                Xuất danh sách
              </button>
              <select className="rounded-lg border border-slas-outline bg-white px-3 py-2 text-sm font-semibold outline-none focus:border-slas-primary">
                <option>Match cao nhất</option>
                <option>Mới nhất</option>
                <option>Cùng cấp tòa</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {judgmentMatches.map((judgment, index) => (
              <MatchCard featured={index === 0} judgment={judgment} key={judgment.title} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
