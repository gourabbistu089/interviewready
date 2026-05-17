import React from 'react';

interface KeyHintProps {
  children: React.ReactNode;
  className?: string;
}

export default function KeyHint({ children, className = '' }: KeyHintProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[3px] px-[5px] py-[1px] text-[10px] leading-[1.4] ${className}`}
      style={{
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-secondary)',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
      }}
    >
      {children}
    </span>
  );
}
