'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { blogPosts, formatPostDate, getReadTime } from '@/lib/blog-posts';
import ArrowChip from '@/components/ui/ArrowChip';

export default function BlogList() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="site-shell relative">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14 text-center">
        <p className="cinematic-eyebrow mx-auto justify-center">Editorial</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          Insights for teams building with AI
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--terra-text-soft)] sm:text-lg">
          Practical writing on agentic systems, software architecture, search, and digital growth—from the studio that
          ships the work.
        </p>
      </motion.div>

      {featured && (
        <Link href={`/blog/${featured.slug}/`} className="relative z-10 mb-10 block">
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="cinematic-card overflow-hidden rounded-[2rem] bg-white p-6 sm:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--terra-text-soft)]">Featured</p>
            <h2 className="mt-4 max-w-3xl text-2xl font-bold tracking-tight sm:text-4xl">{featured.title}</h2>
            <p className="mt-4 max-w-3xl text-[var(--terra-text-soft)]">{featured.excerpt}</p>
            <p className="mt-6 text-sm font-semibold text-[var(--terra-taupe)]">
              {featured.category} · {formatPostDate(featured.date)} · {getReadTime(featured)} min read
            </p>
          </motion.article>
        </Link>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post, i) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="relative z-10"
          >
            <Link href={`/blog/${post.slug}/`} className="group block h-full">
              <motion.article
                whileHover={{ y: -4 }}
                className="cinematic-card flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white"
              >
                <div className="h-1 bg-[var(--signal)]" />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--terra-taupe)]">
                    {post.category}
                  </span>
                  <h2 className="mt-3 text-lg font-semibold leading-snug">{post.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[var(--terra-text-soft)]">{post.excerpt}</p>
                  <p className="mt-5 text-xs font-medium text-[var(--terra-text-soft)]">
                    {formatPostDate(post.date)} · {getReadTime(post)} min read
                  </p>
                  <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-[var(--terra-taupe)]">Read article <ArrowChip direction="right" size={14} /></p>
                </div>
              </motion.article>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
