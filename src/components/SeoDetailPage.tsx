import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import type { SeoPage } from '@/lib/catalog';
import { siteName, siteUrl } from '@/lib/seo';
import ButtonContent from '@/components/ui/ButtonContent';
import MaskText from '@/components/motion/MaskText';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { Plus } from 'lucide-react';

type SeoDetailPageProps = {
  page: SeoPage;
  collection: 'services' | 'industries';
};

export default function SeoDetailPage({ page, collection }: SeoDetailPageProps) {
  const pageUrl = `${siteUrl}/${collection}/${page.slug}/`;
  const label = collection === 'services' ? 'Services' : 'Industries';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': collection === 'services' ? 'Service' : 'WebPage',
      name: page.name,
      description: page.metaDescription,
      url: pageUrl,
      provider: collection === 'services' ? { '@type': 'Organization', name: siteName, url: siteUrl } : undefined,
      areaServed: collection === 'services' ? ['IN', 'US', 'GB', 'AE', 'SG'] : undefined,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: label, item: `${siteUrl}/${collection}/` },
        { '@type': 'ListItem', position: 3, name: page.name, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute -right-32 top-12 -z-10 h-[30rem] w-[30rem] rounded-full bg-[rgba(138,214,232,.17)] blur-3xl" />
        <div className="site-shell">
          <nav aria-label="Breadcrumb" className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            <Link href="/">Home</Link> <span aria-hidden>/</span> <Link href={`/${collection}`}>{label}</Link>{' '}
            <span aria-hidden>/</span> <span className="text-[var(--ink)]">{page.name}</span>
          </nav>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.12fr_.88fr] lg:items-end">
            <div>
              <p className="kicker">{page.eyebrow}</p>
              <MaskText as="h1" className="display-title text-balance mt-6" text={page.title} />
            </div>
            <div>
              <p className="text-lg leading-8 text-[var(--muted)]">{page.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary-brand"><ButtonContent icon="up-right">Discuss your project</ButtonContent></Link>
                <Link href="/case-studies" className="btn-secondary-brand"><ButtonContent>See our work</ButtonContent></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white py-12 sm:py-16">
        <div className="site-shell grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--signal-dark)]">The operating problem</p>
          <p className="max-w-3xl text-xl font-medium leading-9 tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">{page.problem}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <div className="max-w-3xl">
            <p className="kicker">What we build</p>
            <h2 className="section-title mt-5">Capabilities assembled around the outcome.</h2>
          </div>
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2">
            {page.capabilities.map((item, index) => (
              <RevealItem key={item.title} className="h-full"><article className="light-card card-lift h-full rounded-2xl p-6 sm:p-8">
                <p className="font-mono text-xs text-[var(--signal-dark)]">0{index + 1}</p>
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.03em] text-[var(--ink)]">{item.title}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{item.description}</p>
              </article></RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-pad bg-[var(--graphite)] text-white">
        <div className="site-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="kicker !text-[var(--ice)] before:!bg-[var(--ice)]">Expected outcomes</p>
            <h2 className="section-title mt-5 !text-white">What a successful engagement should change.</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {page.outcomes.map((outcome, index) => (
              <div key={outcome} className="bg-[var(--graphite)] p-6">
                <span className="font-mono text-xs text-[var(--ice)]">0{index + 1}</span>
                <p className="mt-8 font-semibold leading-7 text-white">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <p className="kicker">Delivery</p>
          <h2 className="section-title mt-5">A clear path from ambiguity to operation.</h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-4">
            {page.process.map((step, index) => (
              <li key={step} className="bg-white p-6">
                <span className="font-mono text-xs text-[var(--signal-dark)]">0{index + 1}</span>
                <p className="mt-8 text-sm font-medium leading-7 text-[var(--ink)]">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white">
        <div className="site-shell section-pad grid gap-12 lg:grid-cols-[.6fr_1.4fr]">
          <div>
            <p className="kicker">FAQ</p>
            <h2 className="section-title mt-5">Useful answers before we speak.</h2>
          </div>
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {page.faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[var(--ink)]">
                  {item.q}
                  <span className="icon-chip !h-8 !w-8 transition-transform duration-500 ease-[var(--ease-expo)] group-open:rotate-45"><Plus size={14} strokeWidth={1.75} aria-hidden /></span>
                </summary>
                <p className="max-w-2xl pt-4 leading-7 text-[var(--muted)]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell tech-surface rounded-[1.75rem] px-6 py-14 text-center sm:px-10">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--ice)]">Next step</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
            Start with the workflow that matters most.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[var(--graphite-muted)]">
            We will turn your context into a focused first milestone, a written scope, and a practical delivery plan.
          </p>
          <Link href="/contact" className="btn-primary-brand mt-8"><ButtonContent icon="up-right">Start a conversation</ButtonContent></Link>
        </div>
      </section>
    </>
  );
}
