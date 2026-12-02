'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

type CounterProps = {
  /** e.g. "40+", "12.4k", "98.7%". Non-numeric values ("Bengaluru") render as-is. */
  value: string;
  className?: string;
  duration?: number;
};

const NUMBER = /^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/;

export default function Counter({ value, className, duration = 1.6 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const match = value.match(NUMBER);
  // Server HTML keeps the real figure for SEO and no-JS visitors.
  const [display, setDisplay] = useState(value);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!match || reduced) return;
    const [, prefix, , suffix] = match;
    setDisplay(`${prefix}0${suffix}`);
    setArmed(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduced]);

  useEffect(() => {
    if (!match || reduced || !armed || !inView) return;
    const [, prefix, raw, suffix] = match;
    const target = Number(raw.replace(/,/g, ''));
    const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
    const useGrouping = raw.includes(',');
    const controls = animate(0, target, {
      duration,
      ease: [0.25, 0.1, 0.35, 1],
      onUpdate: (latest) =>
        setDisplay(
          `${prefix}${latest.toLocaleString('en-IN', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
            useGrouping,
          })}${suffix}`,
        ),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [armed, inView, reduced, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`} aria-label={value}>
      <span aria-hidden>{display}</span>
    </span>
  );
}
