import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogPost from '@/components/BlogPost';
import JsonLd from '@/components/JsonLd';
import { blogPosts, blogPostsBySlug, getPostPlainText } from '@/lib/blog-posts';
import { siteName, siteUrl } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsBySlug[slug];
  if (!post) return { title: 'Insights' };

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      url: `${siteUrl}/blog/${post.slug}/`,
      siteName,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogSlugPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPostsBySlug[slug];
  if (!post) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: siteName },
    publisher: { '@type': 'Organization', name: siteName, logo: `${siteUrl}/logo.png` },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}/`,
    articleSection: post.category,
    keywords: post.keywords.join(', '),
    articleBody: getPostPlainText(post),
  };

  return (
    <div className="inner-page pb-16 pt-28 sm:pb-24 sm:pt-32">
      <JsonLd data={articleJsonLd} />
      <BlogPost post={post} />
    </div>
  );
}
