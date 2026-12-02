'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import { BrainCircuit, ChartLine, Layers, MonitorSmartphone, type LucideIcon } from 'lucide-react';
import ArrowChip from '@/components/ui/ArrowChip';
import { ease, gsap, ScrollTrigger } from '@/lib/motion';

export type Capability = {
  n: string;
  title: string;
  description: string;
  href: string;
  tags: string[];
};

const icons: LucideIcon[] = [BrainCircuit, Layers, MonitorSmartphone, ChartLine];

/** "Custom software" -> "custom software", but keep acronyms like "AI systems". */
const inSentence = (title: string) => (/^[A-Z]{2}/.test(title) ? title : title.charAt(0).toLowerCase() + title.slice(1));

/**
 * Reference "Optical businesses deserve better ___" section: the screen pins
 * while the final word, its description and its line illustration change with
 * scroll. A progress row along the bottom tracks the active item.
 * Reduced-motion visitors get a plain list instead (see the fallback below).
 */
export default function WordSwap({ items }: { items: Capability[] }) {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        // The last screen is reserved for the next section sliding over this one.
        end: () => `+=${Math.max(1, section.offsetHeight - window.innerHeight * 2)}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const next = Math.min(items.length - 1, Math.floor(self.progress * items.length));
          setActive((current) => (current === next ? current : next));
          if (bar.current) gsap.set(bar.current, { scaleX: self.progress });
        },
      });
    },
    { scope: root },
  );

  return (
    <>
      <section
        id="capabilities"
        ref={root}
        aria-label="What we build"
        className="relative h-[460svh] bg-[var(--graphite)] text-white motion-reduce:hidden"
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:44px_44px]"
          />
          <div className="site-shell relative grid h-full items-end gap-10 pb-10 pt-28 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:pb-0">
            <div>
              <p className="kicker !text-[var(--ice)] before:!bg-[var(--ice)]">What we build</p>
              <h2 className="section-title mt-6 !text-white">
                We build better
                <span className="relative mt-1 block h-[1.12em] overflow-hidden">
                  {items.map((item, index) => (
                    <motion.span
                      key={item.n}
                      className="absolute inset-x-0 top-0 block whitespace-nowrap text-[var(--ice)]"
                      initial={false}
                      animate={{ y: index === active ? '0%' : index < active ? '-110%' : '110%' }}
                      transition={{ duration: 0.7, ease: ease.expo }}
                      aria-hidden={index !== active}
                    >
                      {inSentence(item.title)}.
                    </motion.span>
                  ))}
                </span>
              </h2>

              <div className="mt-8 grid max-w-xl">
                {items.map((item, index) => (
                  <motion.div
                    key={item.n}
                    className="[grid-area:1/1]"
                    initial={false}
                    animate={{ opacity: index === active ? 1 : 0, y: index === active ? 0 : 16 }}
                    transition={{ duration: 0.6, ease: ease.out, delay: index === active ? 0.1 : 0 }}
                    style={{ pointerEvents: index === active ? 'auto' : 'none' }}
                    aria-hidden={index !== active}
                  >
                    <p className="text-lg leading-8 text-[var(--graphite-muted)]">{item.description}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wider text-white/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link href={item.href} className="text-link mt-6 !text-white" tabIndex={index === active ? 0 : -1}>
                      Explore {inSentence(item.title)}
                      <ArrowChip direction="up-right" size={14} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Line illustration: orbit rings + Lucide icon, swapped per item. */}
            <div className="relative hidden aspect-square w-full max-w-[26rem] justify-self-center lg:block" aria-hidden>
              <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
                <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(255,255,255,.08)" />
                <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(138,214,232,.25)" strokeDasharray="2 8" className="ill-spin" />
                <circle cx="200" cy="200" r="110" fill="none" stroke="rgba(220,61,50,.35)" strokeDasharray="1 6" className="ill-spin-rev" />
                {items.map((item, index) => {
                  const angle = (index / items.length) * Math.PI * 2 - Math.PI / 2;
                  const on = index === active;
                  return (
                    <circle
                      key={item.n}
                      cx={200 + Math.cos(angle) * 150}
                      cy={200 + Math.sin(angle) * 150}
                      r={on ? 7 : 4}
                      fill={on ? '#dc3d32' : '#8ad6e8'}
                      opacity={on ? 1 : 0.5}
                      style={{ transition: 'r .5s var(--ease-expo), opacity .5s' }}
                    />
                  );
                })}
              </svg>
              <div className="ill-bob absolute inset-[30%] grid place-items-center rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm">
                {items.map((item, index) => {
                  const Icon = icons[index % icons.length];
                  return (
                    <motion.span
                      key={item.n}
                      className="[grid-area:1/1] text-[var(--ice)]"
                      initial={false}
                      animate={{ opacity: index === active ? 1 : 0, scale: index === active ? 1 : 0.6, rotate: index === active ? 0 : -20 }}
                      transition={{ duration: 0.7, ease: ease.expo }}
                    >
                      <Icon size={64} strokeWidth={1.1} />
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Progress row */}
          <div className="site-shell absolute inset-x-0 bottom-6 hidden lg:block">
            <div className="flex flex-wrap items-center gap-x-2 font-mono text-[0.68rem] uppercase tracking-[0.14em]">
              <span className="text-white/50">Better</span>
              {items.map((item, index) => (
                <span key={item.n} className={`transition-colors duration-500 ${index === active ? 'text-[var(--ice)]' : 'text-white/35'}`}>
                  {item.title}
                  {index < items.length - 1 ? <span className="ml-2 text-white/20">·</span> : null}
                </span>
              ))}
            </div>
            <span className="mt-4 block h-px bg-white/10">
              <span ref={bar} className="block h-full origin-left scale-x-0 bg-[var(--signal)]" />
            </span>
          </div>
        </div>
      </section>

      {/* Reduced-motion fallback: same content, no pinning. */}
      <section id="capabilities-static" className="section-pad hidden bg-[var(--graphite)] text-white motion-reduce:block">
        <div className="site-shell">
          <p className="kicker !text-[var(--ice)] before:!bg-[var(--ice)]">What we build</p>
          <h2 className="section-title mt-6 !text-white">We build better software.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {items.map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <Link key={item.n} href={item.href} className="group rounded-2xl border border-white/10 p-6">
                  <span className="icon-chip icon-chip-dark">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[var(--graphite-muted)]">{item.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
