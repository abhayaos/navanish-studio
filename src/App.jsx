import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import { Footer } from './components/Shared.jsx'
import { serviceBySlug } from './serviceCatalog.js'
import { projects, insights, slugify } from './content.js'
import { HomePage, ServicesPage, ServicePage, WorkPage, ProjectPage, AboutPage, InsightsPage, InsightPage, ContactPage, NotFound } from './pages/Pages.jsx'

function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const [, section, slug] = pathname.replace(/\/$/, '').split('/')
    const titles = { services: 'Services', work: 'Our Work', about: 'About', insights: 'Insights', contact: 'Contact' }
    const detail = slug && (section === 'services' ? serviceBySlug(slug)?.title : section === 'work' ? projects.find(item => slugify(item.name) === slug)?.name : section === 'insights' ? insights.find(item => slugify(item.title) === slug)?.title : null)
    const title = slug ? (detail || 'Page not found') : (titles[section] || (section ? 'Page not found' : 'Independent Digital Studio'))
    document.title = 'Navanish Studio - ' + title
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  return (
    <div className="min-h-dvh flex flex-col">
      <RouteEffects />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className={pathname === "/" ? "flex-1" : "flex-1 inner-page"}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
