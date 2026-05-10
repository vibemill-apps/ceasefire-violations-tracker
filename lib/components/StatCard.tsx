'use client';

import React, { useState } from 'react';
import { StatCardData } from '@/lib/data';

const colorMap: Record<string, { bg: string; text: string; accent: string }> = {
  red: { bg: 'bg-red-50', text: 'text-red-900', accent: 'text-red-600' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-900', accent: 'text-amber-600' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-900', accent: 'text-blue-600' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-900', accent: 'text-emerald-600' },
  slate: { bg: 'bg-slate-50', text: 'text-slate-900', accent: 'text-slate-600' },
};

const trendIcon: Record<string, string> = {
  up: '↑',
  down: '↓',
  neutral: '→',
};

export default function StatCard({ data }: { data: StatCardData }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const colors = colorMap[data.color ?? 'slate'];

  return (
    <div
      className={`relative rounded-xl border border-slate-200 p-4 shadow-sm transition-shadow hover:shadow-md ${colors.bg}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold uppercase tracking-wider ${colors.text}`}>
          {data.label}
        </span>
        {data.trend && (
          <span className={`text-sm font-bold ${colors.accent}`}>
            {trendIcon[data.trend]}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-3xl font-bold text-slate-800">{data.value}</span>
        {data.unit && <span className="text-sm text-slate-500">{data.unit}</span>}
      </div>
      {showTooltip && data.trendLabel && (
        <div className="absolute -bottom-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-xs text-white shadow-lg">
          {data.trendLabel}
        </div>
      )}
    </div>
  );
}
