import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

type Bezier = [number, number, number, number];

/** Easing curves matched to the reference motion language. */
export const ease = {
  /** Section reveals, fades. */
  out: [0.25, 0.1, 0.35, 1] as Bezier,
  /** Curtains, wipes, larger moves. */
  inOut: [0.4, 0, 0.1, 1] as Bezier,
  /** Snappy UI: buttons, line reveals. */
  expo: [0.23, 1, 0.32, 1] as Bezier,
};

/**
 * Pinned / scroll-scrubbed set pieces only run on large, tall-enough screens
 * for visitors who have not asked for reduced motion.
 */
export const PIN_QUERY =
  '(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export const getLenis = () => (typeof window === 'undefined' ? undefined : window.__lenis);

export function scrollToTarget(target: string | HTMLElement | number) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
