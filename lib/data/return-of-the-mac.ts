import { halftimePublication } from './halftime/publication';

export type MacEpisode = {
  slug: string;
  title: string;
  publishedAt: string;
  recordedOn: string;
  season: string;
  week: number;
  manager: string;
  team: string;
  context: string;
  audio: string;
  durationSeconds: number;
  portrait: string;
  transcript?: readonly string[];
  /** Hidden everywhere while true, whatever the publication time. */
  held?: boolean;
};

export const macShow = {
  title: 'Return of the Mac: Friday Mackdown',
  tagline: 'Less reaction. More Macktion.',
  host: 'Mackorcle Senior the First',
  username: 'returnofthemac-12',
};

// Published episodes are snapshots: add a new entry, never rewrite an old one.
export const macEpisodes: readonly MacEpisode[] = [
  {
    slug: '2026-week-4-donta-fourmore',
    title: 'Donta Fourmore: the record needs correcting.',
    publishedAt: '2026-10-02T20:50:00Z',
    recordedOn: '2026-10-02',
    season: '2026',
    week: 4,
    manager: 'Joe Ennis',
    team: 'Donta Fourmore',
    context: 'Week 4 preview/pilot',
    audio: '/audio/return-of-the-mac/2026-week-4-donta-fourmore.mp3',
    durationSeconds: 126,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-week-4-burns-xi',
    title: 'Burns XI: the record says one and three.',
    publishedAt: '2026-10-07T12:01:00Z',
    recordedOn: '2026-10-07',
    season: '2026',
    week: 4,
    manager: 'Emmet Burns',
    team: 'Burns XI',
    context: 'Week 4 review',
    audio: '/audio/return-of-the-mac/2026-week-4-burns-xi.mp3',
    durationSeconds: 125,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-week-6-keenan',
    title: 'Keenan: undefeated against reasonable opponents.',
    publishedAt: '2026-10-16T09:51:00Z',
    recordedOn: '2026-10-16',
    season: '2026',
    week: 6,
    manager: 'Andrew Keenan',
    team: 'Cooper Kupp Mah Balls',
    context: 'Week 6 Friday preview · After Thursday’s game',
    audio: '/audio/return-of-the-mac/2026-week-6-keenan.mp3',
    durationSeconds: 132,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-week-7-hugo',
    title: 'Hugo: a champion by postcode.',
    publishedAt: '2026-10-23T11:36:00Z',
    recordedOn: '2026-10-23',
    season: '2026',
    week: 7,
    manager: 'Hugo Walsh',
    team: 'Hawk Tuas Binatsos',
    context: 'Week 7 Friday preview · After Thursday’s game',
    audio: '/audio/return-of-the-mac/2026-week-7-hugo.mp3',
    durationSeconds: 196,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-halftime-special',
    title: 'The Mackjusted halftime table.',
    publishedAt: '2026-10-30T00:00:00Z',
    recordedOn: '2026-10-29',
    season: '2026',
    week: 7,
    manager: 'The whole league',
    team: 'All twelve teams',
    context: 'Halftime Show special · Weeks 1–7',
    audio: '/audio/return-of-the-mac/2026-halftime-special.mp3',
    durationSeconds: 154,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
    // It covers the halftime honours and ballot, so it stays hidden until the
    // Halftime Show is announced.
    held: !halftimePublication.isPublic,
  },
  {
    slug: '2026-week-9-jack',
    title: 'Jack: the sixteen-minute rebuild.',
    publishedAt: '2026-11-06T10:26:00Z',
    recordedOn: '2026-11-06',
    season: '2026',
    week: 9,
    manager: 'Jack Ringrose',
    team: 'The Finest Wagyu',
    context: 'Week 9 Friday preview · After Thursday’s game',
    audio: '/audio/return-of-the-mac/2026-week-9-jack.mp3',
    durationSeconds: 221,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-week-10-niall',
    title: 'Niall: no Mahomes, no money.',
    publishedAt: '2026-11-12T15:51:51Z',
    recordedOn: '2026-11-12',
    season: '2026',
    week: 10,
    manager: 'Niall Murray',
    team: 'Mahomes-lander and the Boys',
    context: 'Week 10 preview',
    audio: '/audio/return-of-the-mac/2026-week-10-niall.mp3',
    durationSeconds: 113,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-week-11-playoffs',
    title: 'Everybody suddenly has a plan.',
    publishedAt: '2026-11-20T12:40:00Z',
    recordedOn: '2026-11-20',
    season: '2026',
    week: 11,
    manager: 'The whole league',
    team: 'All twelve teams',
    context: 'Week 11 playoff run-in special · Four weeks left',
    audio: '/audio/return-of-the-mac/2026-week-11-playoffs.mp3',
    durationSeconds: 188,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-week-12-thanksgiving',
    title: 'Twelve teams. Several apologies. Thanksgiving special.',
    publishedAt: '2026-11-27T11:06:00Z',
    recordedOn: '2026-11-27',
    season: '2026',
    week: 12,
    manager: 'The whole league',
    team: 'All twelve teams',
    context: 'Week 12 Thanksgiving special · The MAC 12 dinner table',
    audio: '/audio/return-of-the-mac/2026-week-12-thanksgiving.mp3',
    durationSeconds: 150,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-week-13-race-for-disgrace',
    title: 'The Race for Disgrace.',
    publishedAt: '2026-12-04T16:14:16Z',
    recordedOn: '2026-12-04',
    season: '2026',
    week: 13,
    manager: 'Tommy O’Brien, Hugo Walsh and Aidan Murphy',
    team: 'The race to avoid last',
    context: 'Week 13 punishment race special · Two weeks left',
    audio: '/audio/return-of-the-mac/2026-week-13-race-for-disgrace.mp3',
    durationSeconds: 171,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
  {
    slug: '2026-week-14-away-day',
    title: 'The Away Day.',
    publishedAt: '2026-12-11T12:21:55Z',
    recordedOn: '2026-12-11',
    season: '2026',
    week: 14,
    manager: 'Tommy O’Brien and Hugo Walsh',
    team: 'The Away Day battle and the playoff race',
    context: 'Week 14 Friday preview · After Thursday’s game',
    audio: '/audio/return-of-the-mac/2026-week-14-away-day.mp3',
    durationSeconds: 181,
    portrait: '/images/return-of-the-mac/mackorcle-senior-v9.webp',
  },
];

export function getMacEpisodes(
  now = Date.now(),
  episodes: readonly MacEpisode[] = macEpisodes,
) {
  return episodes
    .filter(
      (episode) => !episode.held && Date.parse(episode.publishedAt) <= now,
    )
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function getMacEpisode(
  slug: string,
  now = Date.now(),
  episodes: readonly MacEpisode[] = macEpisodes,
) {
  return getMacEpisodes(now, episodes).find((episode) => episode.slug === slug);
}

export function macEpisodeHref(episode: MacEpisode) {
  return `/return-of-the-mac/${episode.slug}`;
}

export function formatMacDate(date: string) {
  return new Intl.DateTimeFormat('en-IE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Dublin',
  }).format(new Date(date));
}

export function formatAudioTime(seconds: number) {
  const whole = Math.floor(Number.isFinite(seconds) ? Math.max(0, seconds) : 0);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
