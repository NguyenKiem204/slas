import { MaterialIcon } from '../components/common/MaterialIcon'
import { navItems } from '../config/navigation'

export function AppLayout({ activePage, onNavigate, title, children }) {
  return (
    <div className="min-h-screen overflow-hidden bg-slas-surface text-slas-on-surface">
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-64 flex-col gap-2 border-r border-slas-outline bg-white p-2 md:flex">
        <div className="mb-6 flex flex-col gap-1 px-2 pt-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-slas-primary text-white">
              <MaterialIcon className="text-2xl">balance</MaterialIcon>
            </div>
            <div>
              <h1 className="text-xl font-black leading-tight text-slas-primary">SLAS</h1>
              <p className="text-[10px] uppercase leading-none tracking-[0.2em] text-slas-on-variant">
                Legal Intel
              </p>
            </div>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems.map(([id, icon, label]) => {
            const active = activePage === id

            return (
            <button
              key={label}
              type="button"
              onClick={() => onNavigate(id)}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition-colors duration-200 ${
                active
                  ? 'bg-slas-secondary-container font-bold text-[#465c7f]'
                  : 'text-slas-on-variant hover:bg-slas-surface-container'
              }`}
            >
              <MaterialIcon>{icon}</MaterialIcon>
              <span>{label}</span>
            </button>
            )
          })}
        </nav>
        <div className="mt-auto space-y-1 border-t border-slas-outline pt-4">
          <a className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slas-on-variant transition-colors hover:bg-slas-surface-container" href="#">
            <MaterialIcon>settings</MaterialIcon>
            <span>Cài đặt hệ thống</span>
          </a>
          <a className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slas-on-variant transition-colors hover:bg-slas-surface-container" href="#">
            <MaterialIcon>logout</MaterialIcon>
            <span>Đăng xuất</span>
          </a>
        </div>
      </aside>

      <main className="flex min-h-screen flex-1 flex-col md:ml-64">
        <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slas-outline bg-slas-surface-low px-4 md:px-8">
          <h2 className="text-2xl font-bold text-slas-primary">{title}</h2>
          <div className="flex items-center gap-6">
            <div className="relative hidden sm:block">
              <MaterialIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slas-on-variant">
                search
              </MaterialIcon>
              <input
                className="w-64 rounded-full border-none bg-slas-surface-highest py-2 pl-10 pr-4 text-sm text-slas-on-surface outline-none ring-0 placeholder:text-slas-on-variant focus:ring-2 focus:ring-slas-primary"
                placeholder="Tra cứu hồ sơ hoặc văn bản..."
                type="text"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="rounded-full p-2 text-slas-on-variant transition-colors hover:bg-slas-surface-high" type="button" aria-label="Thông báo">
                <MaterialIcon>notifications</MaterialIcon>
              </button>
              <button className="rounded-full p-2 text-slas-on-variant transition-colors hover:bg-slas-surface-high" type="button" aria-label="Trợ giúp">
                <MaterialIcon>help</MaterialIcon>
              </button>
              <div className="flex items-center gap-3 border-l border-slas-outline pl-4">
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-bold text-slas-primary">Lê Minh Tuấn</p>
                  <p className="text-xs text-slas-on-variant">Chuyên viên pháp lý</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slas-primary-container text-sm font-bold text-white ring-2 ring-slas-primary-container">
                  LT
                </div>
              </div>
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}
