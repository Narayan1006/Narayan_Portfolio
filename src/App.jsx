import { useState, useEffect, lazy, Suspense } from 'react'
import GatewayScreen from './components/GatewayScreen'
import useDocumentMeta from './hooks/useDocumentMeta'
import { Button, SectionLabel } from './components/ui'

const RecruiterPage = lazy(() => import('./pages/RecruiterPage'))
const ExplorePage = lazy(() => import('./pages/ExplorePage'))

function resolveRoute(pathname) {
  if (pathname === '/' || pathname === '') return 'gateway'
  if (pathname === '/explore') return 'explore'
  if (pathname === '/recruiter') return 'recruiter'
  return 'notFound'
}

const PageFallback = () => (
  <div className="fixed inset-0 z-50 bg-[#EBE7DF] flex flex-col justify-center items-center">
    <span className="label-mono text-[#6B665C]">Loading…</span>
  </div>
)

function NotFoundView({ onNavigateHome }) {
  return (
    <div className="theme-light min-h-dvh bg-[#EBE7DF] text-[#14130F] flex items-center justify-center px-6">
      <main id="main-content" className="max-w-md w-full space-y-6">
        <SectionLabel number="404">Not Found</SectionLabel>
        <h1 className="type-h2 text-[#14130F] m-0">Page not found.</h1>
        <p className="type-body text-[#6B665C] m-0">
          The route you requested does not exist. Return to the Gateway or open
          the Recruiter view.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={onNavigateHome}>
            ← Back to Gateway
          </Button>
          <Button variant="ghost" href="/recruiter">
            Recruiter view →
          </Button>
        </div>
      </main>
    </div>
  )
}

export default function App() {
  const [currentView, setCurrentView] = useState(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : 'gateway'
  )

  useDocumentMeta(currentView)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentView(resolveRoute(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleNavigate = (view) => {
    setCurrentView(view)
    const newPath = view === 'gateway' ? '/' : `/${view}`
    window.history.pushState({}, '', newPath)
    window.scrollTo(0, 0)
  }

  if (currentView === 'explore') {
    return (
      <Suspense fallback={<PageFallback />}>
        <div key="explore" className="route-fade">
          <ExplorePage
            onNavigateBack={() => handleNavigate('gateway')}
            onNavigate={handleNavigate}
          />
        </div>
      </Suspense>
    )
  }

  if (currentView === 'recruiter') {
    return (
      <Suspense fallback={<PageFallback />}>
        <div key="recruiter" className="route-fade">
          <RecruiterPage
            onNavigateBack={() => handleNavigate('gateway')}
            onNavigate={handleNavigate}
          />
        </div>
      </Suspense>
    )
  }

  if (currentView === 'notFound') {
    return (
      <div key="notFound" className="route-fade">
        <NotFoundView onNavigateHome={() => handleNavigate('gateway')} />
      </div>
    )
  }

  return (
    <div key="gateway" className="route-fade">
      <GatewayScreen onNavigate={handleNavigate} />
    </div>
  )
}
