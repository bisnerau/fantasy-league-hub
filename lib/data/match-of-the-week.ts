import type { PredictionMatchup, PredictionWeekData } from './predictions';
import type { NewsletterKey } from './matchup-newsletters';
import { weekFivePublishedAt } from './newsletters/2026-week-5';
import { weekSixPublishedAt } from './newsletters/2026-week-6';
import { weekSevenFeatureUpdatedAt } from './newsletters/2026-week-7';
import { weekEightPublishedAt } from './newsletters/2026-week-8';
import { weekNinePublishedAt } from './newsletters/2026-week-9';
import { weekTenPublishedAt } from './newsletters/2026-week-10';
import { weekElevenPublishedAt } from './newsletters/2026-week-11';
import { weekTwelvePublishedAt } from './newsletters/2026-week-12';
import { weekThirteenPublishedAt } from './newsletters/2026-week-13';
import { weekFourteenPublishedAt } from './newsletters/2026-week-14';
import { weekFifteenPublishedAt } from './newsletters/2026-week-15';
import { weekSixteenPublishedAt } from './newsletters/2026-week-16';

export type MatchOfTheWeek = NewsletterKey & {
  selectedAt: string;
  reason: string;
  buildUp: string;
};

// One editorial selection per league/week. Normally chosen before kickoff;
// late editions explicitly disclose their actual Friday selection in the copy.
// Preserve selections in the archive; never derive them from votes or results.
export const matchOfTheWeekSelections: readonly MatchOfTheWeek[] = [
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 2,
    sleeperMatchupId: 4,
    homeRosterId: 6,
    awayRosterId: 8,
    selectedAt: '2026-09-17T21:42:40.000Z',
    reason:
      'Alan is defending the title and chasing his first head-to-head win. Hugo wants to go 2–0. They also live together, which gives the loser considerably fewer places to hide than anyone else in MAC 12.',
    buildUp:
      'Hugo can send the champion to 0–2 and turn every ordinary household encounter into a post-match interview. Alan can level their records and resume bringing the trophy into unrelated conversations. Most managers get to put their phone down when the slagging starts. These two would have to move out. That deserves top billing.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 3,
    sleeperMatchupId: 1,
    homeRosterId: 10,
    awayRosterId: 11,
    selectedAt: '2026-09-24T15:25:09Z',
    reason:
      'The only meeting of unbeaten teams this week: Shane has scored 114.92 more points than David, yet both are 2–0. A 3–0 start is at stake, and Sharpe finally faces a manager whose opponents have been putting up a fight.',
    buildUp:
      'Shane brings Lamar, Lamb and JSN. David brings two wins without reaching 100 and a free Jordan Love to sit behind Maye. One has assembled a contender; the other keeps being waved through security without showing a boarding pass. A 3–0 start is waiting. We have asked Shane to check the tickets.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 4,
    sleeperMatchupId: 5,
    homeRosterId: 7,
    awayRosterId: 9,
    selectedAt: '2026-10-02T10:18:00Z',
    reason:
      'Friday selection, after Thursday’s NFL game: Joe’s $31 Gordon bid, the trade offers and the threat of 0–4 meet Jack’s established core. Only 0.41 separates the current PPR estimates; neither team has starter points banked yet.',
    buildUp:
      'The group chat has already reviewed Joe’s purchase. Jack gets to review the team. Ennis needs his first win before the rescue operation becomes a clearance sale; Ringrose can reach 3–1 without having to explain the size of the league when he won his trophy. This is a Friday outlook, with the call made now rather than before the week began.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 5,
    sleeperMatchupId: 2,
    homeRosterId: 3,
    awayRosterId: 5,
    selectedAt: weekFivePublishedAt,
    reason:
      'Friday selection, after Thursday’s game: unbeaten Keenan meets Karl’s three-game winning streak. Karl already has 59.50 from Irving and Pickens against Andrew’s four from Aubrey. Third meets fourth in our rankings, with a perfect record on the line.',
    buildUp:
      'Keenan has won four without scoring 122; Karl has brought 59.50 before Sunday and still has Bijan and McBride to come. Andrew’s $6 Mitchell purchase faces an immediate performance review while Barkley sits on his bench. This is a Friday selection with Thursday’s scoring known, not a reconstructed pre-kickoff prediction. We take Karl to end the unbeaten run and leave both managers 4–1.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 6,
    sleeperMatchupId: 5,
    homeRosterId: 1,
    awayRosterId: 6,
    selectedAt: weekSixPublishedAt,
    reason:
      'Friday selection, after Thursday’s game: the 1–4 commissioner faces the 3–2 champion, with both priced at Evens. Alan leads 14.60–5.20; Burns needs to stop four straight defeats before his perfect playoff attendance becomes a historical footnote.',
    buildUp:
      'Burns spent $25 on four waiver additions; Alan spent $4 covering a bye week. The best-lineup model separates them by 0.39 points. The commissioner has Kyren and Collins; the champion has a Thursday lead and Daniel Jones holding the fort for Burrow. We narrowly take Alan in this Friday call. Burns built the Wall of Shame page, which would at least make any future bug reports unusually well informed.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 7,
    sleeperMatchupId: 3,
    homeRosterId: 4,
    awayRosterId: 8,
    selectedAt: weekSevenFeatureUpdatedAt,
    reason:
      'Friday selection, after Thursday’s game: Tommy and Hugo meet at 1–5 in the bottom-of-the-table clash. Tommy leads 50.20–27.42 and is 1/5 to Hugo’s 11/2. The loser, barring a tie, goes 1–6. Both have already completed enough forfeits to know where this can lead.',
    buildUp:
      'The commissioner’s Friday choice: Shark Boy against the Grafton Street busker. Tommy has traded Wilson and Coleman for Irving; Hugo spent $19 on Douglas for 5.30 Thursday points. Both need a second win before the forfeit discussion starts looking less hypothetical. We retain the original Friday call for Tommy, with his Thursday lead already known and the Irving/Nacua injury checks still pending. The winner gets breathing room. The loser gets eleven people suddenly very interested in his availability next summer.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 8,
    sleeperMatchupId: 3,
    homeRosterId: 5,
    awayRosterId: 6,
    selectedAt: weekEightPublishedAt,
    reason:
      'Friday selection, after Thursday’s game: last year’s finalists meet again. Karl is 5–2, Alan is 4–3, and only 1.06 separates their adjusted best-lineup totals. Neither has starter points banked. Alan brings Bowers, Brown and Waddle into the rematch.',
    buildUp:
      'Karl can reach 6–2; Alan can pull them level at 5–3, barring a tie. Moroney’s five-game winning streak ended against Jack, while the champion has rebuilt through two Tuesday trades. Karl is 10/11 to Alan’s 11/10, but our Friday call goes to Alan. Last year’s runner-up has had ten months to prepare for this fixture. We expect both the team and the explanation to be ready.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 9,
    sleeperMatchupId: 2,
    homeRosterId: 6,
    awayRosterId: 9,
    selectedAt: weekNinePublishedAt,
    reason:
      'Friday selection, after Thursday’s game: the top two in our rankings meet. Alan is 5–3 after scoring 173.88; Jack is 6–2 with four straight wins. Henry has already banked 5.58 for Ringrose. The champion can pull them level, while Jack can move two wins clear.',
    buildUp:
      'Alan has just beaten last year’s runner-up and now gets the inaugural champion. Jack brings Allen and Jefferson, with McCaffrey’s final status still pending after a limited Thursday practice. Alan brings Burrow, Gibbs and Bowers. Our Friday call is Alan at 4/9 against Jack’s 9/4, with Thursday’s points known. Ringrose spent sixteen minutes owning San Francisco’s defence this week; Horgan would like his stay near the top to be similarly brief.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 10,
    sleeperMatchupId: 4,
    homeRosterId: 1,
    awayRosterId: 2,
    selectedAt: weekTenPublishedAt,
    reason:
      'Thursday selection before kickoff: Burns and Niall are both 4–5, chasing the final playoff places. Niall has just beaten Joe with 140.18; Burns protected a 2.06-point win over Hugo. Barring a tie, one reaches 5–5 and the other falls to 4–6.',
    buildUp:
      'Niall brings Walker, Hall and Dowdle; Burns has Chase, Collins and Kyren Williams but loses Swift to the bye. Our Thursday call is Niall at 2/5 against Burns at 5/2. Bass is back in the commissioner’s selected lineup after last week’s deliberate benching. This week may require all nine players. Prices are frozen before Washington–New York; final weekend injury designations remain pending.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 11,
    sleeperMatchupId: 4,
    homeRosterId: 9,
    awayRosterId: 10,
    selectedAt: weekElevenPublishedAt,
    reason:
      'Friday selection, after Indianapolis–Houston: Jack and Shane are both 7–3, with a playoff bye in reach. Stroud has banked 20.46 for Shane; Jack brings last week’s league-high 172.04 and a long memory about the 2024 punishment calendar.',
    buildUp:
      'The calendar rivalry gets a game worthy of the grievance. Jack is 4/6 to Shane’s 6/4, with Thursday’s points already included. We take Ringrose on Allen, McCaffrey and Jefferson, but Kincaid and Matt Gay both missed Thursday practice and their final status needs checking. Shane has Lamb and Kittle, while Nacua remains on IR and Smith-Njigba has his bye. This is a Friday call with the opening game known. Jack has previously settled this argument through photography; a win would be easier to display on the standings page.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 12,
    sleeperMatchupId: 2,
    homeRosterId: 1,
    awayRosterId: 7,
    selectedAt: weekTwelvePublishedAt,
    reason:
      'Friday Thanksgiving update: Burns and Joe began 5–6, separated by 21.14 season points around the last playoff place. Burns now leads 67.80–40.90, with three regular-season games left to protect six years of perfect playoff attendance.',
    buildUp:
      'One seat left at the table and two managers who think they booked it. Swift’s 29.20 has improved Burns’ position, but Joe has six starters left to the commissioner’s five. Purdy’s ankle still needs attention. We retain the Burns call with Thursday’s scoring known; the published 10/11 and 11/10 prices remain frozen. Neither can clinch here, but the loser will have considerably less appetite for the league table.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 13,
    sleeperMatchupId: 4,
    homeRosterId: 6,
    awayRosterId: 8,
    selectedAt: weekThirteenPublishedAt,
    reason:
      'Friday selection after Kansas City–Los Angeles: the household derby returns with Alan chasing a bye at 8–4 and Hugo only 26.06 season points above Tommy at 3–9. Neither has starter points banked. One house gets both ends of the league table this weekend.',
    buildUp:
      'Alan needs to recover from Shane’s 183.04; Hugo has just beaten Jack and passed the guitar case to Tommy. Taylor’s bye makes Walsh’s task harder, while Burrow’s full Thursday practice helps the champion. Higgins is back to limited work, with his final status pending. Our Friday call is Alan. Hugo has already made one former champion miserable this fortnight; the current one is conveniently close by.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 14,
    sleeperMatchupId: 2,
    homeRosterId: 1,
    awayRosterId: 3,
    selectedAt: weekFourteenPublishedAt,
    reason:
      'Friday selection after Minnesota–New England: Burns is sixth at 6–7 with one fixture left to protect his perfect playoff attendance. Keenan is 9–4, has won four straight and still has a bye to chase. Neither has starter points banked.',
    buildUp:
      'Burns has recruited Richardson and Harvey and filled his defence slot with Tampa Bay at the final morning check. Keenan has covered Aubrey’s bye with Sanders; Watson and Smith remain injury checks. Our Friday call is Keenan at 8/11, with Burns 11/8. Dave is level with the commissioner on wins and three more managers wait one win behind. Burns would prefer the league’s final playoff place to require less collective supervision.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 15,
    sleeperMatchupId: 1,
    homeRosterId: 3,
    awayRosterId: 6,
    selectedAt: weekFifteenPublishedAt,
    reason:
      'Friday selection after San Francisco–Los Angeles. Alan beat Keenan by 4.46 in Week 7. Both finished 9–5 and neither has points banked. The defending champion’s first hurdle is the 2021 winner.',
    buildUp:
      'Keenan has averaged 125.96 over three weeks to Alan’s 105.19, but Jacobs missed practice on Thursday and two of Andrew’s bench options play on Saturday. Alan has Burrow, Gibbs and Bowers selected after limited work. We take Horgan at 8/15 against Keenan at 15/8. Shane gets the winner and a week to remind both of them what he scored last Sunday.',
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 16,
    sleeperMatchupId: 1,
    homeRosterId: 6,
    awayRosterId: 10,
    selectedAt: weekSixteenPublishedAt,
    reason:
      'Alan is one win from his third final in a row. The problem is Shane. He’s beaten the champion twice this season, and only 2.60 separates their Wednesday lineups.',
    buildUp:
      'Horgan got 142.48 against Keenan. Even that would have lost both meetings with Marmion. We’re taking Shane at 8/11, though Alan at 11/8 has a lovely last word if it comes down to Detroit. Every time Gibbs gets tackled short of the line, Jake Bates could be kicking three points for Shane.',
  },
];

