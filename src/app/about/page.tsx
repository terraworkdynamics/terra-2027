import type { Metadata } from 'next';
import AboutContent from '@/components/AboutContent';

export const metadata: Metadata = {
  title: 'About',
  description:
    'TerraDigitalize Dynamics is a Bengaluru AI and software studio. We build agentic systems, custom platforms, and digital products with integrity and long-term support.',
  keywords: [
    'about TerraDigitalize Dynamics',
    'AI company Bengaluru',
    'software studio India',
    'digital innovation company',
  ],
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return <AboutContent />;
}
