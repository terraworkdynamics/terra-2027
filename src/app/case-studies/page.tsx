import type { Metadata } from 'next';
import CaseStudiesFull from '@/components/CaseStudiesFull';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Problem, solution, and results from TerraDigitalize Dynamics projects in healthcare, education, finance, operations, and small business.',
  keywords: [
    'AI case studies',
    'software case studies',
    'digital transformation results',
    'healthcare software case study',
  ],
  alternates: { canonical: '/case-studies/' },
};

export default function CaseStudiesPage() {
  return <CaseStudiesFull />;
}
