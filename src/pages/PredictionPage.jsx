import { MaterialIcon } from '../components/common/MaterialIcon'
import { predictionFactors, similarPrecedents } from '../data/predictionData'

export function PredictionPage() {
  return (
    <>
      <main className="flex-1 overflow-y-auto bg-slas-surface p-4 md:p-6">
        <div className="mx-auto max-w-[1440px] space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-lg border border-slas-outline bg-white p-6 md:col-span-4">
              <MaterialIcon className="absolute right-3 top-3 text-4xl text-slas-primary opacity-20">auto_awesome</MaterialIcon>
              <div className="relative h-40 w-40">
                <svg className="h-full w-full -rotate-90">
                  <circle className="text-slas-surface-container" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeWidth="12" />
                  <circle className="text-slas-primary" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeDasharray="439.8" strokeDashoffset="57.2" strokeLinecap="round" strokeWidth="12" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold text-slas-primary">87%</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slas-on-variant">Độ tin cậy</span>
                </div>
              </div>
              <p className="mt-4 text-center text-sm italic text-slas-on-variant">
                Dựa trên phân tích 1,240 án lệ tương tự
              </p>
            </div>

            <div className="rounded-lg border border-slas-outline bg-white p-6 md:col-span-8">
              <h3 className="mb-4 flex items-center gap-2 text-xl font-bold">
                <MaterialIcon className="text-slas-primary">analytics</MaterialIcon>
                Các yếu tố ảnh hưởng chính
              </h3>
              <div className="space-y-4">
                {predictionFactors.map(([label, delta, width, icon, barClass, iconClass]) => (
                  <div className="flex items-center gap-4" key={label}>
                    <div className="flex-1">
                      <div className="mb-1 flex justify-between">
                        <span className="text-sm font-medium">{label}</span>
                        <span className={`text-xs font-semibold ${delta.startsWith('-') ? 'text-slas-error' : 'text-slas-primary'}`}>{delta}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slas-surface-container">
                        <div className={`h-full rounded-full ${barClass}`} style={{ width }} />
                      </div>
                    </div>
                    <MaterialIcon className={iconClass}>{icon}</MaterialIcon>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <section className="space-y-6 lg:col-span-2">
              <div className="overflow-hidden rounded-lg border border-slas-outline bg-white">
                <div className="flex items-center gap-3 bg-slas-primary-container p-4">
                  <MaterialIcon className="text-[#8aa4cf]">gavel</MaterialIcon>
                  <h3 className="text-xl font-bold text-white">Lập luận Pháp lý (Cấu trúc IRAC)</h3>
                </div>
                <div className="space-y-8 p-6">
                  <section className="border-l-4 border-slas-primary pl-4">
                    <h4 className="mb-2 text-xs font-semibold uppercase text-slas-primary">Vấn đề (Issue)</h4>
                    <p>Liệu hành vi của bị đơn có cấu thành vi phạm hợp đồng kinh tế theo Điều 422 Bộ luật Dân sự 2015 hay không, khi điều kiện bất khả kháng chưa được chứng minh rõ ràng?</p>
                  </section>
                  <section className="border-l-4 border-slas-primary pl-4">
                    <h4 className="mb-2 text-xs font-semibold uppercase text-slas-primary">Quy tắc (Rule)</h4>
                    <div className="space-y-3 rounded-lg bg-slas-surface-low p-4 text-sm">
                      <p><b className="text-slas-primary">Điều 422:</b> Chấm dứt hợp đồng khi có thỏa thuận hoặc điều kiện khách quan.</p>
                      <p><b className="text-slas-primary">Nghị quyết 01/2019/NQ-HĐTP:</b> Hướng dẫn về bồi thường thiệt hại ngoài hợp đồng.</p>
                      <button className="flex items-center gap-1 text-xs font-semibold text-slas-primary hover:underline" type="button">
                        Xem 5 văn bản liên quan khác <MaterialIcon className="text-sm">open_in_new</MaterialIcon>
                      </button>
                    </div>
                  </section>
                  <section className="border-l-4 border-slas-primary pl-4">
                    <h4 className="mb-2 text-xs font-semibold uppercase text-slas-primary">Áp dụng (Application)</h4>
                    <div className="space-y-4">
                      <p>Dựa trên tài liệu thu thập, bị đơn không thông báo tình trạng đình trệ sản xuất trong vòng 48 giờ như cam kết tại Khoản 4 Điều 7 của Hợp đồng.</p>
                      <div className="rounded-r-lg border-l-4 border-[#aac7ff] bg-[#aac7ff]/20 p-4 italic">
                        "Sự kiện đứt gãy chuỗi cung ứng là có thật, nhưng việc thiếu thông báo kịp thời làm mất đi quyền miễn trừ trách nhiệm của bị đơn." - Trích dẫn logic AI.
                      </div>
                      <p>So sánh với thực tiễn xét xử, 85% trường hợp tương tự bị bác bỏ lý do bất khả kháng nếu nghĩa vụ thông báo không được thực hiện.</p>
                    </div>
                  </section>
                  <section className="border-l-4 border-slas-primary pl-4">
                    <h4 className="mb-2 text-xs font-semibold uppercase text-slas-primary">Kết luận (Conclusion)</h4>
                    <p className="text-xl font-bold text-slas-primary">Khả năng cao (87%) Tòa án sẽ tuyên bị đơn phải bồi thường thiệt hại và chịu phạt vi phạm hợp đồng.</p>
                  </section>
                </div>
              </div>
            </section>

            <aside className="space-y-6">
              <div className="rounded-lg border border-slas-outline bg-white p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-bold">
                  <MaterialIcon className="text-slas-primary">history_edu</MaterialIcon>
                  Án lệ tương tự
                </h3>
                <div className="space-y-4">
                  {similarPrecedents.map(([code, score, desc, date]) => (
                    <div className="group cursor-pointer rounded-lg border border-slas-outline p-3 transition-colors hover:bg-slas-surface-container" key={code}>
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-slas-primary">{code}</span>
                        <span className="rounded bg-slas-secondary-container px-2 py-0.5 text-xs font-semibold text-[#465c7f]">{score}</span>
                      </div>
                      <p className="mb-2 line-clamp-2 text-sm transition-colors group-hover:text-slas-primary">{desc}</p>
                      <div className="flex items-center gap-2 text-slas-on-variant">
                        <MaterialIcon className="text-sm">event</MaterialIcon>
                        <span className="text-xs">{date}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full rounded-lg border border-slas-primary py-2 text-sm text-slas-primary transition-all hover:bg-slas-primary hover:text-white" type="button">
                  Xem tất cả 12 bản án
                </button>
              </div>

              <div className="ai-gradient-bg relative h-48 overflow-hidden rounded-lg p-4 text-white">
                <MaterialIcon className="absolute right-4 top-4 text-7xl opacity-20">balance</MaterialIcon>
                <p className="absolute bottom-4 left-4 right-4 text-sm">Hệ thống RAG đang xử lý dữ liệu thời gian thực từ Thư viện Pháp luật.</p>
              </div>

              <div className="rounded-lg border border-slas-error/20 bg-slas-error-container p-4">
                <div className="mb-2 flex items-center gap-2 text-[#93000a]">
                  <MaterialIcon>warning</MaterialIcon>
                  <h4 className="text-xs font-bold uppercase">Miễn trừ trách nhiệm</h4>
                </div>
                <p className="text-sm leading-relaxed text-[#93000a]">
                  Kết quả dự đoán được thực hiện bởi AI dựa trên dữ liệu lịch sử. Nội dung này chỉ mang tính tham khảo và không thay thế tư vấn chuyên môn của luật sư.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <footer className="flex items-center justify-between border-t border-slas-outline bg-slas-surface-high px-4 py-4 md:px-8">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 rounded-full bg-slas-primary px-6 py-2 text-sm text-white transition-opacity hover:opacity-90" type="button">
            <MaterialIcon className="text-sm">picture_as_pdf</MaterialIcon>
            Xuất báo cáo pháp lý
          </button>
          <button className="flex items-center gap-2 rounded-full border border-slas-primary px-4 py-2 text-sm text-slas-primary transition-colors hover:bg-slas-primary/5" type="button">
            <MaterialIcon className="text-sm">share</MaterialIcon>
            Chia sẻ hồ sơ
          </button>
        </div>
        <div className="flex items-center gap-2 text-sm text-slas-on-variant">
          <span className="h-2 w-2 rounded-full bg-slas-primary" />
          Hệ thống AI đang sẵn sàng
        </div>
      </footer>
    </>
  )
}
