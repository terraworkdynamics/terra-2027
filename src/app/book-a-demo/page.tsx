import type { Metadata } from 'next';
import DemoRequest from '@/components/DemoRequest';
import MaskText from '@/components/motion/MaskText';

export const metadata: Metadata = {
  title: 'Book an AI Product Demo',
  description:
    'Request a private walkthrough of HarvestAI, InterviewAI, ClinicAI, or NewsAI from TerraDigitalize Dynamics.',
  alternates: { canonical: '/book-a-demo/' },
};

export default function BookDemoPage() {
  return (
    <div className="inner-page pb-24 pt-32 sm:pt-40">
      <div className="site-shell grid gap-12 lg:grid-cols-[.78fr_1.22fr]">
        <div>
          <p className="kicker">Product access</p>
          <MaskText as="h1" className="section-title text-balance mt-6" text="Request a private product walkthrough." />
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            Our four AI products are in production and remain in limited-access stealth. Tell us which
            workflow you want to evaluate and we will confirm whether there is a fit.
          </p>
          <div className="mt-10 border-t border-[var(--line)] pt-7">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              What to expect
            </p>
            <ul className="mt-5 space-y-4">
              {[
                'A focused 30-minute walkthrough',
                'Workflow and integration discussion',
                'Clear fit, constraints, and next steps',
                'NDA available when required',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-semibold text-[var(--ink)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--signal)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <DemoRequest />
      </div>
    </div>
  );
}
