import { Link } from 'react-router-dom'
import { Brand } from './Header.jsx'
import { serviceCatalog, servicePath } from '../serviceCatalog.js'

export const Arrow = ({ down = false }) => <span aria-hidden="true">{down ? '\u2193' : '\u2197'}</span>

export function ButtonLink({ to = '/contact', children, light = false }) {
  return <Link className={'action-button ' + (light ? 'action-light' : '')} to={to}>{children}<Arrow /></Link>
}

export function SectionTitle({ label, title, description, children }) {
  return <div className="section-title">
    <div>{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2></div>
    {description && <p className="section-description">{description}</p>}
    {children}
  </div>
}

export function PageBreadcrumb({ parent, label }) {
  return <nav className="page-breadcrumb" aria-label="Breadcrumb">
    <Link to="/">Home</Link><span aria-hidden="true">/</span>
    {parent && <><Link to={parent.to}>{parent.label}</Link><span aria-hidden="true">/</span></>}
    <span aria-current="page">{label}</span>
  </nav>
}

function PageArt({ variant }) {
  return <div className={'page-art page-art-' + variant} aria-hidden="true">
    <div className="page-art-grid" />
    <div className="page-art-orbit orbit-a" /><div className="page-art-orbit orbit-b" />
    <div className="page-art-sheet sheet-front"><i /><i /><i /><i /></div>
    <div className="page-art-sheet sheet-back"><i /><i /><i /></div>
    <div className="page-art-object" />
  </div>
}

export function PageHero({ label, title, description, children, variant = 'services', parent, visual }) {
  return (
    <section className={'page-hero page-hero-' + variant}>
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="site-container page-hero-container">
        <PageBreadcrumb label={label} parent={parent} />
        <div className="page-hero-layout">
          <div className="page-hero-copy">
            <h1>{title}</h1>
            <p className="page-description">{description}</p>
            {children && <div className="page-hero-actions">{children}</div>}
          </div>
          <div className="page-hero-visual">{visual || <PageArt variant={variant} />}</div>
        </div>
      </div>
    </section>
  )
}

export function CTA() {
  return <section className="cta-section"><div className="site-container cta-inner">
    <div><p className="eyebrow">Start a conversation</p><h2>Let's make it happen.</h2></div>
    <ButtonLink>Tell us your idea</ButtonLink>
  </div></section>
}

export function Footer() {
  return <footer className="studio-footer">
    <div className="site-container footer-main">
      <div className="footer-brand"><Brand /><p>An independent design and technology studio based in Nepal.</p><Link to="/contact" className="inline-link">Get in touch <Arrow /></Link></div>
      <div><h3>Explore</h3>{[['Home', '/'], ['Our work', '/work'], ['Insights', '/insights'], ['About us', '/about'], ['Contact', '/contact']].map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</div>
      <div><h3>Services</h3>{serviceCatalog.map(service => <Link to={servicePath(service)} key={service.slug}>{service.title}</Link>)}</div>
    </div>
    <div className="site-container footer-bottom"><span>&copy; {new Date().getFullYear()} Navanish Studio</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <span aria-hidden="true">&#8593;</span></button></div>
  </footer>
}
