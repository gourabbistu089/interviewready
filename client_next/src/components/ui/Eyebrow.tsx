import React from 'react';

interface EyebrowProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export default function Eyebrow({ children, color, className = '' }: EyebrowProps) {
  return (
    <div
      className={`text-[10px] tracking-[0.16em] uppercase ${className}`}
      style={{ fontFamily: 'var(--font-mono)', color: color ?? 'var(--text-muted)' }}
    >
      {children}
    </div>
  );
}
