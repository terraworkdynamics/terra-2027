import type { Metadata } from 'next';
import JobApplicationForm from '@/components/JobApplicationForm';
import MaskText from '@/components/motion/MaskText';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join TerraDigitalize Dynamics. Apply to help build AI systems, software platforms, and digital products from Bengaluru.',
  keywords: ['AI jobs Bengaluru', 'software engineering careers', 'TerraDigitalize Dynamics careers'],
  alternates: { canonical: '/careers/' },
};

export default function CareersPage() {
  return (
    <div className="inner-page pb-24 pt-32 sm:pt-40">
      <div className="site-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="kicker">Careers</p>
          <MaskText as="h1" className="section-title text-balance mt-6" text="Build systems people can depend on." />
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            We look for people who care about craft, clarity, evidence, and the operational life of software after launch.
            Share your background and a resume link—we read every application.
          </p>
          <p className="mt-8 rounded-xl border border-[var(--line)] bg-white p-5 text-sm leading-6 text-[var(--muted)]">
            Open applications do not guarantee an active vacancy. We contact applicants when experience aligns with current work.
          </p>
        </div>
        <JobApplicationForm />
      </div>
    </div>
  );
}
