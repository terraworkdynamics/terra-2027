'use client';

import { motion, useReducedMotion } from 'framer-motion';

const nodes = [
  { x: 38, y: 49, label: 'INPUT' },
  { x: 168, y: 102, label: 'REASON' },
  { x: 292, y: 42, label: 'TOOLS' },
  { x: 406, y: 132, label: 'REVIEW' },
  { x: 520, y: 66, label: 'ACTION' },
];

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
        <svg viewBox="0 0 560 190" className="absolute inset-x-0 top-2 w-full" aria-hidden>
          <path
            d="M38 49 C95 49 110 102 168 102 S235 42 292 42 S350 132 406 132 S470 66 520 66"
            fill="none"
            stroke="rgba(138,214,232,.35)"
            strokeWidth="1.5"
            className={reducedMotion ? '' : 'trace-line'}
          />
          {nodes.map((node, index) => (
            <g key={node.label}>
              <circle cx={node.x} cy={node.y} r="14" fill="#191c20" stroke={index === 4 ? '#dc3d32' : '#8ad6e8'} />
              <circle cx={node.x} cy={node.y} r="4" fill={index === 4 ? '#dc3d32' : '#8ad6e8'} />
              <text x={node.x} y={node.y + 34} fill="#9ca2ac" fontSize="8" textAnchor="middle" letterSpacing="1.4">
                {node.label}
              </text>
            </g>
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
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.12 }}
            >
              <p className="text-lg font-semibold text-white">{value}</p>
              <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-wider text-[var(--graphite-muted)]">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
