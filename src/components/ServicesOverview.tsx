import Link from 'next/link';
import { servicePages } from '@/lib/catalog';
import ButtonContent from '@/components/ui/ButtonContent';
import MaskText from '@/components/motion/MaskText';
import ArrowChip from '@/components/ui/ArrowChip';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import Counter from '@/components/motion/Counter';

export default function ServicesOverview() {
  return (
    <>
      <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="site-shell grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <div>
            <p className="kicker">Technology services</p>
            <MaskText as="h1" className="display-title text-balance mt-6" text="One team from system design to production." />
          </div>
          <div>
            <p className="text-lg leading-8 text-[var(--muted)]">
              AI engineering, software products, web and mobile delivery, data systems, cloud operations,
              and search growth—scoped clearly and shipped in visible increments.
            </p>
            <Link href="/contact" className="btn-primary-brand mt-7"><ButtonContent icon="up-right">Discuss your project</ButtonContent></Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white">
        <div className="site-shell grid grid-cols-2 divide-x divide-y divide-[var(--line)] sm:grid-cols-4 sm:divide-y-0">
          {[['40+', 'clients served'], ['100+', 'websites shipped'], ['Weekly', 'working demos'], ['Full', 'code handover']].map(([value, label]) => (
            <div key={label} className="p-6">
              <p className="text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)]"><Counter value={value} /></p>
              <p className="mt-1 text-xs text-[var(--muted)]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <div className="max-w-3xl">
            <p className="kicker">Capabilities</p>
            <h2 className="section-title mt-5">Choose the outcome. We assemble the right practice.</h2>
          </div>
          <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2">
            {servicePages.map((service, index) => (
              <RevealItem key={service.slug} className="h-full"><Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="light-card card-lift group block h-full rounded-2xl p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-[var(--signal-dark)]">{String(index + 1).padStart(2, '0')}</span>
                  <span className="icon-chip !h-9 !w-9"><ArrowChip direction="right" size={15} /></span>
                </div>
                <h2 className="mt-10 text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)]">{service.name}</h2>
                <p className="mt-3 leading-7 text-[var(--muted)]">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.outcomes.slice(0, 2).map((outcome) => (
                    <span key={outcome} className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs text-[var(--ink-soft)]">
                      {outcome}
                    </span>
                  ))}
                </div>
              </Link></RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="site-shell tech-surface rounded-[1.75rem] p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--ice)]">Not sure where to start?</p>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                Start with the business problem, not a technology label.
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-[var(--graphite-muted)]">
                We will help shape a focused first milestone and tell you directly when a simpler option is better.
              </p>
            </div>
            <Link href="/contact" className="btn-primary-brand"><ButtonContent icon="up-right">Talk to an engineer</ButtonContent></Link>
          </div>
        </div>
      </section>
    </>
  );
}
