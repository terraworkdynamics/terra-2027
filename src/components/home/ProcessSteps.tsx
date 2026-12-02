'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import { Hammer, Lightbulb, PenTool, Rocket, TrendingUp, type LucideIcon } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import { ease, gsap, PIN_QUERY, ScrollTrigger } from '@/lib/motion';

const icons: LucideIcon[] = [Lightbulb, PenTool, Hammer, Rocket, TrendingUp];

/**
 * Reference "production line" stepper: on large screens the section pins while
 * a 01/05 counter, the active step and a dotted progress track follow scroll.
 * Small screens and reduced motion keep the original five-column grid.
 */
export default function ProcessSteps({ steps }: { steps: string[][] }) {
  const root = useRef<HTMLElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const total = String(steps.length).padStart(2, '0');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(PIN_QUERY, () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            const next = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
            setActive((current) => (current === next ? current : next));
            if (fill.current) gsap.set(fill.current, { scaleX: self.progress });
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="process-pin relative border-y border-[var(--line)] bg-white">
      {/* Pinned stepper (large screens, motion allowed) */}
      <div className="process-stage hidden">
        <div className="site-shell flex h-full flex-col justify-center gap-12 py-24">
          <div className="flex items-end justify-between gap-10">
            <div className="max-w-2xl">
              <p className="kicker">Delivery system</p>
              <h2 className="section-title mt-5">Visible progress. Fewer surprises.</h2>
            </div>
            <div className="text-right font-mono text-[var(--muted)]">
              <p className="text-[0.62rem] uppercase tracking-[0.18em]">Delivery step</p>
              <p className="mt-2 text-6xl font-semibold tracking-[-0.06em] text-[var(--ink)]">
                <span className="relative inline-block h-[1em] w-[1.25em] overflow-hidden align-top leading-none">
                  {steps.map(([number], index) => (
                    <motion.span
                      key={number}
                      className="absolute inset-0"
                      initial={false}
                      animate={{ y: index === active ? '0%' : index < active ? '-100%' : '100%' }}
                      transition={{ duration: 0.6, ease: ease.expo }}
                    >
                      {number}
                    </motion.span>
                  ))}
                </span>
                <span className="text-2xl text-[var(--muted)]"> / {total}</span>
              </p>
            </div>
          </div>

          <div className="grid min-h-[13rem] grid-cols-[auto_1fr] items-start gap-8 rounded-2xl border border-[var(--line)] bg-[var(--background)] p-8">
            <div className="grid">
              {steps.map(([number], index) => {
                const Icon = icons[index % icons.length];
                return (
                  <motion.span
                    key={number}
                    className="icon-chip [grid-area:1/1] !h-16 !w-16"
                    initial={false}
                    animate={{ opacity: index === active ? 1 : 0, scale: index === active ? 1 : 0.7 }}
                    transition={{ duration: 0.5, ease: ease.expo }}
                  >
                    <Icon size={24} strokeWidth={1.5} />
                  </motion.span>
                );
              })}
            </div>
            <div className="grid">
              {steps.map(([number, title, copy], index) => (
                <motion.div
                  key={number}
                  className="[grid-area:1/1]"
                  initial={false}
                  animate={{ opacity: index === active ? 1 : 0, y: index === active ? 0 : index < active ? -18 : 18 }}
                  transition={{ duration: 0.6, ease: ease.out }}
                  aria-hidden={index !== active}
                >
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--signal-dark)]">
                    Step {number}
                  </p>
                  <h3 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-[var(--ink)]">{title}</h3>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">{copy}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dotted progress track */}
          <div className="relative">
            <span className="absolute left-0 right-0 top-[7px] h-px bg-[var(--line-strong)] [mask-image:repeating-linear-gradient(90deg,#000_0_4px,transparent_4px_8px)]" />
            <span ref={fill} className="absolute left-0 right-0 top-[7px] h-px origin-left scale-x-0 bg-[var(--signal)]" />
            <ol className="relative flex justify-between">
              {steps.map(([number, title], index) => (
                <li key={number} className="flex flex-col items-center gap-3 first:items-start last:items-end">
                  <span
                    className={`h-[15px] w-[15px] rounded-full border-2 transition-all duration-500 ${
                      index <= active ? 'border-[var(--signal)] bg-[var(--signal)]' : 'border-[var(--line-strong)] bg-white'
                    } ${index === active ? 'ring-4 ring-[var(--signal-soft)]' : ''}`}
                  />
                  <span
                    className={`font-mono text-[0.62rem] uppercase tracking-[0.14em] transition-colors duration-500 ${
                      index === active ? 'text-[var(--ink)]' : 'text-[var(--muted)]'
                    }`}
                  >
                    {number} {title}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Original grid: mobile, short screens, reduced motion */}
      <div className="process-static section-pad">
        <div className="site-shell">
          <Reveal className="max-w-2xl">
            <p className="kicker">Delivery system</p>
            <h2 className="section-title mt-5">Visible progress. Fewer surprises.</h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-5">
            {steps.map(([number, title, copy], index) => {
              const Icon = icons[index % icons.length];
              return (
                <div key={number} className="group bg-[var(--background)] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--signal-dark)]">{number}</span>
                    <span className="icon-chip !h-9 !w-9">
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold text-[var(--ink)]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
