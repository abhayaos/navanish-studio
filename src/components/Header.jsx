import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { serviceCatalog, servicePath } from '../serviceCatalog.js'


export function Brand({ onClick }) {
  const [logoReady, setLogoReady] = useState(false)

  return (
    <Link className="brand navanish-brand" to="/" aria-label="Navanish Studio home" onClick={onClick}>
      <span className={logoReady ? 'brand-logo-frame is-ready' : 'brand-logo-frame'}>
        <img
          src="/navanish-logo.webp"
          alt=""
          className="brand-logo"
          onLoad={() => setLogoReady(true)}
          onError={() => setLogoReady(false)}
        />
      </span>
      {!logoReady && (
        <span className="navanish-fallback">
          <span className="navanish-name">Navanish</span>
          <span className="navanish-studio">Studio</span>
        </span>
      )}
    </Link>
  )
}

const links = [
  ['Our Work', '/work'],
  ['Insights', '/insights'],
  ['About Us', '/about'],
  ['Contact', '/contact'],
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const headerRef = useRef(null)
  const serviceButton = useRef(null)
  const { pathname, hash } = useLocation()

  function closeMenus() {
    setMobileOpen(false)
    setServicesOpen(false)
  }

  useEffect(() => {
    closeMenus()
  }, [pathname, hash])

  useEffect(() => {
    function outside(event) {
      if (!headerRef.current?.contains(event.target)) closeMenus()
    }

    function escape(event) {
      if (event.key === 'Escape') {
        if (servicesOpen) {
          setServicesOpen(false)
          serviceButton.current?.focus()
        } else {
          setMobileOpen(false)
        }
      }
    }

    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [servicesOpen])

  return (
    <header className="studio-header" ref={headerRef}>
      <div className="studio-nav flex items-center">
        <Brand onClick={closeMenus} />

        <button
          className="studio-menu-toggle"
          type="button"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-controls="studio-navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          <span className={mobileOpen ? 'menu-lines is-open' : 'menu-lines'} aria-hidden="true" />
        </button>

        <nav id="studio-navigation" className={mobileOpen ? 'studio-links is-open' : 'studio-links'} aria-label="Main navigation">
          <NavLink className="studio-link" to="/" end onClick={closeMenus}>Home</NavLink>
          <div className="studio-services">
            <button
              ref={serviceButton}
              type="button"
              className={pathname.startsWith('/services') ? 'studio-link active' : 'studio-link'}
              aria-expanded={servicesOpen}
              aria-controls="studio-services-menu"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services <span className={servicesOpen ? 'studio-chevron is-up' : 'studio-chevron'} aria-hidden="true" />
            </button>
            {servicesOpen && (
              <div id="studio-services-menu" className="studio-dropdown">
                <Link className="studio-all-services" to="/services" onClick={closeMenus}>
                  All services <span aria-hidden="true">&#8599;</span>
                </Link>
                {serviceCatalog.map(service => (
                  <Link key={service.slug} to={servicePath(service)} onClick={closeMenus}>
                    <span className="studio-service-icon" aria-hidden="true">{service.icon}</span>
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {links.map(([label, to]) => (
            <NavLink className="studio-link" key={to} to={to} onClick={closeMenus}>{label}</NavLink>
          ))}
          <Link className="studio-cta" to="/contact" onClick={closeMenus}>
            Let&apos;s Talk <span aria-hidden="true">&#8599;</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
