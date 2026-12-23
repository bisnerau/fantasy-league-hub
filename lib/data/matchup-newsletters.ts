import type { MatchupPreview, MatchupStory } from '@/lib/predictions/stories';
import { weekOneNewsletters } from './newsletters/2026-week-1';
import { weekTwoReports } from './newsletters/2026-week-2';
import { weekThreeReports } from './newsletters/2026-week-3';
import { weekFourReports } from './newsletters/2026-week-4';
import { weekFiveReports } from './newsletters/2026-week-5';
import { weekSixReports } from './newsletters/2026-week-6';
import { weekSevenReports } from './newsletters/2026-week-7';
import { weekEightReports } from './newsletters/2026-week-8';
import { weekNineReports } from './newsletters/2026-week-9';
import { weekTenReports } from './newsletters/2026-week-10';
import { weekElevenReports } from './newsletters/2026-week-11';
import { weekTwelveReports } from './newsletters/2026-week-12';
import { weekThirteenReports } from './newsletters/2026-week-13';
import { weekFourteenReports } from './newsletters/2026-week-14';
import { weekFifteenReports } from './newsletters/2026-week-15';
import { weekSixteenReports } from './newsletters/2026-week-16';

export type NewsletterKey = {
  leagueId: string;
  season: string;
  week: number;
  sleeperMatchupId: number;
  homeRosterId: number;
  awayRosterId: number;
};
export type MatchupNewsletter = NewsletterKey & {
  preview?: MatchupPreview;
  review?: MatchupStory & { publishedAt: string };
};

// Editions are researched and written when the commissioner prompts us.
// Append each verified matchup here and deploy. Preserve a published preview
// and its winner call; write the review alongside it after results settle.
// Never backdate a preview or label a reconstructed outlook as a pregame call.
export const matchupNewsletters: readonly MatchupNewsletter[] = [
  ...weekOneNewsletters,
  ...weekTwoReports,
  ...weekThreeReports,
  ...weekFourReports,
  ...weekFiveReports,
  ...weekSixReports,
  ...weekSevenReports,
  ...weekEightReports,
  ...weekNineReports,
  ...weekTenReports,
  ...weekElevenReports,
  ...weekTwelveReports,
  ...weekThirteenReports,
  ...weekFourteenReports,
  ...weekFifteenReports,
  ...weekSixteenReports,
];

// A candidate only: callers still load the week and require settled results
// before advertising reviews. Never infer settlement from an authored file.
export function getLatestAuthoredReviewWeek(
  key: Pick<NewsletterKey, 'leagueId' | 'season' | 'week'>,
  now = Date.now(),
) {
  const weeks = matchupNewsletters
    .filter(
      (entry) =>
        entry.leagueId === key.leagueId &&
        entry.season === key.season &&
        entry.week <= key.week &&
        entry.review &&
        Date.parse(entry.review.publishedAt) <= now,
    )
    .map((entry) => entry.week);
  return weeks.length ? Math.max(...weeks) : null;
}

export function getMatchupNewsletter(
  key: NewsletterKey,
  editions: readonly MatchupNewsletter[] = matchupNewsletters,
  now = Date.now(),
) {
  const edition = editions.find(
    (entry) =>
      entry.leagueId === key.leagueId &&
      entry.season === key.season &&
      entry.week === key.week &&
      entry.sleeperMatchupId === key.sleeperMatchupId &&
      entry.homeRosterId === key.homeRosterId &&
      entry.awayRosterId === key.awayRosterId,
  );
  return {
    preview:
      edition?.preview &&
      Date.parse(edition.preview.publishedAt) <= now &&
      [key.homeRosterId, key.awayRosterId].includes(
        edition.preview.pickRosterId,
      )
        ? edition.preview
        : null,
    review:
      edition?.review && Date.parse(edition.review.publishedAt) <= now
        ? edition.review
        : null,
  };
}
