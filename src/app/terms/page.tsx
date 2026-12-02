import type { Metadata } from 'next';
import MaskText from '@/components/motion/MaskText';

export const metadata: Metadata = {
  title: 'Website Terms',
  description: 'Terms governing use of the TerraDigitalize Dynamics website.',
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  return (
    <article className="inner-page pb-24 pt-32 sm:pt-40">
      <div className="site-shell max-w-3xl">
        <p className="kicker">Legal</p>
        <MaskText as="h1" className="section-title mt-6" text="Website terms" />
        <p className="mt-4 text-sm text-[var(--muted)]">Last updated: 4 November 2026</p>
        <div className="mt-10 space-y-8 text-[var(--ink-soft)]">
          <Section title="Website information">
            This website provides general information about TerraDigitalize Dynamics, its services, and products.
            Product availability, functionality, timelines, and commercial terms are confirmed only in a written agreement.
          </Section>
          <Section title="No professional advice">
            Website content is not legal, financial, medical, employment, agricultural, or other regulated professional advice.
            AI products described here support workflows and do not replace accountable human judgment.
          </Section>
          <Section title="Intellectual property">
            Unless otherwise stated, website content, branding, interface designs, and product names belong to TerraDigitalize Dynamics.
            Third-party names and marks belong to their respective owners.
          </Section>
          <Section title="Links and availability">
            We may link to third-party services for convenience. We are not responsible for their content or availability.
            We may change or withdraw website content without notice.
          </Section>
          <Section title="Contact">
            Questions about these terms can be sent to contact@terradigitalizedynamics.com.
          </Section>
        </div>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[var(--line)] pt-6">
      <h2 className="text-xl font-semibold text-[var(--ink)]">{title}</h2>
      <p className="mt-3 leading-8">{children}</p>
    </section>
  );
}
