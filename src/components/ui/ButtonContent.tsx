import type { ReactNode } from 'react';
import ArrowChip from './ArrowChip';

/**
 * Inner markup for .btn-primary-brand / .btn-secondary-brand:
 * a label that rolls up on hover plus an optional round arrow chip.
 */
export default function ButtonContent({
  children,
  icon,
}: {
  children: ReactNode;
  icon?: 'right' | 'up-right' | 'down';
}) {
  return (
    <>
      <span className="btn-label">
        <span>{children}</span>
      </span>
      {icon ? <ArrowChip direction={icon} size={15} className="btn-icon" /> : null}
    </>
  );
}
