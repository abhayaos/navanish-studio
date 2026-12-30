import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { insights, projects, slugify } from '../content.js'
import { enquiryPath, serviceBySlug } from '../serviceCatalog.js'
import { Arrow, ButtonLink, CTA, PageHero, SectionTitle } from '../components/Shared.jsx'
import { Contact, FAQ, Hero, Principles, Process, ProjectArt, Services, TechMarquee, Work } from '../components/Sections.jsx'
import { RelatedServices, ServiceArt, WhyChoose } from '../components/ServiceDetails.jsx'

export function HomePage() {
  return <><Hero /><TechMarquee /><Principles /><WhyChoose /><Services /><Work /><Process /><FAQ /><Contact /><CTA /></>
}

export function ServicesPage() {
  return <><PageHero variant="services" label="Services" title="Good work starts with the right tools." description="Creative and technical services designed around the problem you want to solve." /><Services heading={false} /><WhyChoose /><Process /><FAQ /><CTA /></>
}

export function ServicePage() {
  const { slug } = useParams()
  const service = serviceBySlug(slug)
  if (!service) return <NotFound />
  return <>
    <PageHero label={service.title} title={service.headline} description={service.detail} variant="service-detail" parent={{ label: 'Services', to: '/services' }} visual={<ServiceArt kind={service.kind} />}>
      <ButtonLink to={enquiryPath(service)}>Discuss this service</ButtonLink>
    </PageHero>
    <section className="section site-container">
      <SectionTitle label="What we can build" title="Made for your needs." description={service.description} />
      <div className="deliverable-grid">{service.deliverables.map(item => <article key={item}><span aria-hidden="true">&#10022;</span><h3>{item}</h3></article>)}</div>
    </section>
    <section className="outcome-section"><div className="site-container section">
      <SectionTitle label="What matters" title="The outcome we work toward." />
      <div className="outcome-grid">{service.outcomes.map(item => <article key={item}><span aria-hidden="true">&#10003;</span><h3>{item}</h3></article>)}</div>
    </div></section>
    <Process /><FAQ items={service.answers} title={'Questions about ' + service.title.toLowerCase() + '.'} /><RelatedServices exclude={service.slug} /><CTA />
  </>
}

export function WorkPage() {
  return <><PageHero variant="work" label="Our work" title="Think it. Make it." description="A selection of original concepts exploring different kinds of digital products." /><Work filterable /><CTA /></>
}

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find(item => slugify(item.name) === slug)
  if (!project) return <NotFound />
  return <>
    <PageHero variant="project" parent={{ label: 'Our work', to: '/work' }} label={project.name} title={project.name + '.'} description={project.description}><ButtonLink to="/contact">Start a similar project</ButtonLink></PageHero>
    <section className="section site-container project-detail">
      <ProjectArt project={project} />
      <div className="project-detail-copy"><h2>The idea.</h2><p>{project.overview}</p><h3>Concept objectives</h3><ul>{project.objectives.map(item => <li key={item}>{item}</li>)}</ul></div>
    </section>
    <section className="site-container section">
      <SectionTitle label="Explore more" title="More studio concepts." />
      <div className="project-grid">{projects.filter(item => item !== project).map(item => <Link className="project" to={'/work/' + slugify(item.name)} key={item.name}><ProjectArt project={item} /><div className="project-info"><div><h3>{item.name}</h3><p>{item.description}</p></div><span className="project-arrow"><Arrow /></span></div></Link>)}</div>
    </section><CTA />
  </>
}

export function AboutPage() {
  return <><PageHero variant="about" label="About us" title="Curiosity meets craft." description="Navanish Studio is an independent digital studio exploring the intersection of design, technology and meaningful ideas." /><Principles /><WhyChoose /><Process /><TechMarquee /><CTA /></>
}

function InsightCard({ note }) {
  return <Link className="insight-card" to={'/insights/' + slugify(note.title)}>
    <div className={'insight-art ' + note.theme} aria-hidden="true"><div /></div>
    <div className="insight-content"><p className="eyebrow">{note.category}</p><h3>{note.title}</h3><p>{note.description}</p><span className="inline-link">Read article <Arrow /></span></div>
  </Link>
}

export function InsightsPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const categories = ['All', ...new Set(insights.map(note => note.category))]
  const visible = insights.filter(note => (category === 'All' || category === note.category) && (note.title + ' ' + note.description).toLowerCase().includes(query.trim().toLowerCase()))
  return <><PageHero variant="insights" label="Insights" title="Notes on making better things." description="Practical thoughts about design, development and digital strategy." />
    <section className="section site-container">
      <div className="insights-toolbar">
        <div className="work-filters">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? 'filter active' : 'filter'}>{item}</button>)}</div>
        <label className="insight-search"><span>Search articles</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by topic" type="search" /></label>
      </div>
      <div className="insight-grid">{visible.map(note => <InsightCard note={note} key={note.title} />)}</div>
      {visible.length === 0 && <p className="empty-results" role="status">No articles match your search. Try another topic.</p>}
    </section><CTA />
  </>
}

export function InsightPage() {
  const { slug } = useParams()
  const note = insights.find(item => slugify(item.title) === slug)
  if (!note) return <NotFound />
  return <><PageHero variant="article" parent={{ label: "Insights", to: "/insights" }} label={note.category} title={note.title} description={note.description}></PageHero>
    <article className="section site-container article-body">{note.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<ButtonLink>Discuss your project</ButtonLink></article>
    <section className="section site-container"><SectionTitle label="Related reading" title="Keep exploring." /><div className="insight-grid">{insights.filter(item => item !== note).map(item => <InsightCard note={item} key={item.title} />)}</div></section><CTA />
  </>
}

export function ContactPage() {
  return <><Contact standalone /><FAQ /></>
}

export function NotFound() {
  return <PageHero variant="not-found" label="404" title="Lost your way?" description="The page you requested could not be found."><ButtonLink to="/">Back to home</ButtonLink></PageHero>
}
