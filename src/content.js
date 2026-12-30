export const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')

export const services = [
  {
    name: 'Web development', icon: '⌘', description: 'Websites and applications engineered for speed, clarity and reliability.',
    detail: 'We turn a clear product direction into an accessible, responsive web experience that fits your business.',
    deliverables: ['Business websites', 'Custom web applications', 'Performance & accessibility', 'Content management'],
  },
  {
    name: 'Product design', icon: '◈', description: 'Digital products that make complex tasks feel naturally simple.',
    detail: 'We design around the people who will use your product, using prototypes to test ideas before development.',
    deliverables: ['User experience research', 'Interface design', 'Interactive prototypes', 'Design systems'],
  },
  {
    name: 'Mobile applications', icon: '▣', description: 'Useful mobile experiences designed for everyday life.',
    detail: 'We shape mobile products around a focused set of features, a thoughtful interface and a sustainable technical foundation.',
    deliverables: ['Android & iOS concepts', 'Cross-platform applications', 'Mobile UI systems', 'Release planning'],
  },
  {
    name: 'Digital strategy', icon: '↗', description: 'Clear direction for reaching your audience and building momentum.',
    detail: 'We help identify what matters most, define a measurable goal and plan a practical way to improve your digital presence.',
    deliverables: ['Discovery workshops', 'Content strategy', 'Technical SEO planning', 'Growth roadmaps'],
  },
  {
    name: 'Commerce & CMS', icon: '▤', description: 'Online storefronts and flexible content systems you can manage.',
    detail: 'We plan product discovery, checkout and content workflows to make online stores easier for buyers and operators.',
    deliverables: ['Commerce experiences', 'Product catalogues', 'Content management', 'Storefront integration'],
  },
  {
    name: 'Brand identity', icon: '✳', description: 'Distinct visual systems that make your business recognizable.',
    detail: 'We build an identity with a clear personality, then translate it into a coherent system for your digital presence.',
    deliverables: ['Visual identity', 'Typography & colour', 'Brand guidelines', 'Digital design assets'],
  },
]

export const projects = [
  {
    name: 'Terra', category: 'Websites', theme: 'terra', label: 'Find somewhere new.',
    description: 'A concept for discovering quieter corners of the Himalayas.',
    tags: ['Product design', 'Travel'],
    overview: 'Terra imagines a more considered way to discover destinations, plan a trip, and explore places beyond familiar itineraries.',
    objectives: ['Make destination discovery intuitive', 'Present useful travel information clearly', 'Create a calm, editorial visual language'],
  },
  {
    name: 'Form & Field', category: 'E-commerce', theme: 'form', label: 'Everyday, considered.',
    description: 'A storefront concept for thoughtfully made everyday objects.',
    tags: ['Brand concept', 'Commerce'],
    overview: 'Form & Field combines a restrained visual identity with a simple shopping journey, putting the products at the centre of the experience.',
    objectives: ['Make browsing and filtering easy', 'Present product details with clarity', 'Build a cohesive brand language'],
  },
  {
    name: 'Dayform', category: 'Applications', theme: 'dayform', label: 'Make room for focus.',
    description: 'A productivity app concept for organizing the moments that matter.',
    tags: ['Mobile UX', 'Product design'],
    overview: 'Dayform explores how an uncluttered daily planner can help people manage priorities and keep track of smaller tasks.',
    objectives: ['Make planning fast and intuitive', 'Keep important tasks visible', 'Create a friendly, functional interface'],
  },
]

export const process = [
  ['Discover', 'Understand your goals, audience, constraints and opportunities.'],
  ['Plan', 'Decide what to build, how to build it and how to measure success.'],
  ['Design', 'Create, prototype and refine the experience with your feedback.'],
  ['Deliver', 'Build, test and launch, then plan improvements together.'],
]

export const principles = [
  ['Designed for people', 'We make real user needs the starting point for every experience.'],
  ['Built to last', 'We favour maintainable technology and clear foundations over shortcuts.'],
  ['Better together', 'We communicate openly and make important decisions collaboratively.'],
  ['Attention to detail', 'Every interaction, from navigation to content, deserves care.'],
]

export const technologies = ['React', 'Vite', 'TypeScript', 'Figma', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Flutter', 'Docker', 'Cloudflare']

export const faqs = [
  ['What kind of projects do you work on?', 'We work across websites, digital products, brand identity, e-commerce and digital strategy.'],
  ['How much does a project cost?', 'Pricing depends on the requirements, design scope and technical features. We can prepare an estimate after an initial discussion.'],
  ['How long will a project take?', 'We agree on a timeline after discovery. The complexity, content and feedback process all affect the delivery schedule.'],
  ['Can I update my own website?', 'Yes. Where appropriate, we can build a content management system and provide guidance for managing content.'],
  ['Can you help after launch?', 'We can discuss ongoing improvements, maintenance and new features as part of the project plan.'],
  ['Can you help with an existing product?', 'Yes. We can review the current experience, identify issues and propose improvements without necessarily starting over.'],
]

export const insights = [
  {
    category: 'Design', title: 'Start with the people using your product', theme: 'insight-design',
    description: 'The best interfaces make real tasks easier, not just prettier.',
    body: ['Begin with a conversation about who will use the product and what they need to accomplish. Identify the points where current experiences become difficult or confusing.', 'Prototypes help teams learn what works before a large investment in development. Test important workflows early, then refine based on what you observe.', 'A strong interface is one that supports a real goal with clarity, consistency and as little unnecessary effort as possible.'],
  },
  {
    category: 'Development', title: 'Make performance part of the design', theme: 'insight-dev',
    description: 'Small decisions can have a substantial impact on the speed of a website.',
    body: ['Performance begins with the first design decision. Consider which images, fonts and interactions genuinely add value to the user experience.', 'Use suitable image formats, load resources when they are needed and keep the initial JavaScript payload focused.', 'Measure performance on realistic devices and networks. A fast website on a developer machine is not always a fast website for its intended audience.'],
  },
  {
    category: 'Strategy', title: 'Define success before starting a build', theme: 'insight-strategy',
    description: 'A clear goal is the foundation for better digital decisions.',
    body: ['Before choosing tools or producing designs, define the outcome that would make the project worthwhile for the business and its users.', 'Select a few meaningful measures that reflect this outcome. Avoid relying only on numbers that look impressive but do not help guide decisions.', 'Use those measures to prioritize features and review the product after launch. A good strategy can evolve as you learn more.'],
  },
]
