// DELETE THIS ROUTE BEFORE MERGING TO MAIN
import React from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import Pill from '@/components/ui/Pill';
import Diff from '@/components/ui/Diff';
import KeyHint from '@/components/ui/KeyHint';
import StatusDot, { DotStatus } from '@/components/ui/StatusDot';
import ProgressBar from '@/components/ui/ProgressBar';
import Sparkline from '@/components/ui/Sparkline';
import Heatmap from '@/components/ui/Heatmap';

const sparkData = [4, 7, 5, 9, 6, 11, 8, 13, 10, 14, 12, 16];

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <Eyebrow color="var(--text-muted)" className="mb-4">{label}</Eyebrow>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </div>
  );
}

export default function DevUIPage() {
  return (
    <div
      className="min-h-screen p-10"
      style={{ background: 'var(--bg-base)', fontFamily: 'var(--font-sans)' }}
    >
      <h1
        className="text-2xl font-semibold mb-10"
        style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}
      >
        UI Primitives — Dev Preview
        <span className="ml-3 text-sm font-normal" style={{ color: 'var(--text-muted)' }}>
          /dev/ui · delete before merge
        </span>
      </h1>

      <Section label="Eyebrow">
        <Eyebrow>Default (muted)</Eyebrow>
        <Eyebrow color="var(--brand)">Brand</Eyebrow>
        <Eyebrow color="var(--text-secondary)">Secondary</Eyebrow>
        <Eyebrow color="var(--text-primary)">Primary</Eyebrow>
      </Section>

      <Section label="Pill — tones">
        <Pill tone="neutral">Neutral</Pill>
        <Pill tone="brand">Brand</Pill>
        <Pill tone="success">Success</Pill>
        <Pill tone="warning">Warning</Pill>
        <Pill tone="danger">Danger</Pill>
      </Section>

      <Section label="Pill — mono variant">
        <Pill tone="neutral" mono>Neutral mono</Pill>
        <Pill tone="brand" mono>Brand mono</Pill>
        <Pill tone="success" mono>Success mono</Pill>
        <Pill tone="warning" mono>Warning mono</Pill>
        <Pill tone="danger" mono>Danger mono</Pill>
      </Section>

      <Section label="Diff">
        <Diff level="easy" />
        <Diff level="medium" />
        <Diff level="hard" />
        <Diff level="expert" />
      </Section>

      <Section label="KeyHint">
        <KeyHint>⌘K</KeyHint>
        <KeyHint>Esc</KeyHint>
        <KeyHint>↵</KeyHint>
        <KeyHint>D</KeyHint>
        <KeyHint>P</KeyHint>
        <KeyHint>↑↓</KeyHint>
      </Section>

      <Section label="StatusDot">
        {(['solved', 'attempted', 'inprog', 'unsolved'] as DotStatus[]).map((s) => (
          <span
            key={s}
            className="flex items-center gap-2 text-[13px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <StatusDot status={s} />
            {s}
          </span>
        ))}
        <span className="flex items-center gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
          <StatusDot status="solved" size={10} />
          size=10
        </span>
      </Section>

      <Section label="ProgressBar">
        <div className="flex flex-col gap-3" style={{ width: 260 }}>
          <div>
            <Eyebrow className="mb-1">25% · height 3 · brand</Eyebrow>
            <ProgressBar value={25} />
          </div>
          <div>
            <Eyebrow className="mb-1">60% · height 4</Eyebrow>
            <ProgressBar value={60} height={4} />
          </div>
          <div>
            <Eyebrow className="mb-1">80% · success</Eyebrow>
            <ProgressBar value={80} height={4} color="var(--success)" />
          </div>
          <div>
            <Eyebrow className="mb-1">40% · warning</Eyebrow>
            <ProgressBar value={40} height={4} color="var(--warning)" />
          </div>
          <div>
            <Eyebrow className="mb-1">90% · danger</Eyebrow>
            <ProgressBar value={90} height={4} color="var(--danger)" />
          </div>
        </div>
      </Section>

      <Section label="Sparkline">
        <div className="flex flex-col gap-4">
          <div>
            <Eyebrow className="mb-2">120×28 · brand · area</Eyebrow>
            <Sparkline data={sparkData} />
          </div>
          <div>
            <Eyebrow className="mb-2">120×28 · success · no area</Eyebrow>
            <Sparkline data={sparkData} color="var(--success)" area={false} />
          </div>
          <div>
            <Eyebrow className="mb-2">80×20 · warning</Eyebrow>
            <Sparkline data={sparkData} color="var(--warning)" width={80} height={20} />
          </div>
          <div>
            <Eyebrow className="mb-2">84×22 · brand (stat card size)</Eyebrow>
            <Sparkline data={sparkData} width={84} height={22} />
          </div>
        </div>
      </Section>

      <Section label="Heatmap">
        <div className="flex flex-col gap-6">
          <div>
            <Eyebrow className="mb-3">26 weeks · brand (placeholder data)</Eyebrow>
            <Heatmap />
          </div>
          <div>
            <Eyebrow className="mb-3">13 weeks · success</Eyebrow>
            <Heatmap weeks={13} color="var(--success)" />
          </div>
        </div>
      </Section>
    </div>
  );
}
