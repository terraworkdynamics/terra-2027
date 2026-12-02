import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

type Direction = 'right' | 'up-right' | 'down';

const icons = { right: ArrowRight, 'up-right': ArrowUpRight, down: ArrowDown };

/**
 * Lucide arrow that slides out and is replaced by a copy sliding in when the
 * nearest `.group`, button or link is hovered (same swap as the reference CTA).
 */
export default function ArrowChip({
  direction = 'right',
  size = 16,
  className = '',
}: {
  direction?: Direction;
  size?: number;
  className?: string;
}) {
  const Icon = icons[direction];
  return (
    <span className={`icon-swap ${className}`} data-dir={direction} aria-hidden>
      <Icon size={size} strokeWidth={1.75} />
      <Icon size={size} strokeWidth={1.75} />
    </span>
  );
}
