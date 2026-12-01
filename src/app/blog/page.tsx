import type { Metadata } from 'next';
import BlogList from '@/components/BlogList';
import JsonLd from '@/components/JsonLd';
import { blogPosts } from '@/lib/blog-posts';
import { siteName, siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Blog & Insights',
  description:
    'Practical writing on agentic AI, chatbots, GEO, SaaS architecture, and digital growth from TerraDigitalize Dynamics.',
  keywords: [
    'AI blog',
    'agentic AI insights',
    'GEO vs SEO',
    'SaaS architecture',
    'digital growth',
    'AI chatbot strategy',
  ],
  alternates: { canonical: '/blog/' },
};

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: `${siteName} Insights`,
  url: `${siteUrl}/blog/`,
  blogPost: blogPosts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `${siteUrl}/blog/${post.slug}/`,
    datePublished: post.date,
    description: post.excerpt,
  })),
};

export default function BlogPage() {
  return (
    <div className="inner-page pt-28 pb-24 sm:pt-32">
      <JsonLd data={blogJsonLd} />
      <BlogList />
    </div>
  );
}
