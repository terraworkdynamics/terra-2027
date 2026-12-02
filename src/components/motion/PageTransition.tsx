'use client';

import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ease } from '@/lib/motion';

/**
 * Graphite curtain that wipes up off the screen after each route change
 * (scaleY from the top edge, like the reference). Skipped on first load and
 * for reduced motion, so content is never hidden without JavaScript.
 */
export default function PageTransition() {
  const pathname = usePathname();
  const controls = useAnimationControls();
  const reduced = useReducedMotion();
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (reduced) return;
    controls.set({ scaleY: 1 });
    controls.start({ scaleY: 0, transition: { duration: 0.8, delay: 0.05, ease: ease.inOut } });
  }, [pathname, reduced, controls]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] bg-[var(--graphite)]"
      style={{ transformOrigin: '50% 0%' }}
      initial={{ scaleY: 0 }}
      animate={controls}
    />
  );
}
