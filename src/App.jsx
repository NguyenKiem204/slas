import { useMemo, useState } from 'react'
import { AppProvider } from './context/AppContext'
import { pages } from './config/pages'
import { AppLayout } from './layouts/AppLayout'
import { useDocumentTitle } from './hooks/useDocumentTitle'

function App() {
  const [activePage, setActivePage] = useState('overview')
  const page = pages[activePage] ?? pages.overview
  const PageComponent = page.component

  useDocumentTitle('SLAS | Trợ lý pháp lý AI')
  const title = useMemo(() => page.title, [page.title])

  return (
    <AppProvider>
      <AppLayout activePage={activePage} onNavigate={setActivePage} title={title}>
        <PageComponent />
      </AppLayout>
    </AppProvider>
  )
}

export default App
