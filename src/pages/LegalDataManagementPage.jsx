import { FormField } from '../components/common/FormField'
import { MaterialIcon } from '../components/common/MaterialIcon'
import { StatusBadge } from '../components/common/StatusBadge'
import { chunks, dataLinks, documentQueue, pipelineSteps } from '../data/legalDataManagementData'

function PipelineCard({ step }) {
  const [code, title, desc, icon, status, progress] = step

  return (
    <article className="rounded-lg border border-slas-outline bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slas-secondary-container text-slas-primary">
            <MaterialIcon>{icon}</MaterialIcon>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-black text-slas-primary">{code}</p>
            <h3 className="truncate text-base font-bold">{title}</h3>
          </div>
        </div>
        <StatusBadge className="shrink-0 text-[11px]" status={status} />
      </div>
      <p className="min-h-10 text-sm leading-relaxed text-slas-on-variant">{desc}</p>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-[11px] font-bold text-slas-on-variant">
          <span>Hoàn tất</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slas-surface-container">
          <div className="h-full rounded-full bg-slas-primary" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </article>
  )
}

export function LegalDataManagementPage() {
  return (
    <main className="flex-1 overflow-y-auto bg-slas-surface p-4 md:p-6">
      <div className="mx-auto max-w-[1500px] space-y-6">
        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="rounded-lg border border-slas-outline bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slas-primary">Pipeline dữ liệu pháp lý</h2>
                <p className="mt-1 text-sm text-slas-on-variant">
                  Quản lý toàn bộ vòng đời dữ liệu từ import, OCR, làm sạch, metadata, cấu trúc, chunking đến liên kết tri thức.
                </p>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 rounded-lg border border-slas-primary px-4 py-2 text-sm font-bold text-slas-primary hover:bg-slas-primary/5" type="button">
                  <MaterialIcon className="text-base">sync</MaterialIcon>
                  Cập nhật bán tự động
                </button>
                <button className="flex items-center gap-2 rounded-lg bg-slas-primary px-4 py-2 text-sm font-bold text-white hover:bg-[#082f55]" type="button">
                  <MaterialIcon className="text-base">add</MaterialIcon>
                  Import dữ liệu
                </button>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-lg bg-slas-surface-low p-4">
                <p className="text-xs font-bold uppercase text-slas-on-variant">Tài liệu đã index</p>
                <p className="mt-2 text-3xl font-black text-slas-primary">18.420</p>
              </div>
              <div className="rounded-lg bg-slas-surface-low p-4">
                <p className="text-xs font-bold uppercase text-slas-on-variant">Chunks vector hóa</p>
                <p className="mt-2 text-3xl font-black text-slas-primary">1.86M</p>
              </div>
              <div className="rounded-lg bg-slas-surface-low p-4">
                <p className="text-xs font-bold uppercase text-slas-on-variant">Cần kiểm duyệt</p>
                <p className="mt-2 text-3xl font-black text-[#a15c00]">126</p>
              </div>
            </div>
          </div>

          <aside className="rounded-lg border border-slas-outline bg-white p-5 shadow-sm">
            <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-slas-primary">
              <MaterialIcon>cloud_upload</MaterialIcon>
              Nguồn import
            </h3>
            <div className="space-y-3">
              {['Luật / nghị định / thông tư', 'Án lệ', 'Bản án công khai', 'Case nội bộ'].map((item, index) => (
                <label className="flex items-center justify-between rounded-lg border border-slas-outline px-3 py-2" key={item}>
                  <span className="text-sm font-semibold">{item}</span>
                  <input className="h-4 w-4 accent-slas-primary" defaultChecked={index < 3} type="checkbox" />
                </label>
              ))}
            </div>
          </aside>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pipelineSteps.map((step) => (
            <PipelineCard key={step[0]} step={step} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="space-y-6">
            <section className="overflow-hidden rounded-lg border border-slas-outline bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slas-outline px-5 py-4">
                <div>
                  <h2 className="text-lg font-bold text-slas-primary">Kho dữ liệu đang xử lý</h2>
                  <p className="text-sm text-slas-on-variant">Theo dõi trạng thái tài liệu, OCR, metadata, chunking và hiệu lực.</p>
                </div>
                <button className="rounded-lg border border-slas-outline px-3 py-2 text-sm font-bold hover:bg-slas-surface-container" type="button">
                  Lọc
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] text-left text-sm">
                  <thead className="bg-slas-surface-low text-xs uppercase text-slas-on-variant">
                    <tr>
                      <th className="px-5 py-3">Tài liệu</th>
                      <th className="px-4 py-3">Loại</th>
                      <th className="px-4 py-3">Nguồn</th>
                      <th className="px-4 py-3">Trạng thái</th>
                      <th className="px-4 py-3">Chunk</th>
                      <th className="px-4 py-3">Cập nhật</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slas-outline">
                    {documentQueue.map((doc) => (
                      <tr className="hover:bg-slas-surface-low" key={doc.name}>
                        <td className="max-w-[280px] px-5 py-4">
                          <p className="font-bold text-slas-primary">{doc.name}</p>
                          <p className="mt-1 text-xs text-slas-on-variant">{doc.progress}</p>
                        </td>
                        <td className="px-4 py-4 font-semibold">{doc.type}</td>
                        <td className="px-4 py-4 text-slas-on-variant">{doc.source}</td>
                        <td className="px-4 py-4">
                          <StatusBadge className="text-xs" status={doc.status} />
                        </td>
                        <td className="px-4 py-4 font-bold">{doc.chunks}</td>
                        <td className="px-4 py-4 text-slas-on-variant">{doc.updated}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-slas-outline bg-white p-5 shadow-sm">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slas-primary">
                  <MaterialIcon>segment</MaterialIcon>
                  Chunking & vector hóa
                </h2>
                <div className="space-y-3">
                  {chunks.map(([id, text, source, confidence]) => (
                    <div className="rounded-lg border border-slas-outline p-3" key={id}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-bold text-slas-primary">{id}</span>
                        <span className="rounded bg-slas-surface-container px-2 py-1 text-[11px] font-bold text-slas-on-variant">
                          confidence {confidence}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed">{text}</p>
                      <p className="mt-2 text-xs font-semibold text-slas-on-variant">{source}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-slas-outline bg-white p-5 shadow-sm">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slas-primary">
                  <MaterialIcon>account_tree</MaterialIcon>
                  Cấu trúc tài liệu
                </h2>
                <div className="rounded-lg border border-slas-outline bg-slas-surface-low p-4 text-sm">
                  {['Phần I. Quy định chung', 'Chương II. Hợp đồng', 'Mục 3. Nghĩa vụ thanh toán', 'Điều 306. Lãi chậm thanh toán', 'Khoản 1. Quyền yêu cầu tiền lãi', 'Điểm a. Căn cứ tính lãi'].map((item, index) => (
                    <div className="flex items-center gap-3 border-l border-slas-outline py-2" key={item} style={{ marginLeft: `${index * 14}px` }}>
                      <span className="h-2 w-2 rounded-full bg-slas-primary" />
                      <span className="font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-lg border border-slas-outline bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slas-primary">
                <MaterialIcon>edit_note</MaterialIcon>
                Metadata editor
              </h2>
              <div className="space-y-4">
                <FormField label="Loại tài liệu">
                  <select className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary">
                    <option>Bản án công khai</option>
                    <option>Luật</option>
                    <option>Án lệ</option>
                    <option>Case nội bộ</option>
                  </select>
                </FormField>
                <FormField label="Lĩnh vực luật">
                  <input className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary" defaultValue="Dân sự, thương mại" />
                </FormField>
                <div className="grid grid-cols-2 gap-3">
                  <FormField label="Ngày hiệu lực">
                    <input className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary" defaultValue="01/08/2024" />
                  </FormField>
                  <FormField label="Trạng thái">
                    <select className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary">
                      <option>Còn hiệu lực</option>
                      <option>Hết hiệu lực</option>
                      <option>Sửa đổi</option>
                      <option>Thay thế</option>
                    </select>
                  </FormField>
                </div>
                <FormField label="Cơ quan ban hành">
                  <input className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary" defaultValue="Tòa án nhân dân tối cao" />
                </FormField>
                <FormField label="Tag">
                  <input className="w-full rounded-lg border border-slas-outline bg-slas-surface px-3 py-2 text-sm outline-none focus:border-slas-primary" defaultValue="hợp đồng, lãi chậm trả, nghĩa vụ thanh toán" />
                </FormField>
                <button className="w-full rounded-lg bg-slas-primary px-4 py-3 text-sm font-bold text-white hover:bg-[#082f55]" type="button">
                  Lưu metadata
                </button>
              </div>
            </section>

            <section className="rounded-lg border border-slas-outline bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slas-primary">
                <MaterialIcon>hub</MaterialIcon>
                Liên kết dữ liệu
              </h2>
              <div className="space-y-3">
                {dataLinks.map(([law, article, target, reason]) => (
                  <div className="rounded-lg border border-slas-outline p-3" key={`${law}-${target}`}>
                    <div className="flex items-center gap-2 text-sm font-bold text-slas-primary">
                      <span>{law}</span>
                      <MaterialIcon className="text-base">arrow_forward</MaterialIcon>
                      <span>{target}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slas-on-variant">{article} · {reason}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-[#f1c36d] bg-[#fff9eb] p-5">
              <h2 className="mb-2 flex items-center gap-2 text-base font-bold text-[#7a4c00]">
                <MaterialIcon>rule</MaterialIcon>
                Hàng đợi kiểm duyệt OCR
              </h2>
              <p className="text-sm leading-relaxed text-[#7a4c00]">
                42 đoạn OCR có confidence thấp hơn 0.7 cần luật sư hoặc quản trị viên duyệt trước khi đưa vào RAG/vector store.
              </p>
              <button className="mt-4 rounded-lg bg-[#7a4c00] px-4 py-2 text-sm font-bold text-white" type="button">
                Mở hàng đợi duyệt
              </button>
            </section>
          </aside>
        </section>
      </div>
    </main>
  )
}
