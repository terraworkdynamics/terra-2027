import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog-posts';
import { industryPages, servicePages } from '@/lib/catalog';
import { products } from '@/lib/products';
import { siteUrl, staticRoutes } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: path === '' ? `${siteUrl}/` : `${siteUrl}${path}/`,
    changeFrequency: path === '' || path === '/blog' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/services' || path === '/contact' ? 0.9 : 0.8,
  }));

  const posts: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = servicePages.map((page) => ({
    url: `${siteUrl}/services/${page.slug}/`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/products/${product.slug}/`,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const industryRoutes: MetadataRoute.Sitemap = industryPages.map((page) => ({
    url: `${siteUrl}/industries/${page.slug}/`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...pages, ...serviceRoutes, ...productRoutes, ...industryRoutes, ...posts];
}
