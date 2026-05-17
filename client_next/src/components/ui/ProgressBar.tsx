import React from 'react';

interface ProgressBarProps {
  value: number; // 0–100
  height?: number;
  color?: string;
  className?: string;
}

export default function ProgressBar({
  value,
  height = 3,
  color = 'var(--brand)',
  className = '',
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className={`w-full overflow-hidden rounded-full ${className}`}
      style={{ height, background: 'var(--bg-elevated)' }}
    >
      <div
        style={{
          width: `${clamped}%`,
          height: '100%',
          background: color,
          borderRadius: 'inherit',
        }}
      />
    </div>
  );
}
