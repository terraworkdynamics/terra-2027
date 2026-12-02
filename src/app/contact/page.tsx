import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import MaskText from '@/components/motion/MaskText';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start an AI development, custom software, web, or mobile project with TerraDigitalize Dynamics in Bengaluru.',
  keywords: ['contact AI studio', 'hire software developers Bengaluru', 'TerraDigitalize Dynamics contact', 'product demo'],
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <div className="inner-page pb-24 pt-32 sm:pt-40">
      <div className="site-shell grid gap-12 lg:grid-cols-[.78fr_1.22fr]">
        <div>
          <p className="kicker">Start a project</p>
          <MaskText as="h1" className="section-title text-balance mt-6" text="Tell us what needs to work better." />
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            Share the current workflow, who uses it, and what a better outcome looks like.
            We will reply with a focused next step—not a generic sales sequence.
          </p>
          <div className="mt-10 space-y-6 border-t border-[var(--line)] pt-7 text-sm">
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">Email</p>
              <a href="mailto:contact@terradigitalizedynamics.com" className="mt-2 block break-all font-semibold text-[var(--ink)] hover:text-[var(--signal)]">
                contact@terradigitalizedynamics.com
              </a>
            </div>
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">Phone</p>
              <a href="tel:+919148766045" className="mt-2 block font-semibold text-[var(--ink)] hover:text-[var(--signal)]">+91 9148766045</a>
            </div>
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">Studio</p>
              <p className="mt-2 font-semibold text-[var(--ink)]">Bengaluru, Karnataka, India</p>
            </div>
          </div>
        </div>
        <div>
          <ContactForm mode="project" />
        </div>
      </div>
    </div>
  );
}
