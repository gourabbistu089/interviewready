import React from 'react';

export type PillTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger';

const toneTokens: Record<PillTone, { color: string; bg: string; border: string }> = {
  neutral: { color: 'var(--text-secondary)', bg: 'var(--bg-elevated)',  border: 'var(--border)' },
  brand:   { color: 'var(--brand)',          bg: 'var(--brand-dim)',    border: 'var(--brand-border)' },
  success: { color: 'var(--success)',        bg: 'rgba(95,210,138,0.10)',  border: 'rgba(95,210,138,0.30)' },
  warning: { color: 'var(--warning)',        bg: 'rgba(245,184,66,0.10)', border: 'rgba(245,184,66,0.30)' },
  danger:  { color: 'var(--danger)',         bg: 'rgba(255,107,107,0.10)', border: 'rgba(255,107,107,0.30)' },
};

interface PillProps {
  tone?: PillTone;
  mono?: boolean;
  children: React.ReactNode;
  className?: string;
}

export default function Pill({ tone = 'neutral', mono = false, children, className = '' }: PillProps) {
  const { color, bg, border } = toneTokens[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded text-[11px] px-[7px] py-[2px] ${className}`}
      style={{
        fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)',
        color,
        background: bg,
        border: `1px solid ${border}`,
        letterSpacing: mono ? '0.04em' : undefined,
        textTransform: mono ? 'uppercase' : undefined,
      }}
    >
      {children}
    </span>
  );
}
