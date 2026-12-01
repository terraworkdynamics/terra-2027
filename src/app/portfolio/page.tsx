import type { Metadata } from 'next';
import CaseStudiesFull from '@/components/CaseStudiesFull';

export const metadata: Metadata = {
  title: 'Portfolio & Selected Work',
  description:
    'Anonymized selected work from TerraDigitalize Dynamics across education, AI operations, healthcare, and small business.',
  keywords: [
    'AI software portfolio',
    'healthcare software projects',
    'education technology projects',
    'fintech dashboards',
    'small business websites',
  ],
  alternates: { canonical: '/portfolio/' },
};

export default function PortfolioPage() {
  return <CaseStudiesFull />;
}
