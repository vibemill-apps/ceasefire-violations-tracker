export interface StatCardData {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
  color?: 'red' | 'amber' | 'blue' | 'emerald' | 'slate';
}

export interface ViolationRecord {
  id: string;
  date: string;
  location: string;
  description: string;
  status: 'confirmed' | 'alleged' | 'disputed';
}

export interface NewsItem {
  id: string;
  source: string;
  url: string;
  headline: string;
  summary: string;
  timestamp: string;
}

export interface DashboardData {
  lastUpdated: string;
  stats: StatCardData[];
  violations: ViolationRecord[];
  news: NewsItem[];
}

export const dashboardData: DashboardData = {
  lastUpdated: '2026-05-10T14:30:00Z',
  stats: [
    {
      label: 'Ukrainians killed (24h)',
      value: 3,
      color: 'red',
      trend: 'up',
      trendLabel: '+2 vs previous 24h',
    },
    {
      label: 'Ceasefire violations (claimed)',
      value: 1047,
      color: 'amber',
      trend: 'up',
      trendLabel: 'since Saturday',
    },
    {
      label: 'Truce duration',
      value: 3,
      unit: 'days',
      color: 'blue',
      trend: 'neutral',
      trendLabel: 'ongoing',
    },
    {
      label: 'Disputed incidents',
      value: 12,
      color: 'slate',
      trend: 'down',
      trendLabel: '-3 vs yesterday',
    },
  ],
  violations: [
    { id: 'v1', date: '2026-05-10', location: 'Donetsk region', description: 'Artillery shelling near civilian area', status: 'alleged' },
    { id: 'v2', date: '2026-05-10', location: 'Luhansk region', description: 'Drone activity over checkpoint', status: 'confirmed' },
    { id: 'v3', date: '2026-05-09', location: 'Zaporizhzhia region', description: 'Small arms fire near frontline', status: 'disputed' },
    { id: 'v4', date: '2026-05-09', location: 'Kharkiv region', description: 'Mortar attack on supply route', status: 'alleged' },
    { id: 'v5', date: '2026-05-08', location: 'Kherson region', description: 'Use of banned munitions', status: 'confirmed' },
    { id: 'v6', date: '2026-05-08', location: 'Donetsk region', description: 'Sniper fire on observation post', status: 'alleged' },
    { id: 'v7', date: '2026-05-07', location: 'Luhansk region', description: 'Vehicle movement in restricted zone', status: 'disputed' },
  ],
  news: [
    {
      id: 'n1',
      source: 'Al Jazeera',
      url: 'https://www.aljazeera.com/news/2026/5/10/russia-kills-three-ukrainians-in-24-hours-accuses-kyiv-of-violating-truce',
      headline: 'Russia kills three Ukrainians in 24 hours, accuses Kyiv of violating truce',
      summary: 'Russia claims Ukraine has committed more than 1,000 violations since the three-day truce came into effect on Saturday.',
      timestamp: '2026-05-10T12:00:00Z',
    },
    {
      id: 'n2',
      source: 'Reuters',
      url: 'https://www.reuters.com/world/europe/ukraine-truce-violations-2026-05-10/',
      headline: 'Ukraine denies violations, accuses Russia of provocation',
      summary: 'Ukrainian officials deny violating the truce and accuse Russian forces of staging incidents.',
      timestamp: '2026-05-10T10:30:00Z',
    },
    {
      id: 'n3',
      source: 'BBC',
      url: 'https://www.bbc.com/news/world-europe-2026-05-10',
      headline: 'Three-day truce on brink of collapse as accusations fly',
      summary: 'International monitors call for restraint as both sides trade blame.',
      timestamp: '2026-05-10T08:15:00Z',
    },
  ],
};

export const timeRanges = ['24h', '7 days', '30 days'] as const;
export type TimeRange = typeof timeRanges[number];
// not sure why
// tweak
// adjust
