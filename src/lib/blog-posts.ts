export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] };

export type BlogPostData = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  keywords: string[];
  blocks: BlogBlock[];
};

export const blogPosts: BlogPostData[] = [
  {
    slug: 'agentic-ai-businesses',
    title: 'What is Agentic AI and Why Businesses Need It',
    category: 'Agentic AI',
    excerpt:
      'Agentic AI moves beyond chat. It plans, uses tools, and completes work across your systems so teams spend less time on repetitive coordination.',
    date: '2026-03-12',
    keywords: ['agentic AI', 'AI agents for business', 'workflow automation', 'AI development company'],
    blocks: [
      {
        type: 'p',
        text: 'Agentic AI is the shift from software that answers questions to software that can pursue a goal. Instead of waiting for a prompt and returning a paragraph, an agent can inspect context, choose tools, take steps, and check whether the outcome is good enough. For operators, that is the difference between an assistant that drafts an email and a system that can qualify a lead, update a CRM, and schedule the next action.',
      },
      {
        type: 'h2',
        text: 'From prediction to execution',
      },
      {
        type: 'p',
        text: 'Most business work is a sequence, not a single prompt. A support ticket, a loan review, a school admission, or a clinic appointment all require data lookup, rules, communication, and follow-up. Traditional automation breaks when the path changes. Agentic systems are useful because they can reason through exceptions, ask for missing information, and keep moving while humans stay in control of sensitive approvals.',
      },
      {
        type: 'ul',
        items: [
          'Lead qualification and proposal drafting with CRM updates',
          'Support routing with context-rich handoff to a human agent',
          'Operations monitoring with alerts and recommended next steps',
          'Internal research across documents, dashboards, and APIs',
        ],
      },
      {
        type: 'h2',
        text: 'Why this matters now',
      },
      {
        type: 'p',
        text: 'Teams do not scale linearly with demand. Agentic workflows absorb volume without multiplying headcount, and they create a useful feedback loop: every approval, edit, or rejection makes the next run more aligned with how the company actually works. The companies that start with one high-friction process—onboarding, invoicing, ticket triage—compound that advantage quarter after quarter.',
      },
      {
        type: 'p',
        text: 'The best implementations are not about replacing people. They are about giving teams a reliable execution layer so specialists spend time on judgment, relationships, and strategy. That is the practical reason businesses need agentic AI: not novelty, but fewer handoff delays and more consistent outcomes.',
      },
    ],
  },
  {
    slug: 'ai-chatbots-customer-support',
    title: 'How AI Chatbots Transform Customer Support',
    category: 'Artificial Intelligence',
    excerpt:
      'Modern AI chatbots resolve routine requests instantly, keep policy consistent, and free human agents for the conversations that need care.',
    date: '2026-03-28',
    keywords: ['AI chatbot development', 'customer support automation', 'conversational AI'],
    blocks: [
      {
        type: 'p',
        text: 'Customer support used to mean queues, scripts, and uneven quality across shifts. AI chatbots change that model. They can greet every visitor instantly, understand intent, and complete the first layer of work—answers, troubleshooting, account status, returns, callbacks—without waiting for an agent to become free.',
      },
      {
        type: 'h2',
        text: 'What a production chatbot actually does',
      },
      {
        type: 'p',
        text: 'A useful chatbot is not a widget with canned replies. It is connected to the same tools your team uses: knowledge bases, order systems, ticketing, and identity. That is how it can be accurate instead of merely fluent. When a case is sensitive, technical, or high-value, it should transfer the full conversation so the human does not start from zero.',
      },
      {
        type: 'ul',
        items: [
          '24/7 first-line coverage across web, app, and WhatsApp',
          'Consistent tone and policy on every channel',
          'Lower cost per routine interaction',
          'A live map of recurring product friction',
        ],
      },
      {
        type: 'h2',
        text: 'A hybrid team beats a fully automated one',
      },
      {
        type: 'p',
        text: 'The strongest support orgs treat chatbots as teammates. Automation handles volume. People handle nuance. Together they reduce wait times, raise first-contact resolution for common issues, and give product teams better evidence about what customers actually struggle with. That combination is how support becomes a growth function instead of a cost center.',
      },
    ],
  },
  {
    slug: 'generative-search-optimization',
    title: 'Generative Search Optimization Explained',
    category: 'Generative Search Optimization',
    excerpt:
      'GEO is how brands stay visible when answers are generated by AI. Clear structure, proof, and depth matter more than thin keyword pages.',
    date: '2026-04-09',
    keywords: ['generative search optimization', 'GEO', 'AI search visibility', 'content strategy'],
    blocks: [
      {
        type: 'p',
        text: 'Generative Search Optimization, or GEO, is the practice of making your expertise easy for AI answer engines to find, trust, and cite. Users increasingly receive a synthesized answer instead of a page of blue links. If your content is vague, thin, or hard to parse, your brand can disappear from the conversation even when you know the subject well.',
      },
      {
        type: 'h2',
        text: 'What GEO actually rewards',
      },
      {
        type: 'p',
        text: 'GEO is not a trick. It is content design. Pages should answer a specific question early, define terms, show evidence, and organize ideas with clean headings. Models prefer sources they can summarize without guessing. That means current data, consistent terminology, named authors, and enough depth to cover comparisons, caveats, and implementation.',
      },
      {
        type: 'ul',
        items: [
          'Direct answers near the top of the page',
          'Structured headings and concise summaries',
          'Original examples, numbers, and process detail',
          'Technical hygiene: crawlability, schema, and speed',
        ],
      },
      {
        type: 'h2',
        text: 'GEO and SEO belong together',
      },
      {
        type: 'p',
        text: 'Treat GEO as an evolution of SEO, not a replacement. Rankings still matter for people who browse results. Citations matter for people who ask assistants. The teams that win design one body of work that is useful to both: the best answer for humans, and the clearest source for machines.',
      },
    ],
  },
  {
    slug: 'future-ai-business-automation',
    title: 'Future of AI in Business Automation',
    category: 'Technology Trends',
    excerpt:
      'Automation is moving from brittle rules to adaptive orchestration. The next advantage is outcome-based workflows with human governance.',
    date: '2026-04-22',
    keywords: ['business automation', 'AI operations', 'intelligent workflows', 'digital transformation'],
    blocks: [
      {
        type: 'p',
        text: 'Classic automation was excellent at repeating a known path and poor at handling change. The next wave of AI automation is adaptive. It can read context, handle exceptions, and coordinate work across CRMs, ERPs, inboxes, and internal tools. The unit of design is no longer a single task. It is an outcome: lead-to-revenue, procure-to-pay, support-to-retention.',
      },
      {
        type: 'h2',
        text: 'What changes for operators',
      },
      {
        type: 'p',
        text: 'People remain essential, but their role becomes supervisory. They set policy, approve high-risk steps, and improve the system when it is wrong. Meanwhile the automation layer learns from those corrections. Accuracy, speed, and cost improve together when the feedback loop is deliberate.',
      },
      {
        type: 'ul',
        items: [
          'Event-driven workflows instead of nightly batch jobs',
          'Human approval on money, legal, and customer-risk steps',
          'Audit trails for every AI action',
          'Continuous evaluation against real business metrics',
        ],
      },
      {
        type: 'h2',
        text: 'Governance is the differentiator',
      },
      {
        type: 'p',
        text: 'Speed without control is not a strategy. The companies that will look “AI-native” in a few years are the ones combining automation with security, compliance, and clear ownership. That balance turns automation from a cost-saving script into a durable operating capability.',
      },
    ],
  },
  {
    slug: 'scalable-saas-modern-stack',
    title: 'Building Scalable SaaS with a Modern Stack',
    category: 'Software Development',
    excerpt:
      'A modern SaaS stack is less about trendy tools and more about architecture that can grow from MVP to enterprise without a rewrite.',
    date: '2026-05-06',
    keywords: ['SaaS development', 'Next.js', 'scalable software architecture', 'multi-tenant SaaS'],
    blocks: [
      {
        type: 'p',
        text: 'Shipping a SaaS product quickly is easy. Shipping one that still feels fast, secure, and cheap to change after the tenth customer is harder. A modern stack—Next.js, typed APIs, managed data, cloud-native jobs—gives product teams speed without boxing the architecture into a dead end.',
      },
      {
        type: 'h2',
        text: 'Foundations that age well',
      },
      {
        type: 'p',
        text: 'The decisions that matter early are not logos on a slide. They are domain boundaries, data contracts, multi-tenant isolation, role-based access, and an audit trail. B2B buyers will ask for those later. Building them in from the start is cheaper than bolting them on after you have traction.',
      },
      {
        type: 'ul',
        items: [
          'Modular frontends that product teams can iterate independently',
          'Clear APIs and async jobs for work that should not block a request',
          'Observability, backups, and CI that make releases boring',
          'Security defaults: auth, encryption, least privilege, dependency hygiene',
        ],
      },
      {
        type: 'h2',
        text: 'Adaptability is the real advantage',
      },
      {
        type: 'p',
        text: 'The point of a modern stack is not fashion. It is the ability to test pricing, add a module, enter a new region, or satisfy an enterprise checklist without rebuilding the company. That is how an MVP becomes a durable product on the same core.',
      },
    ],
  },
  {
    slug: 'geo-vs-seo',
    title: 'GEO vs SEO: What You Need to Know',
    category: 'Digital Marketing',
    excerpt:
      'SEO wins classic search results. GEO wins AI-generated answers. The strongest brands design content for both discovery surfaces.',
    date: '2026-05-18',
    keywords: ['GEO vs SEO', 'search engine optimization', 'AI search', 'digital marketing strategy'],
    blocks: [
      {
        type: 'p',
        text: 'SEO and GEO optimize for different behaviors. SEO helps you appear when someone scans a results page and clicks. GEO helps you appear when someone asks an assistant and receives a generated answer. Both still matter because discovery is splitting across those two interfaces.',
      },
      {
        type: 'h2',
        text: 'Where the tactics overlap',
      },
      {
        type: 'p',
        text: 'Technical quality, topical authority, and genuine usefulness help both channels. GEO simply raises the bar on clarity. If a model cannot extract a clean definition, comparison, or how-to, it is less likely to cite you. Thin pages built only for a keyword are weaker than resources that cover intent, trade-offs, and next steps.',
      },
      {
        type: 'ul',
        items: [
          'SEO: intent mapping, metadata, links, Core Web Vitals',
          'GEO: answer-first writing, evidence, entity clarity, citation readiness',
          'Shared: crawlability, schema, original expertise, update cadence',
        ],
      },
      {
        type: 'h2',
        text: 'Measure more than rankings',
      },
      {
        type: 'p',
        text: 'Keep tracking rankings and organic traffic. Also watch branded search, AI referrals, and whether visitors from assistant-led journeys convert. Visibility is no longer only a position on page one. It is whether your expertise is present wherever the next question is asked.',
      },
    ],
  },
  {
    slug: 'custom-software-vs-off-the-shelf',
    title: 'Custom Software vs Off-the-Shelf: How to Choose',
    category: 'Software Development',
    excerpt:
      'Buy when the process is standard. Build when the process is your advantage. A clear decision framework saves years of tool sprawl.',
    date: '2026-06-02',
    keywords: ['custom software development', 'build vs buy', 'enterprise software', 'digital operations'],
    blocks: [
      {
        type: 'p',
        text: 'Most growing companies accumulate a pile of SaaS tools and spreadsheets. Some of that is healthy. Some of it is a tax. The build-versus-buy question is really a question about where your business is unique. If a workflow is generic, a product already exists. If a workflow is how you win, custom software can become an asset instead of a monthly rental.',
      },
      {
        type: 'h2',
        text: 'A simple decision test',
      },
      {
        type: 'ul',
        items: [
          'Buy when compliance, payroll, email, or accounting are table stakes',
          'Build when the workflow encodes your pricing, operations, or customer experience',
          'Integrate when the truth lives in more than one system',
          'Start with a thin custom layer before you replace everything',
        ],
      },
      {
        type: 'h2',
        text: 'The hidden cost of “just one more tool”',
      },
      {
        type: 'p',
        text: 'Off-the-shelf software is fast to start and expensive to stretch. Teams invent workarounds, export CSVs, and hire people to copy data between tabs. Custom software is slower to start and cheaper to operate when it removes that glue work. The right answer is often a hybrid: keep the commodity systems, and build the connective tissue that makes them feel like one product.',
      },
      {
        type: 'p',
        text: 'At TerraDigitalize Dynamics we usually prototype the custom slice first—the dashboard, the agent, the workflow—then decide what should remain a vendor product. That keeps risk small and value visible.',
      },
    ],
  },
  {
    slug: 'choosing-an-ai-development-partner',
    title: 'How to Choose an AI Development Partner',
    category: 'AI Strategy',
    excerpt:
      'The right AI partner talks about workflows, data, and guardrails—not demos. Here is a practical checklist for founders and operators.',
    date: '2026-06-20',
    keywords: ['AI development partner', 'AI consulting', 'hire AI developers', 'Bengaluru AI studio'],
    blocks: [
      {
        type: 'p',
        text: 'AI projects fail for ordinary reasons: unclear ownership, messy data, no evaluation, and a demo that never meets a real process. Choosing a partner is therefore less about model names and more about whether they can sit inside your operations and ship something your team will actually use.',
      },
      {
        type: 'h2',
        text: 'Questions worth asking',
      },
      {
        type: 'ul',
        items: [
          'Which workflow will this change in the first 30 days?',
          'What data is required, and who owns quality?',
          'Where does a human approve, override, or stop the system?',
          'How will we measure quality besides “it feels smart”?',
          'What happens after launch—monitoring, iteration, support?',
        ],
      },
      {
        type: 'h2',
        text: 'What good delivery looks like',
      },
      {
        type: 'p',
        text: 'A strong studio starts with discovery, not a model bake-off. They map the process, identify a narrow first use case, connect to real tools, and put evaluation in place before they scale. They write for production: logs, permissions, fallbacks, and a support path. Flashy prototypes are easy. Reliable agents in a clinic, school, or finance team are not.',
      },
      {
        type: 'p',
        text: 'If you want a partner that treats AI as product work—not a slide deck—look for evidence of shipped systems in sectors like healthcare, education, finance, and operations. That track record is more useful than a list of model APIs.',
      },
    ],
  },
  {
    slug: 'digital-systems-for-small-businesses',
    title: 'Digital Systems That Help Small Businesses Grow',
    category: 'Small Business',
    excerpt:
      'Small teams do not need a bloated stack. They need a site that converts, a simple operations layer, and an assistant that never drops a lead.',
    date: '2026-07-08',
    keywords: ['small business websites', 'local business digital growth', 'booking systems', 'AI for small business'],
    blocks: [
      {
        type: 'p',
        text: 'A small business does not lose to a larger competitor because it lacks software logos. It loses because inquiries go unanswered, the website is slow, and operations live in someone’s head. The digital system that actually helps is usually modest: a fast site, a clear offer, bookings or payments, and a lightweight assistant that captures intent after hours.',
      },
      {
        type: 'h2',
        text: 'A practical stack',
      },
      {
        type: 'ul',
        items: [
          'A mobile-first website with local SEO and clear calls to action',
          'A booking, inquiry, or storefront flow that owners can update',
          'WhatsApp or chat capture so leads do not disappear overnight',
          'Simple reporting: which pages convert, which services sell',
        ],
      },
      {
        type: 'h2',
        text: 'Where AI is actually useful',
      },
      {
        type: 'p',
        text: 'For a clinic, salon, tuition center, or local services firm, AI is most valuable as a receptionist and a follow-up engine. It can answer hours, prices, and availability, then hand a human the context. It should not pretend to replace the owner. Used this way, digital systems create more inquiries and less chaos—the combination small teams actually need.',
      },
    ],
  },
  {
    slug: 'rag-pipelines-for-company-knowledge',
    title: 'RAG Pipelines: Turning Company Knowledge into Answers',
    category: 'Agentic AI',
    excerpt:
      'Retrieval-augmented generation lets teams ask their own documents. Done well, it is accurate. Done poorly, it hallucinates with confidence.',
    date: '2026-07-24',
    keywords: ['RAG pipelines', 'enterprise knowledge base', 'vector databases', 'internal AI assistants'],
    blocks: [
      {
        type: 'p',
        text: 'Most companies already have the answers. They are trapped in PDFs, tickets, wikis, and inboxes. Retrieval-augmented generation, or RAG, is a pattern for letting people ask those sources in natural language. The model does not invent policy. It retrieves the relevant passages and then writes an answer with that context in view.',
      },
      {
        type: 'h2',
        text: 'The parts that actually matter',
      },
      {
        type: 'ul',
        items: [
          'Clean source documents with owners and update dates',
          'Chunking and metadata that match how people ask questions',
          'Permissions so private data never leaks across teams',
          'Citations back to the original file so humans can verify',
        ],
      },
      {
        type: 'h2',
        text: 'Why “just add a chatbot” fails',
      },
      {
        type: 'p',
        text: 'If the knowledge base is stale, the assistant will be stale. If permissions are missing, it becomes a security incident. If there is no evaluation set, nobody notices drift. A production RAG system is closer to a search product than a demo: indexing, access control, monitoring, and a path for subject-matter experts to correct it.',
      },
      {
        type: 'p',
        text: 'When those pieces are in place, internal Q&A becomes a daily tool—for support, sales, operations, and new-hire onboarding. That is one of the highest-ROI AI projects a company can ship, because it uses knowledge you already paid to create.',
      },
    ],
  },
];

export const blogPostsBySlug = Object.fromEntries(blogPosts.map((post) => [post.slug, post])) as Record<
  string,
  BlogPostData
>;

export function getPostPlainText(post: BlogPostData) {
  return post.blocks
    .map((block) => {
      if (block.type === 'ul') return block.items.join(' ');
      return block.text;
    })
    .join(' ');
}

export function getReadTime(post: BlogPostData) {
  const words = getPostPlainText(post).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function getRelatedPosts(slug: string, limit = 3) {
  const current = blogPostsBySlug[slug];
  if (!current) return blogPosts.slice(0, limit);

  const sameCategory = blogPosts.filter((post) => post.slug !== slug && post.category === current.category);
  const others = blogPosts.filter((post) => post.slug !== slug && post.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}
