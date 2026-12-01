export type SeoPage = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  problem: string;
  outcomes: string[];
  capabilities: { title: string; description: string }[];
  process: string[];
  faq: { q: string; a: string }[];
};

const sharedProcess = [
  'Discovery and a written scope tied to a concrete business outcome',
  'Architecture, data flow, and interface design before full implementation',
  'Weekly working demos with decisions recorded as the build evolves',
  'Testing, deployment, documentation, training, and post-launch support',
];

export const servicePages: SeoPage[] = [
  {
    slug: 'ai-development',
    name: 'AI Development',
    eyebrow: 'AI engineering',
    title: 'AI systems designed for production, not presentation.',
    description: 'We build grounded assistants, intelligent workflows, and decision-support systems that connect to the tools your business already uses.',
    metaTitle: 'AI Development Company in Bengaluru',
    metaDescription: 'Production AI development services in Bengaluru: agents, RAG, copilots, evaluations, integrations, and workflow automation.',
    problem: 'AI pilots often fail when they meet real data, permissions, edge cases, and operational risk. We design those constraints into the system from the beginning.',
    outcomes: ['Faster handling of repetitive knowledge work', 'Consistent answers grounded in approved sources', 'Human approval for high-impact actions', 'Observable quality, latency, and cost'],
    capabilities: [
      { title: 'AI assistants', description: 'Role-aware assistants grounded in your documents, databases, and business rules.' },
      { title: 'Workflow intelligence', description: 'Classification, extraction, summarization, routing, and recommendations inside real workflows.' },
      { title: 'Evaluation systems', description: 'Test sets, quality scoring, guardrails, and production monitoring before trust is assumed.' },
      { title: 'Enterprise integration', description: 'Secure connections to CRMs, ERPs, support tools, databases, and internal APIs.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Can you work with our existing data and software?', a: 'Yes. Most useful AI projects connect to existing systems rather than replacing them. We map access, quality, privacy, and integration constraints during discovery.' },
      { q: 'Which AI models do you use?', a: 'We choose models based on quality, latency, cost, privacy, and deployment requirements instead of forcing every problem onto one provider.' },
    ],
  },
  {
    slug: 'ai-agents',
    name: 'AI Agent Development',
    eyebrow: 'Agentic systems',
    title: 'AI agents that can use tools—and know when to ask.',
    description: 'We engineer agents that retrieve knowledge, call APIs, complete multi-step work, and pause for human review where money, health, or reputation is involved.',
    metaTitle: 'AI Agent Development Company',
    metaDescription: 'Custom AI agent development for business workflows, tool use, approvals, audit trails, testing, and production monitoring.',
    problem: 'An agent is only useful when it can act safely across imperfect systems. Reliable tool use, permissions, retries, and review paths matter more than an impressive demo.',
    outcomes: ['Automated multi-step operations', 'Reduced manual coordination between tools', 'Traceable decisions and tool calls', 'Safe escalation to human operators'],
    capabilities: [
      { title: 'Tool-using agents', description: 'Agents that call internal and external APIs with scoped permissions.' },
      { title: 'Planning and orchestration', description: 'Deterministic workflows combined with model reasoning only where it adds value.' },
      { title: 'Approval gates', description: 'Human review for sensitive, ambiguous, or irreversible actions.' },
      { title: 'Agent observability', description: 'Traces, evaluations, error handling, cost controls, and feedback loops.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Are agents the same as chatbots?', a: 'No. A chatbot primarily communicates. An agent can use tools and complete workflow steps, subject to the permissions and approval rules we define.' },
      { q: 'How do you prevent unsafe actions?', a: 'We combine constrained tools, explicit permissions, validation, human approval, logging, and evaluation against known failure cases.' },
    ],
  },
  {
    slug: 'rag-chatbots',
    name: 'RAG & AI Chatbots',
    eyebrow: 'Knowledge systems',
    title: 'Answers grounded in the knowledge your team trusts.',
    description: 'Build customer and internal assistants that retrieve the right context, cite sources, respect permissions, and improve through measured feedback.',
    metaTitle: 'RAG and Enterprise AI Chatbot Development',
    metaDescription: 'RAG pipelines and enterprise AI chatbots with source citations, permissions, evaluation, analytics, and business integrations.',
    problem: 'Generic chatbots invent answers and lose trust. Useful assistants require clean knowledge, retrieval tuned to the domain, access control, and evidence for every important response.',
    outcomes: ['Faster access to company knowledge', 'Lower support handling time', 'Consistent source-backed responses', 'Visibility into unanswered questions'],
    capabilities: [
      { title: 'Knowledge ingestion', description: 'Pipelines for documents, help centers, databases, and structured business content.' },
      { title: 'Retrieval design', description: 'Chunking, metadata, hybrid search, ranking, and permission-aware context.' },
      { title: 'Conversation UX', description: 'Clear citations, feedback, escalation, and task-specific interfaces.' },
      { title: 'Quality evaluation', description: 'Representative question sets, answer scoring, hallucination checks, and analytics.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Can responses cite the original source?', a: 'Yes. We design the experience to show citations or direct source links wherever the use case benefits from verification.' },
      { q: 'Can different users see different knowledge?', a: 'Yes. Permission-aware retrieval can restrict documents and records based on user identity and role.' },
    ],
  },
  {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    eyebrow: 'Software engineering',
    title: 'Software shaped around the way your business actually works.',
    description: 'We build internal tools, customer portals, operational platforms, and integrations that replace fragmented processes with one maintainable system.',
    metaTitle: 'Custom Software Development Company Bengaluru',
    metaDescription: 'Custom software development in Bengaluru for business platforms, internal tools, portals, integrations, and workflow automation.',
    problem: 'Off-the-shelf tools often leave critical work trapped in spreadsheets and manual handoffs. Custom software earns its place when it removes that operational friction.',
    outcomes: ['One source of truth for core operations', 'Fewer manual handoffs and duplicate entries', 'Role-based workflows and auditability', 'A codebase designed to evolve'],
    capabilities: [
      { title: 'Operational platforms', description: 'Orders, inventory, approvals, scheduling, reporting, and administration.' },
      { title: 'Customer portals', description: 'Secure self-service experiences connected to your core systems.' },
      { title: 'Integrations', description: 'APIs, events, webhooks, and reliable synchronization between business tools.' },
      { title: 'Modernization', description: 'Incremental replacement of fragile legacy workflows without stopping operations.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'How do you decide what belongs in the first release?', a: 'We prioritize the smallest complete workflow that creates measurable value and reduces delivery risk.' },
      { q: 'Will our team own the code?', a: 'Yes. Handover includes source code, documentation, credentials, and deployment knowledge defined in the engagement.' },
    ],
  },
  {
    slug: 'saas-development',
    name: 'SaaS Product Development',
    eyebrow: 'Product engineering',
    title: 'From SaaS concept to a product customers can rely on.',
    description: 'We design and engineer multi-tenant products with the permissions, billing, operations, and architecture needed beyond the first demo.',
    metaTitle: 'SaaS Product Development Company',
    metaDescription: 'End-to-end SaaS development for MVPs and scale: product design, multi-tenancy, billing, roles, analytics, cloud, and support.',
    problem: 'A SaaS MVP must validate demand without creating an architecture that blocks the next stage. We balance speed with the foundations that are expensive to retrofit.',
    outcomes: ['A focused first release tied to validation', 'Secure tenant and role boundaries', 'Operational visibility for the product team', 'A clear path from MVP to scale'],
    capabilities: [
      { title: 'Product discovery', description: 'User flows, scope, prototype, and release priorities tied to learning.' },
      { title: 'SaaS foundations', description: 'Multi-tenancy, roles, billing, notifications, and administration.' },
      { title: 'Product analytics', description: 'Events, funnels, activation, retention, and operational telemetry.' },
      { title: 'Scale planning', description: 'Architecture decisions matched to actual load and business stage.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Can you help before requirements are complete?', a: 'Yes. Product discovery is designed to turn an incomplete idea into testable flows and a buildable first scope.' },
      { q: 'Do you support products after launch?', a: 'Yes. We offer post-launch stabilization and ongoing delivery arrangements when continued support is useful.' },
    ],
  },
  {
    slug: 'web-development',
    name: 'Web Development',
    eyebrow: 'Web experiences',
    title: 'Websites that explain the value—and earn the next action.',
    description: 'We create fast, accessible, search-ready websites and web applications for companies that need more than a digital brochure.',
    metaTitle: 'Web Development Company in Bengaluru',
    metaDescription: 'SEO-ready web development in Bengaluru for company websites, landing pages, portals, commerce, and custom web applications.',
    problem: 'A business website must communicate quickly, rank for relevant searches, and create qualified action. Visual polish without that foundation does not perform.',
    outcomes: ['Clear positioning and conversion paths', 'Fast responsive delivery across devices', 'Technical SEO and structured data', 'Content your team can maintain'],
    capabilities: [
      { title: 'Company websites', description: 'Positioning, information architecture, content design, and conversion-focused interfaces.' },
      { title: 'Web applications', description: 'Authenticated portals, dashboards, workflows, and interactive customer tools.' },
      { title: 'Commerce', description: 'Product discovery, checkout integration, and operational connections.' },
      { title: 'Technical SEO', description: 'Metadata, schema, crawlability, performance, accessibility, and analytics.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Can you redesign an existing website?', a: 'Yes. We audit the existing content, traffic, technical setup, and conversion path before planning the migration.' },
      { q: 'Will the site be editable?', a: 'When frequent editing is required, we can use an appropriate CMS or structured content workflow.' },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    eyebrow: 'Mobile products',
    title: 'Mobile products connected to the systems behind them.',
    description: 'We build Android and cross-platform applications with thoughtful offline behavior, notifications, payments, and shared backend services.',
    metaTitle: 'Mobile App Development Company Bengaluru',
    metaDescription: 'Mobile app development in Bengaluru for Android and cross-platform products, payments, notifications, offline workflows, and APIs.',
    problem: 'A mobile app is part of a larger product system. Reliable APIs, operational tooling, release workflows, and support matter as much as the screen in a user’s hand.',
    outcomes: ['A focused mobile experience', 'Shared APIs across web and mobile', 'Reliable release and monitoring workflows', 'Operational tooling for your team'],
    capabilities: [
      { title: 'Cross-platform apps', description: 'Efficient product delivery across Android and iOS where the use case supports it.' },
      { title: 'Native integrations', description: 'Camera, location, notifications, payments, biometrics, and device features.' },
      { title: 'Offline workflows', description: 'Resilient local state and synchronization for unreliable connectivity.' },
      { title: 'Release operations', description: 'Testing, store submission, monitoring, and update planning.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Do you build both Android and iOS apps?', a: 'Yes. We choose native or cross-platform implementation based on the product, device requirements, budget, and team strategy.' },
      { q: 'Can the app use our existing backend?', a: 'Usually yes, after an API, security, and performance assessment.' },
    ],
  },
  {
    slug: 'data-analytics',
    name: 'Data & Analytics',
    eyebrow: 'Data systems',
    title: 'Numbers your teams can agree on and act on.',
    description: 'We connect fragmented data, define trustworthy metrics, and build operational dashboards that remove recurring manual reporting.',
    metaTitle: 'Data Engineering and Analytics Services',
    metaDescription: 'Data engineering, warehouse, dashboard, BI, migration, and analytics services for reliable business reporting and operations.',
    problem: 'When data lives across systems and spreadsheets, teams debate the number instead of acting on it. Reliable analytics starts with the model beneath the dashboard.',
    outcomes: ['Consistent metric definitions', 'Automated recurring reporting', 'Faster operational decisions', 'Clear ownership and data quality checks'],
    capabilities: [
      { title: 'Data pipelines', description: 'Scheduled and event-driven data movement from APIs, files, and databases.' },
      { title: 'Data models', description: 'Clean structures and definitions that keep metrics consistent.' },
      { title: 'BI dashboards', description: 'Role-specific views for operations, leadership, sales, and finance.' },
      { title: 'Migration', description: 'Reconciled movement from legacy systems and spreadsheets.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Can you work with our existing BI tool?', a: 'Yes. We can improve the data layer and reporting in tools such as Power BI, Tableau, Looker, or Metabase.' },
      { q: 'Do you replace our spreadsheets?', a: 'Only where replacement creates value. Some spreadsheets remain useful interfaces when supported by reliable data and controls.' },
    ],
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud & DevOps',
    eyebrow: 'Delivery infrastructure',
    title: 'Infrastructure that makes releases routine, not risky.',
    description: 'We design cloud environments, deployment pipelines, monitoring, and runbooks that keep software operable after launch.',
    metaTitle: 'Cloud and DevOps Consulting Services',
    metaDescription: 'Cloud architecture, migration, CI/CD, containers, monitoring, performance, reliability, and cost optimization services.',
    problem: 'Software cannot stay dependable without repeatable deployment, observability, security boundaries, and documented recovery paths.',
    outcomes: ['Repeatable automated releases', 'Faster detection of production issues', 'Clear environment and access boundaries', 'Better cost and capacity visibility'],
    capabilities: [
      { title: 'Cloud architecture', description: 'Practical AWS, Azure, or GCP architecture sized to the product stage.' },
      { title: 'CI/CD', description: 'Automated checks, builds, deployments, and rollback paths.' },
      { title: 'Observability', description: 'Logs, metrics, traces, alerting, and useful operational dashboards.' },
      { title: 'Reliability', description: 'Backups, recovery, performance, capacity, and incident runbooks.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Can you improve an existing cloud setup?', a: 'Yes. We can audit architecture, access, delivery, reliability, and cost before prioritizing changes.' },
      { q: 'Do you provide ongoing support?', a: 'We can provide retained support or hand the documented operating model to your internal team.' },
    ],
  },
  {
    slug: 'seo-geo',
    name: 'SEO & Generative Search',
    eyebrow: 'Digital growth',
    title: 'Be discoverable in search—and useful in AI answers.',
    description: 'We combine technical SEO, content architecture, entity clarity, and generative search readiness so strong products can be found and understood.',
    metaTitle: 'SEO and Generative Search Optimization Services',
    metaDescription: 'Technical SEO and GEO services for Google and AI answer engines: site architecture, structured data, content systems, and measurement.',
    problem: 'Search visibility now spans traditional results and AI-generated answers. Both depend on clear entities, technically accessible content, and evidence worth citing.',
    outcomes: ['Stronger crawl and indexing foundations', 'Commercial pages aligned to search intent', 'Content structured for humans and machines', 'Measurement tied to qualified discovery'],
    capabilities: [
      { title: 'Technical SEO', description: 'Crawlability, metadata, schema, performance, canonicals, and migrations.' },
      { title: 'Content architecture', description: 'Keyword-to-page mapping, internal links, topic clusters, and editorial briefs.' },
      { title: 'GEO readiness', description: 'Entity clarity, evidence, answer-friendly structures, and citation opportunities.' },
      { title: 'Measurement', description: 'Search Console, analytics, conversion events, and reporting.' },
    ],
    process: sharedProcess,
    faq: [
      { q: 'Is GEO separate from SEO?', a: 'It is an extension rather than a replacement. Clear, authoritative, crawlable content supports both search engines and AI answer systems.' },
      { q: 'Do you guarantee rankings?', a: 'No credible provider can guarantee rankings. We define controllable improvements and report the resulting visibility and conversion changes.' },
    ],
  },
];

export const industryPages: SeoPage[] = [
  {
    slug: 'healthcare',
    name: 'Healthcare',
    eyebrow: 'Healthcare technology',
    title: 'Calmer digital operations for care teams.',
    description: 'Patient intake, scheduling, portals, documentation support, and internal systems designed around privacy and human oversight.',
    metaTitle: 'Healthcare Software Development Company',
    metaDescription: 'Healthcare software development for clinic operations, patient intake, scheduling, portals, and AI-assisted workflows.',
    problem: 'Care teams need software that reduces administrative load without creating ambiguity around privacy, review, or clinical responsibility.',
    outcomes: ['Simpler patient and staff workflows', 'Role-aware access and auditability', 'Clear human review boundaries', 'Maintainable operational systems'],
    capabilities: [
      { title: 'Clinic operations', description: 'Scheduling, intake, queues, communication, and administration.' },
      { title: 'Patient experiences', description: 'Accessible portals, forms, reminders, and information workflows.' },
      { title: 'AI assistance', description: 'Documentation and knowledge support with explicit human review.' },
      { title: 'Integration', description: 'Connections to existing records, payments, messaging, and reporting tools.' },
    ],
    process: sharedProcess,
    faq: [{ q: 'Do your systems replace clinical judgment?', a: 'No. We design AI-assisted workflows with explicit review boundaries. Clinical decisions remain with qualified professionals.' }],
  },
  {
    slug: 'education',
    name: 'Education',
    eyebrow: 'Education technology',
    title: 'One connected system for academic operations.',
    description: 'Portals and workflows for attendance, fees, academics, communication, reporting, and administration.',
    metaTitle: 'Education Software Development Company',
    metaDescription: 'Custom education software for school and institution operations, portals, attendance, fees, reporting, and communication.',
    problem: 'Institutions lose time and visibility when academic and administrative work remains divided between paper, spreadsheets, and disconnected applications.',
    outcomes: ['Fewer repetitive administrative steps', 'Clearer parent and student visibility', 'Consistent operational reporting', 'Role-specific access for staff'],
    capabilities: [
      { title: 'Administration', description: 'Admissions, attendance, fees, classes, and staff workflows.' },
      { title: 'Portals', description: 'Student, parent, teacher, and management experiences.' },
      { title: 'Communication', description: 'Notices, reminders, updates, and structured follow-up.' },
      { title: 'Reporting', description: 'Operational and academic views built from consistent data.' },
    ],
    process: sharedProcess,
    faq: [{ q: 'Can you integrate with an existing school system?', a: 'Yes. We first assess the available APIs, data quality, ownership, and migration requirements.' }],
  },
  {
    slug: 'financial-services',
    name: 'Financial Services',
    eyebrow: 'Finance technology',
    title: 'Traceable workflows for teams where accuracy matters.',
    description: 'Operational dashboards, approvals, reconciliations, and customer-facing systems built with clear controls.',
    metaTitle: 'Financial Services Software Development',
    metaDescription: 'Custom financial services software for reporting, reconciliation, approvals, dashboards, portals, and workflow automation.',
    problem: 'Finance operations become expensive and risky when approvals, reporting, and reconciliation depend on scattered files and informal handoffs.',
    outcomes: ['More visible approvals and ownership', 'Reduced repetitive reconciliation work', 'Consistent operational reporting', 'Audit-friendly workflow records'],
    capabilities: [
      { title: 'Operational workflows', description: 'Approvals, reconciliation, exceptions, and controlled handoffs.' },
      { title: 'Dashboards', description: 'Consistent financial and operational reporting.' },
      { title: 'Portals', description: 'Secure customer and partner experiences.' },
      { title: 'Automation', description: 'Rules and AI assistance with clear validation and review.' },
    ],
    process: sharedProcess,
    faq: [{ q: 'Do you provide regulatory advice?', a: 'No. We implement technical controls and evidence in collaboration with your qualified legal, risk, and compliance stakeholders.' }],
  },
  {
    slug: 'small-business',
    name: 'Small Business',
    eyebrow: 'Small business technology',
    title: 'Practical digital systems that help small teams grow.',
    description: 'Websites, lead capture, bookings, commerce, customer communication, and lightweight automation without unnecessary complexity.',
    metaTitle: 'Websites and Automation for Small Business',
    metaDescription: 'Small business websites, booking systems, lead capture, commerce, AI reception, and workflow automation.',
    problem: 'Small teams need technology that creates immediate leverage without adding another complicated system to maintain.',
    outcomes: ['A stronger, more credible digital presence', 'More consistent lead capture and response', 'Less repetitive administrative work', 'Simple systems the team can own'],
    capabilities: [
      { title: 'Web presence', description: 'Fast websites with clear services, proof, and calls to action.' },
      { title: 'Lead operations', description: 'Forms, qualification, CRM routing, and follow-up.' },
      { title: 'Bookings and commerce', description: 'Integrated scheduling, payment, and customer communication.' },
      { title: 'Automation', description: 'Lightweight AI and workflow improvements matched to the team.' },
    ],
    process: sharedProcess,
    faq: [{ q: 'Can you start with a smaller first phase?', a: 'Yes. A focused first milestone is often the best way to create value without overcommitting budget or complexity.' }],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

export function getIndustryPage(slug: string) {
  return industryPages.find((page) => page.slug === slug);
}
