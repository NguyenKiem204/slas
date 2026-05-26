import { MaterialIcon } from '../components/common/MaterialIcon'
import { analysisIssues, suggestedLegalDocs } from '../data/analysisData'

function DocumentViewer() {
  return (
    <section className="flex min-w-0 basis-3/5 flex-col border-r border-slas-outline bg-white">
      <div className="flex h-12 items-center justify-between border-b border-slas-outline bg-slas-surface-low px-5">
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slas-primary">Văn bản nguồn</span>
          <div className="flex rounded-md bg-slas-surface-high p-0.5">
            <button className="rounded bg-white px-3 py-1 text-xs font-bold shadow-sm" type="button">PDF</button>
            <button className="px-3 py-1 text-xs text-slas-on-variant" type="button">TEXT</button>
          </div>
        </div>
        <div className="flex items-center gap-3 text-slas-primary">
          <MaterialIcon className="text-lg">zoom_out</MaterialIcon>
          <span className="text-xs font-bold">100%</span>
          <MaterialIcon className="text-lg">zoom_in</MaterialIcon>
          <span className="h-4 w-px bg-slas-outline" />
          <MaterialIcon className="text-lg">print</MaterialIcon>
          <MaterialIcon className="text-lg">download</MaterialIcon>
        </div>
      </div>

      <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto bg-[#d0d2d4] px-6 py-8">
        <article className="mx-auto aspect-[210/297] w-[min(86%,760px)] overflow-hidden bg-white px-[9%] py-[10%] shadow-sm">
          <div className="mb-7 text-center font-serif">
            <p className="text-base font-bold uppercase leading-6">Cộng hòa xã hội chủ nghĩa Việt Nam</p>
            <p className="text-sm font-bold underline underline-offset-4">Độc lập - Tự do - Hạnh phúc</p>
          </div>
          <p className="mb-7 text-center font-serif text-xs italic">Hà Nội, ngày 15 tháng 08 năm 2024</p>
          <div className="mb-8 text-center font-serif">
            <h2 className="text-lg font-bold uppercase">Đơn khởi kiện</h2>
            <p className="mt-2 text-sm italic">(V/v: Tranh chấp hợp đồng mua bán hàng hóa và yêu cầu bồi thường thiệt hại)</p>
          </div>
          <div className="space-y-4 text-justify font-serif text-[14px] leading-[1.55]">
            <p><b>Kính gửi:</b> Tòa án nhân dân Quận Hoàn Kiếm, Thành phố Hà Nội.</p>
            <p><b>Người khởi kiện:</b> Công ty TNHH Giải pháp Công nghệ Alpha (Bên A).<br />Địa chỉ: Số 123 Phố Huế, phường Ngô Thì Nhậm, quận Hai Bà Trưng, Hà Nội.</p>
            <p><b>Người bị kiện:</b> Công ty CP Đầu tư Xây dựng Delta (Bên B).<br />Địa chỉ: Số 456 Đường Trần Hưng Đạo, quận Hoàn Kiếm, Hà Nội.</p>
            <p><b>Nội dung vụ việc:</b> Theo Hợp đồng số 45/2023/HĐMB ký ngày 10/10/2023 giữa Bên A và Bên B về việc cung cấp thiết bị viễn thông. Tổng giá trị hợp đồng là 5.000.000.000 VNĐ.</p>
            <p>Bên A đã thực hiện bàn giao đầy đủ thiết bị theo tiến độ vào ngày 20/12/2023 và có biên bản nghiệm thu ký xác nhận bởi hai bên.</p>
          </div>
        </article>
      </div>
    </section>
  )
}

function AnalysisPanel() {
  return (
    <section className="flex min-w-[390px] basis-2/5 flex-col bg-slas-surface">
      <div className="flex h-12 items-center justify-between border-b border-slas-outline bg-slas-surface-low px-5">
        <div className="flex items-center gap-2">
          <MaterialIcon className="text-slas-primary [font-variation-settings:'FILL'_1]">auto_awesome</MaterialIcon>
          <span className="text-xs font-bold uppercase tracking-wider text-slas-primary">Phân tích trí tuệ nhân tạo</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs italic text-slas-on-variant">Độ tin cậy: 98%</span>
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slas-outline">
            <div className="h-full w-[98%] bg-slas-primary" />
          </div>
        </div>
      </div>

      <div className="custom-scrollbar min-h-0 flex-1 space-y-5 overflow-y-auto p-5 pb-24">
        <div className="rounded-md border border-slas-outline bg-white p-5">
          <div className="mb-4 flex items-center gap-3">
            <MaterialIcon className="rounded bg-[#d8e0ea] p-2 text-slas-primary">summarize</MaterialIcon>
            <h3 className="text-lg font-bold">Tóm tắt vụ việc</h3>
          </div>
          <p className="text-sm leading-7 text-slas-on-surface">
            Tranh chấp phát sinh từ Hợp đồng mua bán thiết bị viễn thông (số 45/2023/HĐMB). Nguyên đơn yêu cầu Bị đơn thanh toán số nợ gốc 3 tỷ đồng và lãi chậm thanh toán. Bị đơn đã vi phạm nghĩa vụ thanh toán đợt cuối dù hàng đã được bàn giao và nghiệm thu đầy đủ.
          </p>
        </div>

        <div className="rounded-md border border-slas-outline bg-white p-5">
          <div className="mb-4 flex items-center gap-3">
            <MaterialIcon className="rounded bg-[#d8e0ea] p-2 text-slas-primary">troubleshoot</MaterialIcon>
            <h3 className="text-lg font-bold">Vấn đề pháp lý trích xuất</h3>
          </div>
          <ul className="space-y-4">
            {analysisIssues.map(([number, title, desc]) => (
              <li className="flex gap-3" key={title}>
                <span className="font-bold text-slas-primary">{number}</span>
                <div>
                  <p className="text-sm font-bold">{title}</p>
                  <p className="text-xs leading-5 text-slas-on-variant">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-md border border-slas-outline bg-white p-4">
            <p className="mb-3 text-[10px] font-bold uppercase text-slas-on-variant">Lĩnh vực liên quan</p>
            <div className="flex flex-wrap gap-2">
              {['Thương mại', 'Dân sự', 'Tố tụng'].map((tag) => (
                <span className="rounded-full border border-slas-primary/20 bg-slas-primary/10 px-2 py-1 text-[11px] font-bold text-slas-primary" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="rounded-md border border-slas-outline bg-white p-4">
            <p className="mb-3 text-[10px] font-bold uppercase text-slas-on-variant">Trạng thái rủi ro</p>
            <div className="flex items-start gap-2 text-xs font-bold text-orange-700">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-400" />
              Trung bình (Thủ tục tố tụng)
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-md border border-slas-outline bg-white">
          <div className="border-b border-slas-outline bg-slas-surface-high px-5 py-3">
            <h3 className="text-sm font-bold">Văn bản pháp luật đề xuất</h3>
          </div>
          {suggestedLegalDocs.map(([title, desc]) => (
            <div className="border-b border-slas-outline p-4 last:border-b-0" key={title}>
              <p className="text-sm font-bold text-slas-primary">{title}</p>
              <p className="mt-1 text-xs text-slas-on-variant">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-slas-outline bg-white p-4">
        <div className="flex gap-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-md border border-slas-primary px-4 py-3 text-sm font-bold text-slas-primary" type="button">
            <MaterialIcon>edit_note</MaterialIcon>
            Thêm ghi chú
          </button>
          <button className="ai-gradient-bg flex flex-[1.8] items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-bold text-white" type="button">
            <MaterialIcon className="[font-variation-settings:'FILL'_1]">auto_awesome</MaterialIcon>
            Tạo bản thảo phân tích
          </button>
        </div>
      </div>
    </section>
  )
}

export function AnalysisPage() {
  return (
    <div className="flex h-[calc(100vh-4rem)] min-h-[720px] overflow-hidden bg-white">
      <DocumentViewer />
      <AnalysisPanel />
    </div>
  )
}
