import { Link } from 'react-router-dom'
import { Arrow } from './Shared.jsx'
import { serviceCatalog, servicePath } from '../serviceCatalog.js'

export function ServiceArt({ kind }) {
  return <div className={'service-art service-art-' + kind} aria-hidden="true">
    <div className="service-art-grid" />
    {kind === 'web' && <><div className="service-art-browser"><span /><i /><i /><i /></div><div className="service-art-phone"><span /><i /><i /></div></>}
    {kind === 'design' && <><div className="service-art-wireframe"><i /><i /><i /><i /></div><div className="service-art-palette"><i /><i /><i /></div></>}
    {kind === 'app' && <><div className="service-art-phone service-phone-left"><span /><i /><i /></div><div className="service-art-phone service-phone-right"><span /><i /><i /></div></>}
    {kind === 'growth' && <div className="service-art-chart"><i /><i /><i /><i /><i /></div>}
    {kind === 'commerce' && <div className="service-art-shop"><i /><i /><i /><span /></div>}
    {kind === 'brand' && <div className="service-art-brand"><i /><i /><i /></div>}
  </div>
}

export function RelatedServices({ exclude }) {
  return <section className="site-container section">
    <h2 className="related-heading">Explore other capabilities.</h2>
    <div className="related-services">
      {serviceCatalog.filter(service => service.slug !== exclude).map(service => <Link to={servicePath(service)} key={service.slug}><span>{service.title}</span><Arrow /></Link>)}
    </div>
  </section>
}

export function WhyChoose() {
  const values = [
    ['Built around your goals', 'We agree on clear objectives before designing or writing code.'],
    ['One connected workflow', 'Strategy, design and engineering inform each other throughout the project.'],
    ['Open communication', 'Frequent feedback and clear milestones keep everyone aligned.'],
    ['Thoughtful execution', 'We consider accessibility, performance and consistency from the start.'],
    ['Practical handover', 'We plan for the people who will use and manage the result.'],
    ['Room to grow', 'We build foundations that can evolve as your needs change.'],
  ]
  return <section className="site-container section why-section"><div><p className="eyebrow">Why Navanish</p><h2>Good partners.<br />Better possibilities.</h2></div><div className="why-grid">{values.map(([title, desc]) => <article key={title}><span aria-hidden="true">&#10022;</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
}
