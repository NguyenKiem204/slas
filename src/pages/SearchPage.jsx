import { MaterialIcon } from '../components/common/MaterialIcon'
import { searchResults, searchSuggestions } from '../data/searchData'

function ResultCard({ result }) {
  const border = result.active ? 'border-l-4 border-l-slas-primary' : ''
  const color = result.tone === 'muted' ? 'text-slas-on-variant' : 'text-slas-primary'

  return (
    <article className={`group relative rounded-lg border border-slas-outline bg-white p-6 shadow-sm transition-all hover:shadow-md ${border}`}>
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <span className="rounded bg-slas-secondary-container px-2 py-0.5 text-[11px] font-bold uppercase text-[#465c7f]">
            {result.type}
          </span>
          <span className="rounded bg-slas-surface-container px-2 py-0.5 text-[11px] font-bold uppercase text-slas-on-variant">
            {result.area}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <div className={`flex items-center gap-1 ${color}`}>
              <MaterialIcon className="text-base">{result.active ? 'verified' : 'bolt'}</MaterialIcon>
              <span className="text-sm font-bold">{result.match}</span>
            </div>
            <div className="mt-1 h-1 w-20 overflow-hidden rounded-full bg-slas-surface-container">
              <div className={`h-full ${result.tone === 'muted' ? 'bg-slas-on-variant' : 'bg-slas-primary'}`} style={{ width: result.match.split('%')[0] + '%' }} />
            </div>
          </div>
          <button className="text-slas-on-variant transition-colors hover:text-slas-primary" type="button">
            <MaterialIcon>{result.active ? 'bookmark' : 'bookmark_add'}</MaterialIcon>
          </button>
        </div>
      </div>
      <h2 className="mb-3 cursor-pointer text-xl font-bold text-slas-on-surface transition-colors group-hover:text-slas-primary">
        {result.title}
      </h2>
      <div className="mb-4 rounded-lg border-l-2 border-slas-primary-fixed bg-slas-surface-low p-4">
        <p className="text-sm italic text-slas-on-variant">{result.excerpt}</p>
      </div>
      <div className="flex items-center justify-between gap-4 text-xs font-semibold text-slas-on-variant">
        <div className="flex flex-wrap gap-4">
          {result.dates.map((date) => (
            <span key={date}>{date}</span>
          ))}
        </div>
        <button className="flex items-center gap-1 text-slas-primary transition-all hover:gap-2" type="button">
          Xem chi tiết <MaterialIcon className="text-lg">arrow_forward</MaterialIcon>
        </button>
      </div>
    </article>
  )
}

export function SearchPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 p-4 md:p-8">
      <section className="rounded-lg border border-slas-outline bg-white p-6 shadow-sm transition-all hover:shadow-md">
        <div className="group relative flex items-center">
          <MaterialIcon className="absolute left-4 text-slas-primary opacity-60 transition-opacity group-focus-within:opacity-100">
            search
          </MaterialIcon>
          <input
            className="w-full rounded-lg border-2 border-slas-outline bg-slas-surface py-5 pl-12 pr-40 text-base outline-none transition-all focus:border-slas-primary focus:ring-0"
            placeholder="Nhập từ khóa hoặc mô tả tình huống pháp lý bằng ngôn ngữ tự nhiên..."
            type="text"
          />
          <button className="ai-gradient-bg absolute right-3 flex items-center gap-2 rounded-lg px-6 py-2.5 font-bold text-white transition-all hover:opacity-90 active:scale-95" type="button">
            <MaterialIcon>auto_awesome</MaterialIcon>
            Tìm kiếm AI
          </button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slas-on-variant">Gợi ý:</span>
          {searchSuggestions.map((item) => (
            <button className="rounded-full border border-slas-outline bg-slas-surface-container px-3 py-1 text-[13px] transition-colors hover:bg-slas-primary-container hover:text-white" key={item} type="button">
              {item}
            </button>
          ))}
        </div>
      </section>

      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="flex w-full flex-col gap-6 lg:w-72">
          <div className="rounded-lg border border-slas-outline bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slas-primary">Bộ lọc</h3>
              <button className="text-xs font-semibold text-slas-primary hover:underline" type="button">
                Xóa tất cả
              </button>
            </div>
            <div className="mb-6">
              <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slas-on-variant">Loại văn bản</label>
              <div className="flex flex-col gap-2">
                {['Luật / Bộ luật', 'Nghị định', 'Thông tư', 'Nghị quyết'].map((item, index) => (
                  <label className="group flex cursor-pointer items-center gap-3" key={item}>
                    <input className="h-4 w-4 rounded border-slas-outline text-slas-primary focus:ring-slas-primary" type="checkbox" defaultChecked={index === 1} />
                    <span className="text-sm transition-colors group-hover:text-slas-primary">{item}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slas-on-variant">Lĩnh vực</label>
              <select className="w-full rounded-lg border border-slas-outline bg-slas-surface p-2 text-sm focus:border-slas-primary focus:ring-slas-primary">
                <option>Tất cả lĩnh vực</option>
                <option>Dân sự</option>
                <option>Đất đai</option>
                <option>Kinh doanh - Thương mại</option>
              </select>
            </div>
            <div>
              <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slas-on-variant">Độ tương quan (AI)</label>
              <input className="h-2 w-full cursor-pointer accent-slas-primary" type="range" defaultValue="72" />
              <div className="mt-2 flex justify-between text-[10px] font-bold text-slas-on-variant">
                <span>THẤP</span>
                <span>TRUNG BÌNH</span>
                <span>CAO</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-slas-primary-container p-6 text-white">
            <div className="mb-3 flex items-center gap-2">
              <MaterialIcon>lightbulb</MaterialIcon>
              <h4 className="text-xl font-medium">Tư vấn AI</h4>
            </div>
            <p className="mb-4 text-sm leading-relaxed opacity-90">
              Bạn đang tìm kiếm các quy định về đất đai? AI gợi ý nên kết hợp thêm từ khóa "Nghị định 71/2024" để có kết quả cập nhật nhất.
            </p>
            <button className="w-full rounded-lg bg-white py-2 text-sm font-bold text-slas-primary transition-colors hover:bg-slas-primary-fixed" type="button">
              Áp dụng gợi ý
            </button>
          </div>
        </aside>

        <section className="flex flex-1 flex-col gap-6">
          <div className="flex items-center justify-between px-2">
            <span className="text-sm text-slas-on-variant">Tìm thấy <b>128</b> kết quả (0.42 giây)</span>
            <select className="border-none bg-transparent text-sm font-bold text-slas-primary focus:ring-0">
              <option>Độ tương quan cao nhất</option>
              <option>Mới nhất</option>
            </select>
          </div>
          <div className="flex flex-col gap-4">
            {searchResults.map((result) => (
              <ResultCard key={result.title} result={result} />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            {['chevron_left', '1', '2', '3', '...', '12', 'chevron_right'].map((item) => (
              <button className={`flex h-10 min-w-10 items-center justify-center rounded-lg border border-slas-outline px-3 ${item === '1' ? 'bg-slas-primary font-bold text-white shadow-md' : 'hover:bg-slas-surface-container'}`} key={item} type="button">
                {item.includes('chevron') ? <MaterialIcon>{item}</MaterialIcon> : item}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
