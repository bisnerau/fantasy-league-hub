import type { PredictionWeekData } from './predictions';
import { weekFiveReviewPublishedAt } from './newsletters/2026-week-5';
import { weekFourReviewPublishedAt } from './newsletters/2026-week-4';
import { weekSixReviewPublishedAt } from './newsletters/2026-week-6';
import { weekSevenReviewPublishedAt } from './newsletters/2026-week-7';

import { weekEightReviewPublishedAt } from './newsletters/2026-week-8';
import { weekThirteenReviewPublishedAt } from './newsletters/2026-week-13';
import { weekFourteenReviewPublishedAt } from './newsletters/2026-week-14';
import { weekFifteenReviewPublishedAt } from './newsletters/2026-week-15';

export type FlagOnThePlay = {
  leagueId: string;
  season: string;
  week: number;
  rosterId: number;
  manager: string;
  /** The referee's call, e.g. "Illegal formation". */
  call: string;
  /** One or two sentences with a verified stat. */
  text: string;
  /** The comic penalty, e.g. "15 yards and loss of dignity". */
  penalty: string;
  publishedAt: string;
};

// Authored with Tuesday's reviews from verified Sleeper stats; never generated.
// One flag per league/week at most, shown only once that week has settled.
export const flagsOnThePlay: readonly FlagOnThePlay[] = [
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 15,
    rosterId: 9,
    manager: 'Jack Ringrose',
    call: 'Unnecessary roughness',
    text: 'Jack beat the commissioner by 49.84 with Khalil Shakir’s 25 on the bench. In hindsight, starting him over Jameson Williams would have made it 61.04.',
    penalty: 'Fifteen yards for showing restraint',
    publishedAt: weekFifteenReviewPublishedAt,
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 14,
    rosterId: 6,
    manager: 'Alan Horgan',
    call: 'Illegal use of the decimal point',
    text: 'Alan finished 2.42 behind Jack on season points. In hindsight, starting Nix (17.16) over Burrow (14.68) would have put him third by 0.06 and sent Jack to play Keenan instead.',
    penalty: 'Six hundredths of a yard and a reprint of the bracket',
    publishedAt: weekFourteenReviewPublishedAt,
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 13,
    rosterId: 4,
    manager: 'Tommy O’Brien',
    call: 'Illegal use of the bench, repeat offence',
    text: 'Chicago scored 13 on Tommy’s bench while starting Houston returned 6. That seven-point hindsight swap turns his 4.70-point loss to Karl into a 2.30-point win. The referee cannot prove it was obvious before kickoff; he can confirm that this is becoming a theme.',
    penalty: '4.70 yards and a defensive coordinator vacancy',
    publishedAt: weekThirteenReviewPublishedAt,
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 8,
    rosterId: 8,
    manager: 'Hugo Walsh',
    call: 'Illegal use of the bench',
    text: 'Caleb Williams scored 13.98 in Hugo’s starting lineup. Mahomes scored 25.44 on his bench. In a 5.02-point loss to Joe, that one hindsight swap turns the result into a 6.44-point win.',
    penalty: '11.46 yards and a seat beside Patrick',
    publishedAt: weekEightReviewPublishedAt,
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 7,
    rosterId: 4,
    manager: 'Tommy O’Brien',
    call: 'Illegal use of the bench',
    text: 'Sunday pickup Cincinnati scored 10 on Tommy’s bench while starting Houston returned 3, a seven-point hindsight gap in a 0.82-point defeat. The referee cannot prove the choice was obvious before kickoff, but would like Shark Boy to explain the ending.',
    penalty: '0.82 yards and a defensive coordinator audition',
    publishedAt: weekSevenReviewPublishedAt,
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 6,
    rosterId: 11,
    manager: 'David Sharpe',
    call: 'Illegal use of the bench',
    text: 'Tucker scored 26.70 on Dave’s bench while starting flex Michael Wilson returned 7.20. Even that 19.50-point hindsight swap would have left him 0.20 short of Karl; the appeal has somehow made the result more annoying.',
    penalty: '19.50 yards, with another 0.20 still to find',
    publishedAt: weekSixReviewPublishedAt,
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 5,
    rosterId: 10,
    manager: 'Shane Marmion',
    call: 'Excessive bench celebration',
    text: 'Likely scored 32.40 on Shane’s bench while starting tight end Kittle returned 7.40, a 25-point hindsight gap in a 2.90-point defeat to Niall. Nobody is claiming the swap was obvious beforehand; the referee is merely enjoying the paperwork.',
    penalty: '2.90 yards and surrender of the unbeaten badge',
    publishedAt: weekFiveReviewPublishedAt,
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 3,
    rosterId: 11,
    manager: 'David Sharpe',
    call: 'False start',
    text: 'Sharpe started 2–0 without reaching 100, then brought 80.16 to Shane’s 157.90. The unbeaten record has been recalled after failing its first proper inspection.',
    penalty: '77.74 yards and surrender of the unbeaten badge',
    publishedAt: '2026-09-29T14:46:33Z',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 4,
    rosterId: 1,
    manager: 'Emmet Burns',
    call: 'Illegal substitution',
    text: 'Burns benched Carnell Tate (21.50) for Wicks (4.80) and left Saturday pickup Emanuel Wilson (27.00) behind Swift (7.40). That is 36.30 points of bench in a 28.62-point defeat to Karl.',
    penalty:
      '28.62 yards and a lineup inquiry led by the commissioner, who is also the defendant',
    publishedAt: weekFourReviewPublishedAt,
  },
];

export function getFlagOnThePlay(
  data: Pick<PredictionWeekData, 'leagueId' | 'season' | 'week' | 'finalized'>,
  flags: readonly FlagOnThePlay[] = flagsOnThePlay,
  now = Date.now(),
): FlagOnThePlay | null {
  if (!data.finalized) return null;
  const editions = flags.filter(
    (flag) =>
      flag.leagueId === data.leagueId &&
      flag.season === data.season &&
      flag.week === data.week,
  );
  // Ambiguous editorial configuration should not throw two flags.
  if (editions.length !== 1) return null;
  return Date.parse(editions[0].publishedAt) <= now ? editions[0] : null;
}
