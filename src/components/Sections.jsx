import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { projects, process, principles, technologies, faqs, slugify } from '../content.js'
import { Arrow, ButtonLink, PageBreadcrumb, SectionTitle } from './Shared.jsx'
import HeroAtmosphere from './HeroAtmosphere.jsx'
import { ServiceArt } from './ServiceDetails.jsx'
import { serviceCatalog, servicePath, serviceBySlug } from '../serviceCatalog.js'

export function Hero() {
  const heroRef = useRef(null)

  return (
    <section className="hero-shell" ref={heroRef}>
      <HeroAtmosphere heroRef={heroRef} />
      <div className="site-container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="availability-dot" /> Digital design &amp; development studio · Nepal</p>
          <h1>Design for a<br className="hero-break" /> digital world.</h1>
          <p className="hero-description">Thoughtful websites, useful digital products and distinctive brands. We combine strategic thinking with technology to bring your next idea to life.</p>
          <div className="hero-actions flex flex-wrap items-center gap-6">
            <Link className="hero-cta" to="/contact">Start a project <Arrow /></Link>
          </div>
        </div>
        <Link className="hero-portfolio" to="/work" aria-label="Explore our three portfolio concepts">
          <div className="hero-portfolio-art" aria-hidden="true">
            <div className="portfolio-mini mini-terra"><span>terra.</span><i /></div>
            <div className="portfolio-mini mini-form"><span>form &amp; field</span><i /></div>
            <div className="portfolio-mini mini-dayform"><span>dayform.</span><i /></div>
          </div>
          <div className="hero-portfolio-caption">
            <div><p>Selected concepts</p><h2>Explore our work.</h2></div>
            <span className="hero-portfolio-arrow"><Arrow /></span>
          </div>
        </Link>
      </div>
      <div className="hero-foot site-container">
        <span>Independent creative technology studio.</span>
        <a href="#services">Discover what we do <Arrow down /></a>
      </div>
    </section>
  )
}

export function TechMarquee() {
  return <section className="technology-bar" aria-label="Technologies we use"><div className="site-container tech-label">Tools behind the work</div><div className="marquee"><div className="marquee-track">{[0,1].map(copy => <div className="marquee-group" key={copy} aria-hidden={copy === 1}>{technologies.map((technology) => <span key={technology}>{technology}<i aria-hidden="true" /></span>)}</div>)}</div></div></section>
}

export function Services({ heading = true }) {
  return <section id="services" className="section site-container">
    {heading && <SectionTitle label="What we do" title="Build something worthwhile." description="A connected set of creative and technical capabilities, from your first idea to your next launch." />}
    <div className="service-grid grid grid-cols-1 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-3">
      {serviceCatalog.map(service => <Link className="service-card" to={servicePath(service)} key={service.slug}>
        <ServiceArt kind={service.kind} />
        <h3>{service.title}</h3><p>{service.description}</p><span className="service-more">Explore service <Arrow /></span>
      </Link>)}
    </div>
  </section>
}

