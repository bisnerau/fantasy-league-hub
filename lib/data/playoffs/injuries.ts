import type { ReturnWindow } from '@/lib/playoffs/types';
// Add a window only when dated reporting supports both bounds. An empty list
// deliberately leaves undated Out/IR absences excluded rather than guessing.
export const returnWindows: ReturnWindow[] = [];
// Dated absences or explicit availability assumptions can explain a missing
// projection. Exclusions expire and stop applying once a projection returns.
export const unprojectedAbsences = [
  {
    playerId: '5022',
    name: 'Dallas Goedert',
    season: 2026,
    firstWeek: 14,
    lastWeek: 14,
    checkedAt: '2026-12-11',
    weeks: '14',
    note: 'Week 14 modelling assumption: unavailable while unprojected after missing Wednesday and Thursday with a shoulder injury. Not officially ruled out. Shane has Kittle as cover; a Goedert return could improve his options.',
    source:
      'https://www.philadelphiaeagles.com/news/colts-vs-eagles-injury-report-2026-nfl-week-14-jeremiah-trotter-jr-riq-woolen-dallas-goedert',
  },
  {
    playerId: '13301',
    name: 'Antonio Williams',
    season: 2026,
    firstWeek: 13,
    lastWeek: 14,
    checkedAt: '2026-12-01',
    weeks: '13–14',
    note: 'Meniscus surgery with no confirmed return date. Excluded while unprojected; an earlier return could improve Burns’ chances.',
    source:
      'https://www.commanders.com/news/final-thoughts-updates-at-the-wr-position',
  },
  {
    playerId: '6803',
    name: 'Brandon Aiyuk',
    season: 2026,
    firstWeek: 13,
    lastWeek: 14,
    checkedAt: '2026-12-01',
    weeks: '13–14',
    note: 'On Washington’s practice squad with no fixed playing timetable. Excluded while unprojected; elevation could improve Karl’s chances.',
    source:
      'https://www.commanders.com/news/final-thoughts-updates-at-the-wr-position',
  },
];
export const injurySources = [
  ...unprojectedAbsences,
  {
    name: 'Puka Nacua',
    checkedAt: '2026-11-20',
    weeks: '11–14',
    note: 'IR placement does not support a return before the regular-season cutoff.',
    source:
      'https://www.therams.com/news/mcvay-rams-placed-puka-nacua-on-ir-because-they-needed-the-roster-spot-week-10-2026-cardinals',
  },
  {
    name: 'Josh Jacobs',
    checkedAt: '2026-12-01',
    weeks: '13–14',
    note: 'A Week 13 return depends on practice after finger surgery. No confirmed return window; excluded while listed Out/IR.',
    source:
      'https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-monday-nov-30',
  },
  {
    name: 'Jalen Hurts',
    checkedAt: '2026-11-20',
    weeks: '11–14',
    note: 'On injured reserve without a verified return window. Excluded while listed Out/IR.',
    source:
      'https://www.philadelphiaeagles.com/news/eagles-and-jalen-hurts-agent-nicole-lynn-provide-an-update-on-qb-jalen-hurts',
  },
];
