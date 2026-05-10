'use client';

import React, { useState } from 'react';
import { NewsItem } from '@/lib/data';

export default function NewsFeed({ items }: { items: NewsItem[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="cursor-pointer rounded-lg border border-slate-200 bg-white p-3 transition hover:border-slate-300"
          onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-slate-800">{item.headline}</h4>
              <p className="mt-0.5 text-xs text-slate-500">
                {item.source} &middot; {new Date(item.timestamp).toLocaleString()}
              </p>
            </div>
            <span className="text-xs text-slate-400">{expandedId === item.id ? '▲' : '▼'}</span>
          </div>
          {expandedId === item.id && (
            <div className="mt-2 border-t border-slate-100 pt-2">
              <p className="text-sm text-slate-600">{item.summary}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs font-medium text-blue-600 hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                Read full article →
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
