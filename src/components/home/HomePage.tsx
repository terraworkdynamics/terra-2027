import Link from 'next/link';
import Reveal, { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import MaskText from '@/components/motion/MaskText';
import ArrowChip from '@/components/ui/ArrowChip';
import ButtonContent from '@/components/ui/ButtonContent';
import HeroSection from '@/components/home/HeroSection';
import WordSwap from '@/components/home/WordSwap';
import ProcessSteps from '@/components/home/ProcessSteps';
import SectionDots from '@/components/home/SectionDots';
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

const sectionDots = [
  { id: 'top', label: 'Intro' },
  { id: 'capabilities', label: 'What we build' },
  { id: 'products', label: 'AI products' },
  { id: 'services', label: 'Services' },
  { id: 'engagement', label: 'Selected engagement' },
  { id: 'process', label: 'Delivery system' },
  { id: 'insights', label: 'Insights' },
  { id: 'start', label: 'Start a project' },
];

export default function HomePage() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <>
      <SectionDots sections={sectionDots} />
      <HeroSection />
      <WordSwap items={capabilities} />

      {/* Slides up over the pinned dark section, like the reference's stacked panels. */}
      <section
        id="products"
        className="section-pad relative z-10 rounded-t-[2.5rem] bg-[var(--background)] shadow-[0_-30px_80px_rgba(0,0,0,.25)] motion-safe:-mt-[100svh]"
      >
        <div className="site-shell">
          <Reveal className="max-w-3xl">
            <p className="kicker">Our AI products</p>
            <MaskText
              as="h2"
              inView
              className="section-title text-balance mt-5"
              text="Four focused systems. Built in-house. Running in production."
            />
            <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
              Our product work keeps our delivery practice honest: real users, real data, real deployment constraints.
              Public access remains limited while each product is in stealth go-to-market.
            </p>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2">
            {products.map((product, index) => (
              <RevealItem key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="card-lift group block min-h-[19rem] overflow-hidden rounded-2xl border border-[var(--line)] bg-white p-6 sm:p-8"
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
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--graphite)] font-mono text-sm text-[var(--ice)] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-[-8deg] group-hover:scale-110">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.035em] text-[var(--ink)]">{product.name}</h3>
                      <p className="mt-2 font-medium text-[var(--signal-dark)]">{product.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-6 line-clamp-3 text-sm leading-7 text-[var(--muted)]">{product.description}</p>
                  <p className="mt-6 flex items-center gap-3 text-sm font-bold text-[var(--ink)]">
                    Explore product
                    <span className="icon-chip !h-9 !w-9">
                      <ArrowChip direction="right" size={15} />
                    </span>
                  </p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="services" className="section-pad bg-[var(--graphite)] text-white">
        <div className="site-shell">
          <Reveal className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="kicker !text-[var(--ice)] before:!bg-[var(--ice)]">Services</p>
              <MaskText
                as="h2"
                inView
                className="section-title mt-5 !text-white"
                text="One engineering partner from idea to operation."
              />
            </div>
            <p className="max-w-2xl self-end text-lg leading-8 text-[var(--graphite-muted)] lg:justify-self-end">
              Strategy, product design, engineering, deployment, and growth—connected by one accountable team.
            </p>
          </Reveal>

          <RevealGroup className="mt-14 border-t border-white/10" stagger={0.09}>
            {capabilities.map((item) => (
              <RevealItem key={item.n}>
                <Link
                  href={item.href}
                  className="group relative grid gap-4 border-b border-white/10 py-8 sm:grid-cols-[4rem_1fr_1.2fr_auto] sm:px-3"
                >
                  {/* Hover fill rising from the bottom edge */}
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-white/[0.035] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100"
                  />
                  <span className="relative font-mono text-xs text-[var(--ice)]">{item.n}</span>
                  <h3 className="relative text-xl font-semibold text-white transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2 sm:text-2xl">
                    {item.title}
                  </h3>
                  <div className="relative">
                    <p className="leading-7 text-[var(--graphite-muted)]">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wider text-white/70">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="icon-chip icon-chip-dark relative hidden self-center transition-colors duration-300 group-hover:!border-[var(--signal)] group-hover:!bg-[var(--signal)] group-hover:!text-white sm:inline-grid">
                    <ArrowChip direction="up-right" size={15} />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
          <Link href="/services" className="btn-primary-brand mt-10">
            <ButtonContent icon="right">Explore all services</ButtonContent>
          </Link>
        </div>
      </section>

      <section id="engagement" className="section-pad">
        <div className="site-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <p className="kicker">Selected engagement</p>
            <MaskText as="h2" inView className="section-title mt-5" text="From fragmented operations to one dependable platform." />
            <p className="mt-5 leading-7 text-[var(--muted)]">
              An anonymized education engagement showing the structure of our work. Client-identifying screenshots
              and verified outcome metrics will be added with approval.
            </p>
            <Link href="/case-studies" className="btn-secondary-brand mt-7">
              <ButtonContent icon="right">View case studies</ButtonContent>
            </Link>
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
              <RevealGroup className="p-7 sm:p-8" stagger={0.12} delay={0.2}>
                {[
                  ['Problem', 'Critical workflows lived across paper, spreadsheets, and disconnected tools.'],
                  ['Build', 'A responsive portal, workflow engine, reporting layer, and role-based administration.'],
                  ['Outcome', 'A single operating surface with fewer handoffs and clearer day-to-day visibility.'],
                ].map(([title, copy]) => (
                  <RevealItem key={title} className="border-b border-[var(--line)] py-5 first:pt-0 last:border-0">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-[var(--signal-dark)]">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{copy}</p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessSteps steps={process} />

      <section id="insights" className="section-pad">
        <div className="site-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="kicker">Insights</p>
              <MaskText as="h2" inView className="section-title mt-5" text="Practical thinking for teams building with AI." />
            </div>
            <Link href="/blog" className="text-link !text-[var(--signal-dark)]">
              All insights
              <ArrowChip direction="right" size={14} />
            </Link>
          </div>
          <RevealGroup className="mt-10 grid gap-4 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <RevealItem key={post.slug} className="h-full">
                <Link href={`/blog/${post.slug}`} className="light-card card-lift group flex h-full flex-col rounded-2xl p-6">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--signal-dark)]">{post.category}</p>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-[var(--ink)]">{post.title}</h3>
                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-[var(--muted)]">{post.excerpt}</p>
                  <p className="mt-auto flex items-center gap-3 pt-8 text-sm font-bold text-[var(--ink)]">
                    Read article
                    <span className="icon-chip !h-9 !w-9">
                      <ArrowChip direction="right" size={15} />
                    </span>
                  </p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="start" className="pb-20 sm:pb-28">
        <Reveal className="site-shell tech-surface relative overflow-hidden rounded-[1.75rem] px-6 py-14 text-center sm:px-10 sm:py-20">
          <svg aria-hidden viewBox="0 0 600 600" className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 opacity-60">
            <circle cx="300" cy="300" r="290" fill="none" stroke="rgba(255,255,255,.06)" />
            <circle cx="300" cy="300" r="220" fill="none" stroke="rgba(138,214,232,.16)" strokeDasharray="2 8" className="ill-spin" />
            <circle cx="300" cy="300" r="150" fill="none" stroke="rgba(220,61,50,.22)" strokeDasharray="1 6" className="ill-spin-rev" />
          </svg>
          <p className="relative font-mono text-[0.68rem] uppercase tracking-[0.17em] text-[var(--ice)]">Build with TerraDigitalize Dynamics</p>
          <MaskText
            as="h2"
            inView
            className="relative mx-auto mt-6 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
            text="Turn the workflow slowing you down into software that compounds."
          />
          <p className="relative mx-auto mt-5 max-w-xl leading-7 text-[var(--graphite-muted)]">
            Tell us what is broken, manual, or ready to scale. We will reply with a clear next step.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary-brand">
              <ButtonContent icon="up-right">Start a project</ButtonContent>
            </Link>
            <Link href="/book-a-demo" className="btn-secondary-brand btn-on-dark">
              <ButtonContent>Book a product demo</ButtonContent>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
