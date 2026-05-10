'use client';

import React, { useState, useMemo } from 'react';
import { ViolationRecord } from '@/lib/data';

type SortKey = 'date' | 'location' | 'status';
type SortDir = 'asc' | 'desc';

export default function ViolationsTable({ data }: { data: ViolationRecord[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const sorted = useMemo(() => {
    let filtered = data;
    if (statusFilter !== 'all') {
      filtered = data.filter((v) => v.status === statusFilter);
    }
    const sorted = [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'date') cmp = a.date.localeCompare(b.date);
      else if (sortKey === 'location') cmp = a.location.localeCompare(b.location);
      else if (sortKey === 'status') cmp = a.status.localeCompare(b.status);
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return sorted;
  }, [data, sortKey, sortDir, statusFilter]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      confirmed: 'bg-red-100 text-red-800',
      alleged: 'bg-amber-100 text-amber-800',
      disputed: 'bg-slate-100 text-slate-800',
    };
    return (
      <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${map[status] ?? 'bg-slate-100 text-slate-800'}`}>
        {status}
      </span>
    );
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-4">
        <span className="text-sm font-medium text-slate-600">Filter by status:</span>
        <select
          className="rounded-md border border-slate-300 px-3 py-1 text-sm"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="confirmed">Confirmed</option>
          <option value="alleged">Alleged</option>
          <option value="disputed">Disputed</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th
                className="cursor-pointer px-4 py-2 text-left font-semibold text-slate-700 hover:text-slate-900"
                onClick={() => toggleSort('date')}
              >
                Date {sortKey === 'date' && (sortDir === 'asc' ? '▲' : '▼')}
              </th>
              <th
                className="cursor-pointer px-4 py-2 text-left font-semibold text-slate-700 hover:text-slate-900"
                onClick={() => toggleSort('location')}
              >
                Location {sortKey === 'location' && (sortDir === 'asc' ? '▲' : '▼')}
              </th>
              <th className="px-4 py-2 text-left font-semibold text-slate-700">Description</th>
              <th
                className="cursor-pointer px-4 py-2 text-left font-semibold text-slate-700 hover:text-slate-900"
                onClick={() => toggleSort('status')}
              >
                Status {sortKey === 'status' && (sortDir === 'asc' ? '▲' : '▼')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-2 text-slate-600">{v.date}</td>
                <td className="whitespace-nowrap px-4 py-2 font-medium text-slate-800">{v.location}</td>
                <td className="px-4 py-2 text-slate-600">{v.description}</td>
                <td className="px-4 py-2">{statusBadge(v.status)}</td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-slate-400">
                  No violations match the filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