export function Principles() {
  return <section className="principles-section" id="about"><div className="site-container section principles-grid">
    <div><p className="eyebrow">Our perspective</p><h2>Care in every<br /> <em>detail.</em></h2><p className="section-description">Technology should serve real people. We build with that belief at the centre of everything we do.</p><Link className="inline-link" to="/about">Get to know us <Arrow /></Link></div>
    <div className="principle-list">{principles.map(([title, description]) => <article key={title}><span aria-hidden="true" className="principle-symbol">&#10022;</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
  </div></section>
}

export function ProjectArt({ project }) {
  return <div className={'project-art ' + project.theme} aria-hidden="true">
    <div className="project-window"><div className="window-nav"><strong>{project.name}.</strong><span>Explore &nbsp; / &nbsp; About</span></div>
      <div className="window-content"><span>{project.category}</span><strong>{project.label}</strong><span className="mini-button">Explore &#8599;</span></div><div className="project-shape" />
      {project.theme === 'dayform' && <div className="dayform-tasks"><span>Today's focus</span><span>Plan the day</span><span>Read &amp; learn</span><span>Make progress</span></div>}
    </div>
  </div>
}

export function Work({ filterable = false }) {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(projects.map(project => project.category))]
  const selected = category === 'All' ? projects : projects.filter(project => project.category === category)
  return <section className="work-section" id="work"><div className="site-container section">
    <SectionTitle label="Selected work" title="Ideas in their element." description="Explore original studio concepts that demonstrate our approach to design and development." />
    {filterable && <div className="work-filters" aria-label="Filter projects">{categories.map(item => <button className={category === item ? 'filter active' : 'filter'} aria-pressed={category === item} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div>}
    <div className="project-grid">{selected.map(project => <Link className="project" to={'/work/' + slugify(project.name)} key={project.name}><ProjectArt project={project} /><div className="project-info"><div><p className="project-category">{project.category} / Concept</p><h3>{project.name}</h3><p>{project.description}</p></div><span className="project-arrow"><Arrow /></span></div></Link>)}</div>
    {!filterable && <Link className="inline-link work-link" to="/work">View all work <Arrow /></Link>}
  </div></section>
}

export function Process() {
  return <section className="section site-container">
    <SectionTitle label="How we work" title="A clear path forward." description="A collaborative process that keeps everyone aligned from the outset." />
    <div className="process-grid">{process.map(([name, description], i) => <article key={name}><span className="step">{String(i + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{description}</p></article>)}</div>
  </section>
}

export function FAQ({ items = faqs, title = "A few good questions." }) {
  return <section className="section site-container faq-section">
    <div><p className="eyebrow">FAQ</p><h2>{title}</h2><Link to="/contact" className="inline-link">Ask us anything <Arrow /></Link></div>
    <div className="faqs">{items.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
  </section>
}

export function Contact({ standalone = false }) {
  const [params] = useSearchParams()
  const selectedService = serviceBySlug(params.get("service"))?.title || ""
  const [enquiry, setEnquiry] = useState(null)
  const [copied, setCopied] = useState(false)
  function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setEnquiry(data)
    setCopied(false)
  }
  const text = enquiry ? ['Project enquiry', 'Name: ' + enquiry.name, 'Email: ' + enquiry.email, 'Phone: ' + (enquiry.phone || 'Not provided'), 'Service: ' + enquiry.service, '', enquiry.message].join('\n') : ''
  async function copyEnquiry() {
    try { await navigator.clipboard.writeText(text); setCopied(true) } catch { setCopied(false) }
  }
  function downloadEnquiry() {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url; link.download = 'navanish-enquiry.txt'; link.click()
    URL.revokeObjectURL(url)
  }
  return <section className={standalone ? "contact-section contact-page" : "contact-section"} id="contact">{standalone && <div className="site-container contact-breadcrumb"><PageBreadcrumb label="Contact" /></div>}<div className="site-container contact-inner">
    <div className="contact-intro">{standalone ? <h1>Let's build something meaningful.</h1> : <><p className="eyebrow">Contact</p><h2>Every great project starts somewhere.</h2></>}<p className="section-description">Have an idea, a question or a challenge? Tell us what you're working on.</p>{standalone && <div className="contact-next"><h3>What happens next?</h3><ul><li>Define your idea and requirements.</li><li>Discuss the right creative and technical direction.</li><li>Agree on the scope before work begins.</li></ul></div>}</div>
    <form onSubmit={submit} className="contact-form">
      <div className="form-row"><label>Your name<input name="name" placeholder="Full name" autoComplete="name" required /></label><label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label></div>
      <div className="form-row"><label>Phone (optional)<input name="phone" type="tel" placeholder="Your phone number" autoComplete="tel" /></label><label>Service<select name="service" key={selectedService} defaultValue={selectedService} required><option value="" disabled>Choose a service</option>{serviceCatalog.map(service => <option key={service.slug}>{service.title}</option>)}<option>Other</option></select></label></div>
      <label>Tell us about your project<textarea name="message" rows="5" placeholder="What would you like to create?" required /></label>
      <button className="action-button" type="submit">Prepare enquiry <Arrow /></button>
      {enquiry && <div className="enquiry-result" role="status"><p>Your enquiry is prepared. Message delivery is not connected yet; copy or download it to share.</p><div className="flex flex-wrap gap-4"><button type="button" onClick={copyEnquiry}>{copied ? 'Copied' : 'Copy enquiry'}</button><button type="button" onClick={downloadEnquiry}>Download enquiry</button></div></div>}
    </form>
  </div></section>
}
