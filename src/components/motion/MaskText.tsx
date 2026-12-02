'use client';

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Fragment, type ReactNode } from 'react';
import { ease } from '@/lib/motion';

type Tag = 'h1' | 'h2' | 'h3' | 'p';

type MaskTextProps = {
  as?: Tag;
  className?: string;
  /** Explicit lines (hero). Each line slides up from behind a mask. */
  lines?: ReactNode[];
  /** Plain string: split into words that each slide up from behind a mask. */
  text?: string;
  delay?: number;
  /** Lines drift upward at different speeds as the page scrolls. */
  parallax?: boolean;
  /** Animate when scrolled into view instead of on mount. */
  inView?: boolean;
};

const MotionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
};

function ParallaxLine({
  children,
  index,
  scrollY,
  still,
}: {
  children: ReactNode;
  index: number;
  scrollY: MotionValue<number>;
  still: boolean;
}) {
  // First lines travel furthest, like the reference hero (-150px, -105px, ...).
  const distance = still ? 0 : -(150 - index * 45);
  const y = useTransform(scrollY, [0, 900], [0, distance]);
  return (
    <motion.span className="mask-line" style={{ y }}>
      {children}
    </motion.span>
  );
}

export default function MaskText({
  as = 'h2',
  className,
  lines,
  text,
  delay = 0,
  parallax = false,
  inView = false,
}: MaskTextProps) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const Tag = MotionTags[as];

  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.5 } }
    : { initial: 'hidden', animate: 'show' };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: lines ? 0.09 : 0.035, delayChildren: delay } },
  };

  const item = {
    hidden: reduced ? { y: '0%', rotate: 0 } : { y: '110%', rotate: lines ? 5 : 3 },
    show: { y: '0%', rotate: 0, transition: { duration: lines ? 1.1 : 0.9, ease: ease.expo } },
  };

  if (lines) {
    return (
      <Tag className={className} variants={container} {...trigger}>
        {lines.map((line, index) => {
          const inner = (
            <motion.span className="mask-line-inner" variants={item}>
              {line}{' '}
            </motion.span>
          );
          return parallax ? (
            <ParallaxLine key={index} index={index} scrollY={scrollY} still={Boolean(reduced)}>
              {inner}
            </ParallaxLine>
          ) : (
            <span key={index} className="mask-line">
              {inner}
            </span>
          );
        })}
      </Tag>
    );
  }

  const words = (text ?? '').split(' ');
  return (
    <Tag className={className} variants={container} {...trigger} aria-label={text}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="mask-word" aria-hidden>
            <motion.span className="mask-word-inner" variants={item}>
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
