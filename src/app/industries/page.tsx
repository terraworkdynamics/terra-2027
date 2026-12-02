import type { Metadata } from 'next';
import Link from 'next/link';
import { industryPages } from '@/lib/catalog';
import MaskText from '@/components/motion/MaskText';
import ArrowChip from '@/components/ui/ArrowChip';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';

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
          <MaskText as="h1" className="display-title text-balance mt-6" text="Domain context changes how good software gets built." />
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            We apply a consistent engineering system while adapting workflows, review boundaries, and evidence to each operating environment.
          </p>
        </div>
      </section>
      <section className="section-pad border-t border-[var(--line)] bg-white">
        <RevealGroup className="site-shell grid gap-4 md:grid-cols-2">
          {industryPages.map((industry, index) => (
            <RevealItem key={industry.slug} className="h-full"><Link href={`/industries/${industry.slug}`} className="card-lift group block h-full rounded-2xl border border-[var(--line)] bg-[var(--background)] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--signal-dark)]">0{index + 1}</span>
                <span className="icon-chip !h-9 !w-9"><ArrowChip direction="right" size={15} /></span>
              </div>
              <h2 className="mt-12 text-3xl font-semibold tracking-[-0.045em] text-[var(--ink)]">{industry.name}</h2>
              <p className="mt-4 leading-7 text-[var(--muted)]">{industry.description}</p>
            </Link></RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
