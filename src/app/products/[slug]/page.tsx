import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { getProduct, products } from '@/lib/products';
import { siteName, siteUrl } from '@/lib/seo';
import ButtonContent from '@/components/ui/ButtonContent';
import MaskText from '@/components/motion/MaskText';

type Props = {
  params: Promise<{ slug: string }>;
};

const productContext: Record<string, { users: string[]; boundary: string; workflow: string[] }> = {
  'harvest-ai': {
    users: ['Farm operators', 'Agronomists', 'Field teams', 'Agricultural organizations'],
    boundary: 'HarvestAI supports operational decisions using available field and weather data. It does not replace agronomic expertise or guarantee yield.',
    workflow: ['Connect field, crop, and weather signals', 'Detect conditions that need attention', 'Prioritize actions for the field team', 'Review outcomes and improve planning'],
  },
  'interview-ai': {
    users: ['Talent teams', 'Hiring managers', 'Recruitment operations', 'High-volume employers'],
    boundary: 'InterviewAI structures evidence for human review. It does not make autonomous employment decisions, and hiring accountability remains with the employer.',
    workflow: ['Define role criteria and interview structure', 'Run consistent candidate conversations', 'Summarize evidence against the rubric', 'Send the record to human decision-makers'],
  },
  'clinic-ai': {
    users: ['Clinics', 'Care coordinators', 'Front-desk teams', 'Healthcare operators'],
    boundary: 'ClinicAI supports administrative and documentation workflows. It is not a diagnostic system and does not replace qualified clinical judgment.',
    workflow: ['Collect structured intake information', 'Route operational tasks and reminders', 'Assist with approved documentation workflows', 'Keep people in control of clinical decisions'],
  },
  'news-ai': {
    users: ['Newsrooms', 'Research teams', 'Communications teams', 'Media monitoring operations'],
    boundary: 'NewsAI helps monitor and organize source material. Editorial verification, rights review, and publication decisions remain with human teams.',
    workflow: ['Monitor approved sources', 'Group related developments', 'Draft source-linked briefings', 'Prioritize stories for editorial review'],
  },
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  const title = `${product.name} | ${product.category} AI Product`;
  return {
    title,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}/` },
    openGraph: { title, description: product.description, url: `/products/${product.slug}/` },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const context = productContext[product.slug];
  const pageUrl = `${siteUrl}/products/${product.slug}/`;

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: product.name,
            description: product.description,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            url: pageUrl,
            author: { '@type': 'Organization', name: siteName, url: siteUrl },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl}/products/` },
              { '@type': 'ListItem', position: 3, name: product.name, item: pageUrl },
            ],
          },
        ]}
      />

      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-[rgba(220,61,50,.11)] blur-3xl" />
        <div className="site-shell">
          <nav aria-label="Breadcrumb" className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[var(--muted)]">
            <Link href="/">Home</Link> / <Link href="/products">Products</Link> / <span className="text-[var(--ink)]">{product.name}</span>
          </nav>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--signal-soft)] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-[var(--signal-dark)]">Limited access</span>
                <span className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-wider text-[var(--muted)]">In production</span>
              </div>
              <p className="kicker mt-8">{product.category}</p>
              <MaskText as="h1" className="display-title mt-6" text={product.name} />
              <p className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)]">{product.tagline}</p>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--muted)]">{product.description}</p>
              <Link href={`/book-a-demo?product=${product.slug}`} className="btn-primary-brand mt-8"><ButtonContent icon="up-right">Request a private demo</ButtonContent></Link>
            </div>

            <div className="tech-surface rounded-[1.5rem] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.15em] text-[var(--ice)]">{product.name} / runtime</span>
                <span className="font-mono text-[0.6rem] text-emerald-300">● ACTIVE</span>
              </div>
              <div className="mt-6 space-y-3">
                {product.highlights.map((highlight, index) => (
                  <div key={highlight} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[.035] p-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[.06] font-mono text-[0.62rem] text-[var(--ice)]">0{index + 1}</span>
                    <span className="text-sm font-medium text-white">{highlight}</span>
                    <span className="ml-auto h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white">
        <div className="site-shell section-pad grid gap-12 lg:grid-cols-2">
          <div>
            <p className="kicker">Designed for</p>
            <h2 className="section-title mt-5">Teams doing consequential work.</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {context.users.map((user) => (
              <div key={user} className="rounded-xl border border-[var(--line)] bg-[var(--background)] p-5 text-sm font-semibold text-[var(--ink)]">{user}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <p className="kicker">Product workflow</p>
          <h2 className="section-title mt-5">From signal to reviewed action.</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-4">
            {context.workflow.map((step, index) => (
              <div key={step} className="bg-white p-6">
                <span className="font-mono text-xs text-[var(--signal-dark)]">0{index + 1}</span>
                <p className="mt-8 font-semibold leading-7 text-[var(--ink)]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--graphite)] text-white">
        <div className="site-shell grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <p className="kicker !text-[var(--ice)] before:!bg-[var(--ice)]">Responsible boundary</p>
          <div>
            <h2 className="section-title !text-white">AI should support accountable decisions—not obscure them.</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--graphite-muted)]">{context.boundary}</p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell text-center">
          <p className="kicker">Private preview</p>
          <h2 className="section-title text-balance mx-auto mt-5 max-w-3xl">See how {product.name} maps to your workflow.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[var(--muted)]">We share product walkthroughs selectively while the suite remains in stealth go-to-market.</p>
          <Link href={`/book-a-demo?product=${product.slug}`} className="btn-primary-brand mt-8"><ButtonContent icon="up-right">Request access</ButtonContent></Link>
        </div>
      </section>
    </>
  );
}
