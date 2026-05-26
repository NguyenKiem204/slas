import { MaterialIcon } from '../components/common/MaterialIcon'
import { auditRows, chartBars, legalUpdates, summaryCards } from '../data/dashboardOverviewData'

function SummaryCard({ card }) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-slas-outline bg-white p-6 transition-shadow hover:shadow-lg">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <MaterialIcon className={`rounded-lg p-2 ${card.iconClass}`}>{card.icon}</MaterialIcon>
          <span className={`text-sm font-bold ${card.delta.startsWith('+') ? 'text-green-600' : 'text-slas-on-variant'}`}>
            {card.delta}
          </span>
        </div>
        <h3 className="text-sm text-slas-on-variant">{card.label}</h3>
        <p className="text-[28px] font-semibold text-slas-primary">{card.value}</p>
      </div>
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slas-surface-container">
        <div className={`h-full ${card.barClass}`} style={{ width: card.progress }} />
      </div>
    </div>
  )
}

export function DashboardPage() {
  return (
    <section className="mx-auto w-full max-w-[1440px] p-4 md:p-6">
      <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-4">
        {summaryCards.map((card) => (
          <SummaryCard card={card} key={card.label} />
        ))}

        <div className="ai-gradient-bg group relative flex flex-col justify-between overflow-hidden rounded-lg p-6 text-white shadow-xl">
          <div className="absolute -bottom-4 -right-4 opacity-10 transition-transform duration-500 group-hover:rotate-12">
            <MaterialIcon className="text-[120px]">auto_awesome</MaterialIcon>
          </div>
          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-2">
              <MaterialIcon className="[font-variation-settings:'FILL'_1]">auto_awesome</MaterialIcon>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                AI Prediction
              </span>
            </div>
            <h3 className="text-sm text-[#d5e3ff]/80">Tỷ lệ thắng dự kiến</h3>
            <p className="text-[32px] font-bold">78.5%</p>
          </div>
          <button className="relative z-10 mt-4 w-full rounded-lg bg-white/20 py-2 text-center text-xs backdrop-blur-md transition-colors hover:bg-white/30" type="button">
            Chi tiết phân tích AI
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-slas-outline bg-white p-6 shadow-sm lg:col-span-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-medium text-slas-primary">Biểu đồ hoạt động tra cứu</h3>
              <p className="text-sm text-slas-on-variant">Thống kê 7 ngày gần nhất</p>
            </div>
            <select className="rounded-lg border-none bg-slas-surface-container text-sm text-slas-on-surface focus:ring-slas-primary">
              <option>Theo tuần</option>
              <option>Theo tháng</option>
            </select>
          </div>
          <div className="relative flex h-64 items-end justify-between gap-2 px-4">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
              <svg className="h-full w-full px-4" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M0,80 Q15,40 30,60 T60,30 T100,50" fill="none" stroke="#022448" strokeWidth="2" />
                <path d="M0,80 Q15,40 30,60 T60,30 T100,50 V100 H0 Z" fill="url(#grad)" opacity="0.5" />
                <defs>
                  <linearGradient id="grad" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#022448" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#022448" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            {chartBars.map(([day, value, height], index) => (
              <div
                className={`group relative w-12 cursor-pointer rounded-t-lg transition-all ${
                  index === chartBars.length - 1 ? 'bg-slas-primary' : 'bg-slas-primary-fixed/70 hover:bg-slas-primary'
                }`}
                key={day}
                style={{ height }}
              >
                <div className={`absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-slas-primary px-2 py-1 text-[10px] text-white transition-opacity ${
                  index === chartBars.length - 1 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}>
                  {value}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between px-4 text-xs text-slas-on-variant">
            {chartBars.map(([day]) => (
              <span key={day}>{day}</span>
            ))}
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-lg border border-slas-outline bg-white p-6 shadow-sm lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-medium text-slas-primary">Văn bản mới nhất</h3>
            <span className="rounded-full bg-slas-primary-container px-2 py-1 text-[10px] font-bold uppercase text-[#8aa4cf]">
              Live
            </span>
          </div>
          <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto pr-2">
            {legalUpdates.map(([code, title, time, color]) => (
              <div className={`group cursor-pointer rounded-r-lg border-l-4 ${color} bg-slas-surface-low p-3 transition-colors hover:bg-slas-surface-container`} key={code}>
                <p className="mb-1 text-[10px] font-bold text-slas-on-variant">{code}</p>
                <h4 className="line-clamp-2 text-sm font-bold">{title}</h4>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] italic text-slas-on-variant">{time}</span>
                  <MaterialIcon className="text-base transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </MaterialIcon>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full rounded-lg border border-slas-primary-container py-2 text-center text-sm font-bold text-slas-primary hover:underline" type="button">
            Xem tất cả văn bản
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-slas-outline bg-white shadow-sm lg:col-span-12">
          <div className="flex items-center justify-between border-b border-slas-outline px-6 py-4">
            <h3 className="text-xl font-medium text-slas-primary">Nhật ký hoạt động (Audit Trail)</h3>
            <button className="flex items-center gap-1 rounded-lg px-3 py-1 text-sm text-slas-primary transition-colors hover:bg-slas-primary-fixed" type="button">
              <MaterialIcon className="text-lg">filter_list</MaterialIcon>
              Lọc dữ liệu
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="bg-slas-surface-low text-xs font-bold uppercase tracking-wider text-slas-on-variant">
                <tr>
                  <th className="px-6 py-3">Thời gian</th>
                  <th className="px-6 py-3">Người thực hiện</th>
                  <th className="px-6 py-3">Hành động</th>
                  <th className="px-6 py-3">Đối tượng</th>
                  <th className="px-6 py-3">Trạng thái</th>
                  <th className="px-6 py-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {auditRows.map(([time, initials, user, action, target, status], index) => (
                  <tr className={`border-b border-slas-outline transition-colors hover:bg-slas-surface-container/50 ${index % 2 ? 'bg-slas-surface-low/30' : ''}`} key={`${time}-${action}`}>
                    <td className="px-6 py-4 text-slas-on-variant">{time}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slas-primary text-[10px] text-white">
                          {initials}
                        </div>
                        {user}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-slas-primary">{action}</td>
                    <td className="px-6 py-4">{target}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${status === 'Đang chờ' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                        {status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slas-on-variant hover:text-slas-primary" type="button" aria-label="Thao tác">
                        <MaterialIcon>more_vert</MaterialIcon>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slas-outline p-6 text-sm text-slas-on-variant">
            <span>Hiển thị 4 trên 128 hoạt động</span>
            <div className="flex gap-2">
              <button className="rounded-lg border border-slas-outline p-2 opacity-50" disabled type="button">
                <MaterialIcon>chevron_left</MaterialIcon>
              </button>
              <button className="rounded-lg border border-slas-outline p-2 hover:bg-slas-surface-container" type="button">
                <MaterialIcon>chevron_right</MaterialIcon>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
