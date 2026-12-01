'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { formatPostDate, getReadTime, getRelatedPosts, type BlogPostData } from '@/lib/blog-posts';

type Props = { post: BlogPostData };

export default function BlogPost({ post }: Props) {
  const readTime = getReadTime(post);
  const related = getRelatedPosts(post.slug);

  return (
    <article className="relative mx-auto max-w-5xl overflow-hidden px-3 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-[rgba(138,214,232,0.18)] blur-3xl sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -right-16 top-44 hidden h-56 w-56 rounded-full bg-[rgba(220,61,50,0.08)] blur-3xl sm:block" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="cinematic-card relative mb-5 overflow-hidden rounded-[1.35rem] p-5 sm:mb-8 sm:rounded-[2rem] sm:p-10 lg:p-12"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-[var(--signal)]" />
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[rgba(220,61,50,0.2)] bg-[var(--signal-soft)] px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[var(--signal-dark)] sm:px-4 sm:text-xs sm:tracking-[0.22em]">
            {post.category}
          </span>
          <span className="rounded-full bg-[rgba(16,39,43,0.06)] px-4 py-1.5 text-sm font-semibold text-[var(--terra-text-soft)]">
            {formatPostDate(post.date)}
          </span>
          <span className="rounded-full bg-[rgba(16,39,43,0.06)] px-4 py-1.5 text-sm font-semibold text-[var(--terra-text-soft)]">
            {readTime} min read
          </span>
        </div>
        <h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight tracking-[-0.04em] text-[var(--terra-text)] sm:mt-6 sm:text-5xl sm:leading-[1.05] lg:text-6xl">
          {post.title}
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--terra-text-soft)] sm:mt-5 sm:text-lg sm:leading-8">
          {post.excerpt}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="cinematic-card relative rounded-[1.35rem] p-5 sm:rounded-[1.75rem] sm:p-10"
      >
        <div className="mx-auto max-w-3xl space-y-6 sm:space-y-7">
          {post.blocks.map((block, index) => {
            if (block.type === 'h2') {
              return (
                <h2
                  key={`${block.text}-${index}`}
                  className="pt-2 text-2xl font-bold tracking-tight text-[var(--terra-text)] sm:text-3xl"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === 'ul') {
              return (
                <ul key={`${block.items[0]}-${index}`} className="space-y-3 pl-1">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-8 text-[var(--terra-text-soft)] sm:text-lg sm:leading-9">
                      <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[var(--terra-rust)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }

            return (
              <p
                key={`${block.text.slice(0, 24)}-${index}`}
                className={`text-base leading-8 text-[var(--terra-text-soft)] sm:text-lg sm:leading-9 ${
                  index === 0
                    ? 'sm:first-letter:float-left sm:first-letter:mr-3 sm:first-letter:text-6xl sm:first-letter:font-black sm:first-letter:leading-[0.9] sm:first-letter:text-[var(--terra-taupe)]'
                    : ''
                }`}
              >
                {block.text}
              </p>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[rgba(133,209,219,0.32)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[var(--terra-text-soft)]">
            Want to turn this into a working digital system?
          </p>
          <Link
            href="/contact"
            className="btn-primary-brand inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3 text-sm font-bold"
          >
            Talk to us
          </Link>
        </div>
      </motion.div>

      <div className="mt-10">
        <h2 className="text-xl font-bold tracking-tight">Keep reading</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} href={`/blog/${item.slug}/`} className="cinematic-card block rounded-2xl p-5 transition hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--terra-text-soft)]">
                {item.category}
              </p>
              <p className="mt-3 font-semibold leading-snug">{item.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
