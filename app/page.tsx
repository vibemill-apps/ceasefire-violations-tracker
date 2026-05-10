'use client';

import React, { useState } from 'react';
import { dashboardData, timeRanges, TimeRange } from '@/lib/data';
import { formatTimestamp } from '@/lib/utils';
import StatCard from '@/lib/components/StatCard';
import ViolationsTable from '@/lib/components/ViolationsTable';
import NewsFeed from '@/lib/components/NewsFeed';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'violations' | 'news'>('violations');
  const [timeRange, setTimeRange] = useState<TimeRange>('24h');

  // Simulate time-range filtering (data is static, but we pretend)
  const filteredStats = dashboardData.stats; // no-op for demo

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      {/* Compact header */}
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Ukraine Truce Monitor</h1>
          <p className="text-sm text-slate-500">
            Last updated: {formatTimestamp(dashboardData.lastUpdated)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            Live feed
          </span>
          <select
            className="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 shadow-sm"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as TimeRange)}
          >
            {timeRanges.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Stat card grid */}
      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredStats.map((stat, idx) => (
          <StatCard key={idx} data={stat} />
        ))}
      </section>

      {/* Secondary sections with tabs */}
      <section>
        <div className="mb-4 flex border-b border-slate-200">
          <button
            className={`px-4 py-2 text-sm font-medium transition ${
              activeTab === 'violations'
                ? 'border-b-2 border-blue-600 text-blue-700'
                : 'text-slate-500 hover:text-slate-700'
            }`}
            onClick={() => setActiveTab('violations')}
          >
            Ceasefire Violations
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium transition ${
              activeTab === 'news'
                ? 'border-b-2 border-blue-600 text-blue-700'
                : 'text-slate-500 hover:text-slate-700'
            }`}
            onClick={() => setActiveTab('news')}
          >
            Related News
          </button>
        </div>

        {activeTab === 'violations' && (
          <div>
            <p className="mb-3 text-xs text-slate-400">
              Sorted by date (newest first). Click column headers to sort. Use filter to narrow.
            </p>
            <ViolationsTable data={dashboardData.violations} />
          </div>
        )}

        {activeTab === 'news' && (
          <div>
            <p className="mb-3 text-xs text-slate-400">
              Click an item to expand and read the summary.
            </p>
            <NewsFeed items={dashboardData.news} />
          </div>
        )}
      </section>
    </main>
  );
}
// recheck this
// nudge
