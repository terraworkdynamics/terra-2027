import type { Metadata } from 'next';
import Link from 'next/link';
import { industryPages } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Technology delivery for healthcare, education, financial services, and small businesses from TerraDigitalize Dynamics.',
  alternates: { canonical: '/industries/' },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="site-shell max-w-4xl">
          <p className="kicker">Industries</p>
          <h1 className="display-title text-balance mt-6">Domain context changes how good software gets built.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            We apply a consistent engineering system while adapting workflows, review boundaries, and evidence to each operating environment.
          </p>
        </div>
      </section>
      <section className="section-pad border-t border-[var(--line)] bg-white">
        <div className="site-shell grid gap-4 md:grid-cols-2">
          {industryPages.map((industry, index) => (
            <Link key={industry.slug} href={`/industries/${industry.slug}`} className="group rounded-2xl border border-[var(--line)] bg-[var(--background)] p-7 transition hover:-translate-y-1 hover:border-[var(--line-strong)] sm:p-9">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--signal-dark)]">0{index + 1}</span>
                <span className="text-[var(--signal)] transition group-hover:translate-x-1">→</span>
              </div>
              <h2 className="mt-12 text-3xl font-semibold tracking-[-0.045em] text-[var(--ink)]">{industry.name}</h2>
              <p className="mt-4 leading-7 text-[var(--muted)]">{industry.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