function matchesFixture(matchup: PredictionMatchup, selection: MatchOfTheWeek) {
  return (
    matchup.sleeperMatchupId === selection.sleeperMatchupId &&
    matchup.home.rosterId === selection.homeRosterId &&
    matchup.away.rosterId === selection.awayRosterId
  );
}

export function getMatchOfTheWeek(
  data: Pick<PredictionWeekData, 'leagueId' | 'season' | 'week' | 'matchups'>,
  selections: readonly MatchOfTheWeek[] = matchOfTheWeekSelections,
  now = Date.now(),
): MatchOfTheWeek | null {
  const editions = selections.filter(
    (entry) =>
      entry.leagueId === data.leagueId &&
      entry.season === data.season &&
      entry.week === data.week,
  );
  // Ambiguous editorial configuration should not feature multiple games.
  if (editions.length !== 1) return null;
  const selection = editions[0];
  return Date.parse(selection.selectedAt) <= now &&
    data.matchups.some((matchup) => matchesFixture(matchup, selection))
    ? selection
    : null;
}

export function orderMatchupsForDisplay(
  matchups: PredictionMatchup[],
  selection: MatchOfTheWeek | null,
) {
  const featured = selection
    ? matchups.find((matchup) => matchesFixture(matchup, selection))
    : undefined;
  return featured
    ? [featured, ...matchups.filter((matchup) => matchup !== featured)]
    : [...matchups];
}
