import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import SystemCanvas from '@/components/visuals/SystemCanvas';
import { products } from '@/lib/products';
import { blogPosts } from '@/lib/blog-posts';

const capabilities = [
  {
    n: '01',
    title: 'AI systems',
    description: 'Agents, RAG applications, copilots, evaluations, and workflow automation built for production.',
    href: '/services/ai-development',
    tags: ['Agents', 'RAG', 'LLMs', 'Automation'],
  },
  {
    n: '02',
    title: 'Custom software',
    description: 'SaaS platforms, internal tools, portals, and integrations shaped around how your business operates.',
    href: '/services/custom-software-development',
    tags: ['SaaS', 'Portals', 'APIs', 'ERP'],
  },
  {
    n: '03',
    title: 'Digital products',
    description: 'High-performance websites and mobile products designed to convert, scale, and remain maintainable.',
    href: '/services/web-development',
    tags: ['Next.js', 'Mobile', 'UX', 'Commerce'],
  },
  {
    n: '04',
    title: 'Data & growth',
    description: 'Analytics, dashboards, SEO, and generative search programs that turn delivery into measurable growth.',
    href: '/services/data-analytics',
    tags: ['BI', 'SEO', 'GEO', 'Cloud'],
  },
];

const process = [
  ['01', 'Discover', 'Map the business problem, users, data, constraints, and the smallest valuable release.'],
  ['02', 'Design', 'Define the system architecture and interface before expensive development begins.'],
  ['03', 'Build', 'Ship working software in weekly increments with visible progress and early feedback.'],
  ['04', 'Launch', 'Test, document, deploy, and train the people who will operate the system.'],
  ['05', 'Improve', 'Measure production behavior, resolve friction, and extend what creates value.'],
];

