import React from 'react';

export type DiffLevel = 'easy' | 'medium' | 'hard' | 'expert';

const diffTokens: Record<DiffLevel, { color: string; bg: string; border: string }> = {
  easy:   { color: 'var(--diff-easy-fg)',   bg: 'var(--diff-easy-bg)',   border: 'var(--diff-easy-border)' },
  medium: { color: 'var(--diff-medium-fg)', bg: 'var(--diff-medium-bg)', border: 'var(--diff-medium-border)' },
  hard:   { color: 'var(--diff-hard-fg)',   bg: 'var(--diff-hard-bg)',   border: 'var(--diff-hard-border)' },
  expert: { color: 'var(--diff-expert-fg)', bg: 'var(--diff-expert-bg)', border: 'var(--diff-expert-border)' },
};

interface DiffProps {
  level: DiffLevel;
  className?: string;
}

export default function Diff({ level, className = '' }: DiffProps) {
  const { color, bg, border } = diffTokens[level];
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded text-[11px] px-[7px] py-[2px] ${className}`}
      style={{
        fontFamily: 'var(--font-mono)',
        color,
        background: bg,
        border: `1px solid ${border}`,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
      }}
    >
      {level}
    </span>
  );
}
