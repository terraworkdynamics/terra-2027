import type { Metadata } from 'next';
import MaskText from '@/components/motion/MaskText';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How TerraDigitalize Dynamics handles information submitted through this website.',
  alternates: { canonical: '/privacy/' },
};

export default function PrivacyPage() {
  return (
    <article className="inner-page pb-24 pt-32 sm:pt-40">
      <div className="site-shell max-w-3xl">
        <p className="kicker">Legal</p>
        <MaskText as="h1" className="section-title mt-6" text="Privacy policy" />
        <p className="mt-4 text-sm text-[var(--muted)]">Last updated: 4 November 2026</p>
        <div className="mt-10 space-y-8 text-[var(--ink-soft)]">
          <Section title="Information we collect">
            We collect information you choose to submit through project, product demo, and career forms, including your name,
            work email, company, requirements, and related context.
          </Section>
          <Section title="How we use it">
            We use submitted information to respond to requests, assess project or product fit, provide requested services,
            maintain necessary business records, and protect this website from abuse.
          </Section>
          <Section title="Storage and service providers">
            Form information may be processed by infrastructure and database providers used to operate this website.
            We do not sell personal information. Access is limited to people who need it for the purposes described here.
          </Section>
          <Section title="Retention and your choices">
            We retain inquiry records only as long as reasonably necessary for business, legal, and security purposes.
            You may ask us to correct or delete your submitted information by emailing contact@terradigitalizedynamics.com.
          </Section>
          <Section title="Contact">
            Questions about this policy can be sent to contact@terradigitalizedynamics.com. TerraDigitalize Dynamics is based in Bengaluru, Karnataka, India.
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
