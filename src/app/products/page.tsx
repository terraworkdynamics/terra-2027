import type { Metadata } from 'next';
import ProductsOverview from '@/components/ProductsOverview';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'HarvestAI, InterviewAI, ClinicAI, and NewsAI — four AI products from TerraDigitalize Dynamics, live in production and in stealth go-to-market.',
  keywords: [
    'HarvestAI',
    'InterviewAI',
    'ClinicAI',
    'NewsAI',
    'AI products India',
    'stealth AI products',
    'TerraDigitalize products',
  ],
  alternates: { canonical: '/products/' },
};

export default function ProductsPage() {
  return <ProductsOverview />;
}
