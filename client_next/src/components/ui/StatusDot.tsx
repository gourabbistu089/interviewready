import React from 'react';

export type DotStatus = 'solved' | 'attempted' | 'inprog' | 'unsolved';

const colorMap: Record<DotStatus, string> = {
  solved:    'var(--success)',
  attempted: 'var(--warning)',
  inprog:    'var(--brand)',
  unsolved:  'var(--text-ghost)',
};

interface StatusDotProps {
  status: DotStatus;
  size?: number;
  className?: string;
}

export default function StatusDot({ status, size = 7, className = '' }: StatusDotProps) {
  return (
    <span
      className={`inline-block rounded-full flex-shrink-0 ${className}`}
      style={{ width: size, height: size, background: colorMap[status] }}
    />
  );
}
