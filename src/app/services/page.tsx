import type { Metadata } from 'next';
import ServicesOverview from '@/components/ServicesOverview';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'AI development, custom software, SaaS, web, mobile, data, cloud, and SEO services from TerraDigitalize Dynamics in Bengaluru.',
  keywords: [
    'AI development services',
    'custom software development',
    'mobile app development',
    'website development Bengaluru',
    'SEO and GEO services',
    '40+ clients',
    '100+ websites shipped',
  ],
  alternates: { canonical: '/services/' },
};

export default function ServicesPage() {
  return <ServicesOverview />;
}
