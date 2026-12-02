'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Counter from '@/components/motion/Counter';
import { ease } from '@/lib/motion';

const nodes = [
  { x: 38, y: 49, label: 'INPUT' },
  { x: 168, y: 102, label: 'REASON' },
  { x: 292, y: 42, label: 'TOOLS' },
  { x: 406, y: 132, label: 'REVIEW' },
  { x: 520, y: 66, label: 'ACTION' },
];

const PATH = 'M38 49 C95 49 110 102 168 102 S235 42 292 42 S350 132 406 132 S470 66 520 66';

export default function SystemCanvas() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="tech-surface relative overflow-hidden rounded-[1.5rem] p-5 shadow-[0_36px_90px_rgba(17,19,22,0.24)] sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-[0.65rem] tracking-[0.16em] text-[var(--ice)]">SYSTEM / ONLINE</p>
          <p className="mt-1 text-sm font-semibold text-white">Intelligent workflow runtime</p>
        </div>
        <span className="flex items-center gap-2 font-mono text-[0.65rem] text-emerald-300">
          <span className="signal-pulse h-2 w-2 rounded-full bg-emerald-400" />
          LIVE
        </span>
      </div>

      <div className="relative mt-5 aspect-[4/3]">
        <svg viewBox="0 0 560 190" className="absolute inset-x-0 top-2 w-full overflow-visible" aria-hidden>
          {/* Slowly turning orbit rings around the ACTION node (the hero zooms into it). */}
          <circle cx={520} cy={66} r={30} fill="none" stroke="rgba(220,61,50,.4)" strokeDasharray="2 5" className="ill-spin" />
          <circle cx={520} cy={66} r={44} fill="none" stroke="rgba(138,214,232,.2)" strokeDasharray="1 7" className="ill-spin-rev" />
          <path d={PATH} fill="none" stroke="rgba(138,214,232,.35)" strokeWidth="1.5" className={reducedMotion ? '' : 'trace-line'} />
          {/* Data pulse travelling along the path. */}
          {reducedMotion ? null : (
            <path d={PATH} fill="none" stroke="rgba(138,214,232,.9)" strokeWidth="1.5" strokeDasharray="6 34" className="ill-dash" />
          )}
          {nodes.map((node, index) => (
            <motion.g
              key={node.label}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.8, ease: ease.expo }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r="14"
                fill="#191c20"
                stroke={index === 4 ? '#dc3d32' : '#8ad6e8'}
                {...(index === 4 ? { 'data-zoom-target': '' } : {})}
              />
              <circle cx={node.x} cy={node.y} r="4" fill={index === 4 ? '#dc3d32' : '#8ad6e8'} />
              <text x={node.x} y={node.y + 34} fill="#9ca2ac" fontSize="8" textAnchor="middle" letterSpacing="1.4">
                {node.label}
              </text>
            </motion.g>
          ))}
        </svg>

        <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-2">
          {[
            ['12.4k', 'signals read'],
            ['98.7%', 'checks passed'],
            ['3.2s', 'decision time'],
          ].map(([value, label], index) => (
            <motion.div
              key={label}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-3"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.8, ease: ease.out }}
            >
              <p className="text-lg font-semibold text-white">
                <Counter value={value} duration={2} />
              </p>
              <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-wider text-[var(--graphite-muted)]">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
