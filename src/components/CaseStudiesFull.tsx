import Link from 'next/link';
import ButtonContent from '@/components/ui/ButtonContent';
import MaskText from '@/components/motion/MaskText';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';

const caseStudies = [
  {
    label: 'Anonymized · Education',
    title: 'A connected operating platform for an education organization',
    context: 'Attendance, fees, academic records, reporting, and family communication were spread across paper and disconnected files.',
    build: 'A role-based web platform with structured workflows, administration, and reporting designed around day-to-day staff operations.',
    outcome: 'One operating surface replaced repeated handoffs and improved visibility across the institution.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    label: 'Anonymized · Business operations',
    title: 'An AI-assisted workflow for internal operations',
    context: 'A team needed more than a chatbot: repetitive requests had to be understood, enriched with internal knowledge, and routed safely.',
    build: 'A retrieval and tool-use pipeline with approval gates, traces, and clear escalation for ambiguous or sensitive actions.',
    outcome: 'A repeatable operating flow that reduced coordination while keeping people accountable for important decisions.',
    stack: ['Python', 'LLMs', 'RAG', 'APIs'],
  },
  {
    label: 'Anonymized · Healthcare operations',
    title: 'A calmer digital front door for a care workflow',
    context: 'Scheduling, intake, and patient communication created avoidable administrative load for staff.',
    build: 'Structured intake and operational workflows with role-aware access, clear review boundaries, and reliable hosting.',
    outcome: 'A more coherent patient and staff journey without positioning software as a replacement for clinical judgment.',
    stack: ['React', 'TypeScript', 'Cloud'],
  },
  {
    label: 'Anonymized · Small business',
    title: 'A conversion-focused web system for a growing service company',
    context: 'The company had a weak digital presence and inconsistent lead intake across phone, messaging, and unstructured forms.',
    build: 'A fast, search-ready website with clearer positioning, service architecture, qualification, and routing.',
    outcome: 'A stronger operating foundation for discovery and inquiries, with content the team could maintain.',
    stack: ['Next.js', 'SEO', 'Analytics'],
  },
];

export default function CaseStudiesFull() {
  return (
    <>
      <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="site-shell max-w-4xl">
          <p className="kicker">Selected work</p>
          <MaskText as="h1" className="display-title text-balance mt-6" text="The problem, the system, and what changed." />
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            These anonymized summaries describe the shape of delivered work. We do not publish client names,
            screenshots, testimonials, or numeric outcomes without permission and verification.
          </p>
        </div>
      </section>

      <section className="section-pad border-t border-[var(--line)] bg-white">
        <RevealGroup className="site-shell space-y-5" stagger={0.1}>
          {caseStudies.map((study, index) => (
            <RevealItem key={study.title}><article className="card-lift overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--background)]">
              <div className="grid lg:grid-cols-[.58fr_1.42fr]">
                <div className="bg-[var(--graphite)] p-7 text-white sm:p-9">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-[var(--ice)]">{study.label}</p>
                  <span className="mt-14 block font-mono text-xs text-[var(--graphite-muted)]">0{index + 1}</span>
                  <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em]">{study.title}</h2>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {study.stack.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.58rem] uppercase tracking-wider text-white/70">{item}</span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-px bg-[var(--line)] sm:grid-cols-3">
                  {[
                    ['Context', study.context],
                    ['What we built', study.build],
                    ['Outcome', study.outcome],
                  ].map(([label, copy]) => (
                    <div key={label} className="bg-white p-6 sm:p-7">
                      <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--signal-dark)]">{label}</p>
                      <p className="mt-6 text-sm leading-7 text-[var(--ink-soft)]">{copy}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article></RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="section-pad text-center">
        <div className="site-shell">
          <p className="kicker">Your workflow</p>
          <h2 className="section-title text-balance mx-auto mt-5 max-w-3xl">What should the next case study be about?</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[var(--muted)]">Tell us where manual work, fragmented tools, or weak visibility is limiting the business.</p>
          <Link href="/contact" className="btn-primary-brand mt-8"><ButtonContent icon="up-right">Discuss a project</ButtonContent></Link>
        </div>
      </section>
    </>
  );
}
