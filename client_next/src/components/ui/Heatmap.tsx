import React from 'react';

interface HeatmapProps {
  // Flat array of weeks×7 values; each 0–1 float or 0–4 integer.
  // When omitted, renders a deterministic placeholder pattern.
  data?: number[];
  weeks?: number;
  color?: string;
  className?: string;
}

function toLevel(v: number): number {
  if (v <= 0) return 0;
  if (v <= 1) return v < 0.25 ? 1 : v < 0.5 ? 2 : v < 0.75 ? 3 : 4;
  return Math.min(4, Math.round(v));
}

// Stable pseudo-random so the placeholder looks the same every render
function pseudoRandom(seed: number): number {
  let s = (seed * 9301 + 49297) % 233280;
  return s / 233280;
}

export default function Heatmap({
  data,
  weeks = 26,
  color = 'var(--brand)',
  className = '',
}: HeatmapProps) {
  const total = weeks * 7;

  const levels: number[] = Array.from({ length: total }, (_, i) => {
    if (data && data[i] !== undefined) return toLevel(data[i]);
    const recent = i / total;
    const r = pseudoRandom(i);
    const v = r * (0.4 + recent * 0.9);
    return v > 0.85 ? 4 : v > 0.65 ? 3 : v > 0.45 ? 2 : v > 0.25 ? 1 : 0;
  });

  const getBg = (lvl: number) =>
    lvl === 0
      ? 'var(--bg-elevated)'
      : `color-mix(in oklab, ${color} ${20 + lvl * 18}%, var(--bg-base))`;

  const columns: number[][] = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => levels[w * 7 + d])
  );

  return (
    <div className={`flex gap-[3px] ${className}`}>
      {columns.map((col, ci) => (
        <div key={ci} className="flex flex-col gap-[3px]">
          {col.map((lvl, ri) => (
            <div
              key={ri}
              style={{
                width: 11,
                height: 11,
                borderRadius: 2,
                background: getBg(lvl),
                border: lvl === 0 ? '1px solid var(--border)' : undefined,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
