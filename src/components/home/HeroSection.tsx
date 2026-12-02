'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import MaskText from '@/components/motion/MaskText';
import Counter from '@/components/motion/Counter';
import SystemCanvas from '@/components/visuals/SystemCanvas';
import ButtonContent from '@/components/ui/ButtonContent';
import ArrowChip from '@/components/ui/ArrowChip';
import { ease, gsap, PIN_QUERY, ScrollTrigger } from '@/lib/motion';

const stats = [
  ['40+', 'clients served'],
  ['100+', 'websites shipped'],
  ['4', 'AI products in production'],
  ['Bengaluru', 'engineering studio'],
];

/**
 * Hero with the reference's "dive in" effect: the section pins for one extra
 * screen while the copy lifts away, the system diagram scales toward its
 * ACTION node and a graphite disc grows out of that node until it fills the
 * viewport, handing off seamlessly to the dark section below.
 */
export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const portal = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(PIN_QUERY, () => {
        const stageEl = stage.current;
        const visualEl = visual.current;
        const portalEl = portal.current;
        const copyEl = copy.current;
        const target = visualEl?.querySelector<SVGGraphicsElement>('[data-zoom-target]');
        if (!stageEl || !visualEl || !portalEl || !copyEl || !target) return;

        let coverScale = 60;

        // Measure the node without the current zoom applied, relative to the pinned stage.
        const measure = () => {
          const previous = visualEl.style.transform;
          visualEl.style.transform = 'none';
          const s = stageEl.getBoundingClientRect();
          const v = visualEl.getBoundingClientRect();
          const t = target.getBoundingClientRect();
          visualEl.style.transform = previous;

          const x = t.left + t.width / 2 - s.left;
          const y = t.top + t.height / 2 - s.top;
          const far = Math.max(
            Math.hypot(x, y),
            Math.hypot(s.width - x, y),
            Math.hypot(x, s.height - y),
            Math.hypot(s.width - x, s.height - y),
          );
          coverScale = (far * 2) / portalEl.offsetWidth + 2;
          gsap.set(portalEl, { left: x, top: y });
          gsap.set(visualEl, { transformOrigin: `${x - (v.left - s.left)}px ${y - (v.top - s.top)}px` });
        };

        gsap.set(portalEl, { x: 0, y: 0, xPercent: -50, yPercent: -50, scale: 0 });
        measure();
        ScrollTrigger.addEventListener('refreshInit', measure);

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(copyEl, { y: -110, autoAlpha: 0, duration: 0.35 }, 0)
          .fromTo(visualEl, { scale: 1 }, { scale: 1.3, ease: 'power1.in', duration: 1 }, 0)
          .fromTo(portalEl, { scale: 0 }, { scale: () => coverScale, ease: 'power2.in', duration: 0.8 }, 0.2);

        return () => ScrollTrigger.removeEventListener('refreshInit', measure);
      });
    },
    { scope: root },
  );

  const fadeUp = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: ease.out },
        };

  return (
    <section id="top" ref={root} className="hero-pin relative">
      <div ref={stage} className="hero-stage relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-36 top-12 h-[30rem] w-[30rem] rounded-full bg-[rgba(138,214,232,.16)] blur-3xl" />
          <div className="absolute -left-36 top-72 h-96 w-96 rounded-full bg-[rgba(220,61,50,.09)] blur-3xl" />
        </div>

        <div className="site-shell grid items-center gap-14 pb-16 pt-32 sm:pb-24 sm:pt-40 lg:h-full lg:grid-cols-[1.12fr_.88fr] lg:pb-10 lg:pt-24">
          <div ref={copy}>
            <motion.p className="kicker" {...fadeUp(0.1)}>
              AI development &amp; custom software · Bengaluru
            </motion.p>
            <MaskText
              as="h1"
              className="display-title hero-title mt-6"
              delay={0.15}
              parallax
              lines={['We build intelligent', 'software that moves', <strong key="accent">your business forward.</strong>]}
            />
            <motion.p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]" {...fadeUp(0.5)}>
              TerraDigitalize Dynamics designs production AI systems, custom platforms, websites,
              and mobile products for teams ready to replace manual work with dependable technology.
            </motion.p>
            <motion.div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" {...fadeUp(0.6)}>
              <Link href="/contact" className="btn-primary-brand">
                <ButtonContent icon="up-right">Start a project</ButtonContent>
              </Link>
              <Link href="/case-studies" className="text-link">
                See how we work
                <ArrowChip direction="up-right" size={14} />
              </Link>
            </motion.div>
            <motion.p
              className="mt-5 font-mono text-[0.66rem] uppercase tracking-[0.13em] text-[var(--muted)]"
              {...fadeUp(0.7)}
            >
              Discovery call · Written scope · Weekly demos · Full handover
            </motion.p>

            <motion.div
              className="mt-9 grid max-w-2xl grid-cols-2 gap-y-5 border-t border-[var(--line-strong)] pt-6 sm:grid-cols-4"
              {...fadeUp(0.8)}
            >
              {stats.map(([value, label]) => (
                <div key={label} className="pr-4">
                  <p className="text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-[1.7rem]">
                    <Counter value={value} />
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted)]">{label}</p>
                </div>
              ))}
              <p className="col-span-full font-mono text-[0.56rem] uppercase tracking-wider text-[var(--muted)]">
                Company-reported delivery figures
              </p>
            </motion.div>
          </div>

          {/* Outer div is scrubbed by GSAP, inner div runs the load-in, so they never fight. */}
          <div ref={visual} className="relative will-change-transform">
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: ease.expo }}
            >
              <SystemCanvas />
            </motion.div>
          </div>
        </div>

        {/* Graphite disc that grows out of the ACTION node (desktop pin only). */}
        <div
          ref={portal}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-20 hidden h-8 w-8 rounded-full bg-[var(--graphite)] will-change-transform lg:block"
          style={{ transform: 'translate(-50%, -50%) scale(0)' }}
        />

        {/* Scroll cue */}
        <div className="pointer-events-none absolute bottom-8 right-8 hidden flex-col items-center gap-3 motion-safe:lg:flex" aria-hidden>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[var(--muted)] [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="relative h-12 w-px overflow-hidden bg-[var(--line)]">
            <span className="scroll-cue-line absolute inset-0 bg-[var(--signal)]" />
          </span>
        </div>
      </div>
    </section>
  );
}
