import type { Metadata } from 'next';
import HomePage from '@/components/home/HomePage';
import JsonLd from '@/components/JsonLd';
import { defaultDescription, defaultTitle, siteName, siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: defaultTitle },
  description: defaultDescription,
  alternates: { canonical: '/' },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName,
    type: 'website',
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does TerraDigitalize Dynamics build?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'TerraDigitalize Dynamics is an AI development and custom software company in Bengaluru. We build production AI systems, SaaS platforms, websites, mobile apps, and four in-house AI products: HarvestAI, InterviewAI, ClinicAI, and NewsAI.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is TerraDigitalize Dynamics based?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We are based in Bengaluru, Karnataka, India, and work with teams across India and internationally.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do we start a services project?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Share your goals through the contact form. We begin with discovery, propose a focused first milestone, and then design, build, test, and support the system.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I request a product demo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use the Book a Demo page to request a private walkthrough of HarvestAI, InterviewAI, ClinicAI, or NewsAI. Products remain in limited-access stealth while running in production.',
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <HomePage />
    </>
  );
}
