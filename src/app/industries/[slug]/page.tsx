import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SeoDetailPage from '@/components/SeoDetailPage';
import { getIndustryPage, industryPages } from '@/lib/catalog';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industryPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) return {};

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/industries/${page.slug}/` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `/industries/${page.slug}/`,
    },
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) notFound();

  return <SeoDetailPage page={page} collection="industries" />;
}
