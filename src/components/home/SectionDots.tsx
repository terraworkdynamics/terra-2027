'use client';

import { useEffect, useState } from 'react';
import { scrollToTarget, ScrollTrigger } from '@/lib/motion';

type Dot = { id: string; label: string };

/** Fixed right-edge section indicator, like the reference. Desktop only. */
export default function SectionDots({ sections }: { sections: Dot[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const triggers = sections
      .map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) setActive(id);
          },
        });
      })
      .filter(Boolean);
    return () => triggers.forEach((t) => t?.kill());
  }, [sections]);

  return (
    <nav aria-label="Page sections" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex">
      {sections.map(({ id, label }) => {
        const on = id === active;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToTarget(`#${id}`)}
            aria-label={label}
            aria-current={on ? 'true' : undefined}
            className="group relative grid h-4 w-4 place-items-center"
          >
            <span
              className={`block rounded-full transition-all duration-500 ease-[var(--ease-expo)] ${
                on
                  ? 'h-2.5 w-2.5 bg-[var(--signal)] ring-4 ring-[rgba(220,61,50,.18)]'
                  : 'h-1.5 w-1.5 bg-[var(--muted)] ring-1 ring-white/70 group-hover:bg-[var(--ink)]'
              }`}
            />
            <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-full border border-[var(--line)] bg-white/90 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-wider text-[var(--ink)] opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 translate-x-1">
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
