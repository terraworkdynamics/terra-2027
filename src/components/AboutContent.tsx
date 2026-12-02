import Link from 'next/link';
import ButtonContent from '@/components/ui/ButtonContent';
import MaskText from '@/components/motion/MaskText';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import Counter from '@/components/motion/Counter';

export default function AboutContent() {
  return (
    <>
      <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="site-shell grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <div>
            <p className="kicker">About TerraDigitalize Dynamics</p>
            <MaskText as="h1" className="display-title text-balance mt-6" text="We build for clients—and test ourselves by building products." />
          </div>
          <p className="text-lg leading-8 text-[var(--muted)]">
            We are a Bengaluru engineering studio working across AI systems, custom software, websites,
            mobile products, and digital growth. The same product discipline guides both sides of the company.
          </p>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white">
        <div className="site-shell grid grid-cols-2 divide-x divide-y divide-[var(--line)] sm:grid-cols-4 sm:divide-y-0">
          {[['40+', 'clients served'], ['100+', 'websites shipped'], ['4', 'AI products'], ['Bengaluru', 'home base']].map(([value, label]) => (
            <div key={label} className="p-6">
              <p className="text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)]"><Counter value={value} /></p>
              <p className="mt-1 text-xs text-[var(--muted)]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="kicker">Operating belief</p>
            <h2 className="section-title mt-5">Technology is useful when the people operating it can trust it.</h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-[var(--muted)]">
            <p>
              We began with service delivery: understanding difficult workflows, translating them into systems,
              and staying close enough to production to see what actually breaks.
            </p>
            <p>
              That experience now informs HarvestAI, InterviewAI, ClinicAI, and NewsAI. Building our own products
              forces us to confront adoption, reliability, model quality, support, and cost—the same realities our clients face.
            </p>
            <p>
              Our public portfolio is intentionally conservative. Client names, screenshots, and outcome metrics are published only
              when permission and verification are available.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--graphite)] text-white">
        <div className="site-shell">
          <p className="kicker !text-[var(--ice)] before:!bg-[var(--ice)]">Principles</p>
          <RevealGroup className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
            {[
              ['Scope before speed', 'Clear outcomes, boundaries, owners, and acceptance criteria before expensive implementation.'],
              ['Evidence before confidence', 'Working demos, evaluations, logs, and measurable behavior—not presentation-layer certainty.'],
              ['Humans stay accountable', 'Sensitive AI workflows include appropriate review, permission, and escalation paths.'],
              ['Handover is part of delivery', 'Source code, documentation, credentials, and operating knowledge are not optional extras.'],
            ].map(([title, body], index) => (
              <RevealItem key={title} className="bg-[var(--graphite)] p-7">
                <span className="font-mono text-xs text-[var(--ice)]">0{index + 1}</span>
                <h3 className="mt-8 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 leading-7 text-[var(--graphite-muted)]">{body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-pad text-center">
        <div className="site-shell">
          <p className="kicker">Work with us</p>
          <h2 className="section-title text-balance mx-auto mt-5 max-w-3xl">Bring us the workflow that should work better.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[var(--muted)]">We will help define a practical first milestone and tell you directly where the real risk sits.</p>
          <Link href="/contact" className="btn-primary-brand mt-8"><ButtonContent icon="up-right">Start a conversation</ButtonContent></Link>
        </div>
      </section>
    </>
  );
}
