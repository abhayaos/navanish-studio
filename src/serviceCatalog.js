import { services, slugify } from './content.js'

export const serviceMeta = [
  {
    slug: 'web-development', aliases: [], title: 'Web development', kind: 'web',
    headline: 'Websites built for the real world.',
    outcomes: ['Responsive experiences on every screen', 'A maintainable foundation for your team', 'Fast, accessible pages'],
    answers: [['Can you improve my existing site?', 'Yes. We can audit the current site and focus on design, accessibility, performance or functionality.'], ['Can you build a custom application?', 'Yes. We define the features and technical architecture around the workflow that the application needs to support.']],
  },
  {
    slug: 'ui-ux-design', aliases: ['product-design'], title: 'UI/UX design', kind: 'design',
    headline: 'Make every interaction count.',
    outcomes: ['Clearer journeys and user flows', 'Prototypes you can test before development', 'Consistent, reusable interface patterns'],
    answers: [['Can you design without development?', 'Yes. We can prepare research, designs, prototypes and documentation for a separate development team.'], ['Do we get the design files?', 'We can agree on editable design files and a handover as part of the project scope.']],
  },
  {
    slug: 'app-development', aliases: ['mobile-applications'], title: 'App development', kind: 'app',
    headline: 'Useful products, wherever people go.',
    outcomes: ['Mobile-first experiences', 'A scalable application architecture', 'A clear plan for release and updates'],
    answers: [['Can you develop for both Android and iOS?', 'We can discuss native or cross-platform approaches based on the project needs.'], ['Can you help with app releases?', 'Release planning and testing can be included, with store accounts and approvals managed by the appropriate owner.']],
  },
  {
    slug: 'digital-marketing-seo', aliases: ['digital-strategy'], title: 'Digital growth', kind: 'growth',
    headline: 'Make the right connections.',
    outcomes: ['A clear audience and positioning', 'Stronger technical search foundations', 'A measurement plan linked to business goals'],
    answers: [['Can you guarantee search rankings?', 'No. Search rankings depend on many factors, but we can improve technical structure and plan useful content.'], ['Can you review our current digital presence?', 'Yes. We can identify gaps and prioritize improvements after a discovery session.']],
  },
  {
    slug: 'ecommerce-custom-cms', aliases: ['commerce-cms'], title: 'E-commerce & CMS', kind: 'commerce',
    headline: 'Make buying and managing simple.',
    outcomes: ['Clear product discovery and catalogues', 'A straightforward content workflow', 'A storefront built around customer needs'],
    answers: [['Can you integrate online payments?', 'We can plan suitable payment integrations, subject to provider approval and availability.'], ['Will I be able to manage content?', 'Yes. We can design an appropriate CMS workflow and plan training for your team.']],
  },
  {
    slug: 'branding-identity', aliases: ['brand-identity'], title: 'Branding & identity', kind: 'brand',
    headline: 'An identity that feels like you.',
    outcomes: ['A distinctive visual language', 'Flexible brand assets', 'Useful guidelines for consistent application'],
    answers: [['Can you refresh an existing identity?', 'Yes. We can retain recognizable elements and build a more coherent system around them.'], ['What files are included?', 'The deliverables and usable file formats are agreed before work begins.']],
  },
]

export const serviceCatalog = services.map((service, index) => ({ ...service, ...serviceMeta[index] }))
export const serviceBySlug = slug => serviceCatalog.find(service => service.slug === slug || service.aliases.includes(slug) || slugify(service.name) === slug)
export const servicePath = service => '/services/' + service.slug
export const enquiryPath = service => '/contact?service=' + encodeURIComponent(service.slug)