export default function HomePage() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-36 top-12 h-[30rem] w-[30rem] rounded-full bg-[rgba(138,214,232,.16)] blur-3xl" />
          <div className="absolute -left-36 top-72 h-96 w-96 rounded-full bg-[rgba(220,61,50,.09)] blur-3xl" />
        </div>
        <div className="site-shell grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="kicker">AI development & custom software · Bengaluru</p>
            <h1 className="display-title text-balance mt-6">
              We build intelligent software that moves your business forward.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              TerraDigitalize Dynamics designs production AI systems, custom platforms, websites,
              and mobile products for teams ready to replace manual work with dependable technology.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary-brand">
                Start a project <span aria-hidden>↗</span>
              </Link>
              <Link href="/case-studies" className="btn-secondary-brand">
                See how we work
              </Link>
            </div>
            <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.13em] text-[var(--muted)]">
              Discovery call · Written scope · Weekly demos · Full handover
            </p>
          </div>
          <SystemCanvas />
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white">
        <div className="site-shell grid grid-cols-2 divide-x divide-y divide-[var(--line)] sm:grid-cols-4 sm:divide-y-0">
          {[
            ['40+', 'clients served'],
            ['100+', 'websites shipped'],
            ['4', 'AI products in production'],
            ['Bengaluru', 'engineering studio'],
          ].map(([value, label]) => (
            <div key={label} className="px-4 py-7 sm:px-6">
              <p className="text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)]">{value}</p>
              <p className="mt-1 text-xs text-[var(--muted)]">{label}</p>
            </div>
          ))}
        </div>
        <p className="site-shell pb-3 text-right font-mono text-[0.58rem] uppercase tracking-wider text-[var(--muted)]">
          Company-reported delivery figures
        </p>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <Reveal className="max-w-3xl">
            <p className="kicker">Our AI products</p>
            <h2 className="section-title text-balance mt-5">
              Four focused systems. Built in-house. Running in production.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
              Our product work keeps our delivery practice honest: real users, real data, real deployment constraints.
              Public access remains limited while each product is in stealth go-to-market.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.06}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group block min-h-[19rem] overflow-hidden rounded-2xl border border-[var(--line)] bg-white p-6 transition hover:-translate-y-1 hover:border-[var(--line-strong)] hover:shadow-[0_26px_70px_rgba(17,18,20,.1)] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-[var(--signal-dark)]">
                      {product.category}
                    </span>
                    <span className="rounded-full border border-[var(--line)] px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-wider text-[var(--muted)]">
                      Production / Stealth
                    </span>
                  </div>
                  <div className="mt-12 flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--graphite)] font-mono text-sm text-[var(--ice)]">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.035em] text-[var(--ink)]">{product.name}</h3>
                      <p className="mt-2 font-medium text-[var(--signal-dark)]">{product.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-6 line-clamp-3 text-sm leading-7 text-[var(--muted)]">{product.description}</p>
                  <p className="mt-6 text-sm font-bold text-[var(--ink)]">
                    Explore product <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--graphite)] text-white">
        <div className="site-shell">
          <Reveal className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="kicker !text-[var(--ice)] before:!bg-[var(--ice)]">Services</p>
              <h2 className="section-title mt-5 !text-white">One engineering partner from idea to operation.</h2>
            </div>
            <p className="max-w-2xl self-end text-lg leading-8 text-[var(--graphite-muted)] lg:justify-self-end">
              Strategy, product design, engineering, deployment, and growth—connected by one accountable team.
            </p>
          </Reveal>

          <div className="mt-14 border-t border-white/10">
            {capabilities.map((item) => (
              <Link
                key={item.n}
                href={item.href}
                className="group grid gap-4 border-b border-white/10 py-8 transition hover:bg-white/[0.025] sm:grid-cols-[4rem_1fr_1.2fr] sm:px-3"
              >
                <span className="font-mono text-xs text-[var(--ice)]">{item.n}</span>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">{item.title}</h3>
                <div>
                  <p className="leading-7 text-[var(--graphite-muted)]">{item.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wider text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/services" className="btn-primary-brand mt-10">Explore all services</Link>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <p className="kicker">Selected engagement</p>
            <h2 className="section-title mt-5">From fragmented operations to one dependable platform.</h2>
            <p className="mt-5 leading-7 text-[var(--muted)]">
              An anonymized education engagement showing the structure of our work. Client-identifying screenshots
              and verified outcome metrics will be added with approval.
            </p>
            <Link href="/case-studies" className="btn-secondary-brand mt-7">View case studies</Link>
          </Reveal>
          <Reveal delay={0.08} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
            <div className="grid min-h-[25rem] sm:grid-cols-[.9fr_1.1fr]">
              <div className="bg-[var(--signal)] p-7 text-white">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/70">Anonymized case study</p>
                <h3 className="mt-16 text-3xl font-semibold tracking-[-0.045em]">Education operations platform</h3>
                <p className="mt-5 text-sm leading-7 text-white/80">
                  Attendance, fees, reporting, and family communication consolidated into one role-based system.
                </p>
              </div>
              <div className="p-7 sm:p-8">
                {[
                  ['Problem', 'Critical workflows lived across paper, spreadsheets, and disconnected tools.'],
                  ['Build', 'A responsive portal, workflow engine, reporting layer, and role-based administration.'],
                  ['Outcome', 'A single operating surface with fewer handoffs and clearer day-to-day visibility.'],
                ].map(([title, copy]) => (
                  <div key={title} className="border-b border-[var(--line)] py-5 first:pt-0 last:border-0">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-[var(--signal-dark)]">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-y border-[var(--line)] bg-white">
        <div className="site-shell">
          <Reveal className="max-w-2xl">
            <p className="kicker">Delivery system</p>
            <h2 className="section-title mt-5">Visible progress. Fewer surprises.</h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-5">
            {process.map(([number, title, copy]) => (
              <div key={number} className="bg-[var(--background)] p-6">
                <span className="font-mono text-xs text-[var(--signal-dark)]">{number}</span>
                <h3 className="mt-8 text-lg font-semibold text-[var(--ink)]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="kicker">Insights</p>
              <h2 className="section-title mt-5">Practical thinking for teams building with AI.</h2>
            </div>
            <Link href="/blog" className="text-sm font-bold text-[var(--signal-dark)]">All insights →</Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="light-card group rounded-2xl p-6 transition hover:-translate-y-1">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--signal-dark)]">{post.category}</p>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-[var(--ink)]">{post.title}</h3>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-[var(--muted)]">{post.excerpt}</p>
                <p className="mt-8 text-sm font-bold text-[var(--ink)]">Read article →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="site-shell tech-surface overflow-hidden rounded-[1.75rem] px-6 py-14 text-center sm:px-10 sm:py-20">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.17em] text-[var(--ice)]">Build with TerraDigitalize Dynamics</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
            Turn the workflow slowing you down into software that compounds.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[var(--graphite-muted)]">
            Tell us what is broken, manual, or ready to scale. We will reply with a clear next step.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary-brand">Start a project</Link>
            <Link href="/book-a-demo" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white hover:bg-white/5">
              Book a product demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
