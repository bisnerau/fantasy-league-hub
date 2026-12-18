import type { MatchupNewsletter } from '../matchup-newsletters';

export const weekFifteenPublishedAt = '2026-12-18T14:52:25Z';

const sleeperSources = [
  {
    label: 'Sleeper · Friday lineups and Thursday scoring',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/15',
  },
  {
    label: 'Sleeper · Regular-season finale',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/14',
  },
  {
    label: 'Sleeper · Wednesday waivers',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/14',
  },
  {
    label: 'Sleeper · Week 15 moves',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/15',
  },
  {
    label: 'NFL · Week 15 schedule and Saturday kickoffs',
    url: 'https://www.nfl.com/schedules/2026/REG15/',
  },
];

// Selected-lineup PPR projections are separate from banked points and prices.
export const weekFifteenReports: MatchupNewsletter[] = [
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 15,
    sleeperMatchupId: 1,
    homeRosterId: 3,
    awayRosterId: 6,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFifteenPublishedAt,
      pickRosterId: 6,
      homeProjection: 121.07,
      awayProjection: 129.45,
      headline:
        'Alan has the trophy. Keenan has until Saturday to decide on the Eagles.',
      summary:
        'Friday Match of the Week after San Francisco–Los Angeles. Both sides are 9–5 and still on zero. Alan is defending the title. Andrew is defending his right to count the ten-team one. Shane gets the winner.',
      sections: [
        {
          title: 'Four and a bit in Week 7',
          text: 'Alan won their Week 7 meeting 138.08–133.62. The return fixture has the same two teams level on wins and separated by a single seed. Alan scored 204.88 more over the season. Andrew has had the better of the past three weeks by more than twenty a game. The last time Keenan made a final there were two fewer people trying to stop him.',
        },
        {
          title: 'The Saturday problem',
          text: 'Jacobs missed Thursday practice and Flowers was limited. Keenan has both selected, with Barkley and Smith on the bench. Philadelphia kicks off at 22:00 Irish time on Saturday. Those two alternatives disappear long before Sunday’s picks deadline. Andrew also paid $3 for Tommy Tremble after getting eighteen out of Jason Sanders and immediately sacking him.',
        },
        {
          title: 'Friday call: Alan Horgan',
          text: 'Burrow, Gibbs and Bowers were all limited Thursday. We’re taking Alan at 8/15 with all three selected, pending final team news. Chase Brown’s 21 last week and the Carolina matchup give him the edge for us. Keenan at 15/8 gets Goff opposite Gibbs on Sunday night. Shane can spend his bye hoping it goes to the last play.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Sleeper · Championship draw',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/winners_bracket',
        },
        {
          label: 'Detroit · Gibbs and Hockenson',
          url: 'https://www.detroitlions.com/team/injury-report/',
        },
        {
          label: 'Cincinnati · Burrow',
          url: 'https://www.bengals.com/team/injury-report/',
        },
        {
          label: 'Las Vegas · Bowers',
          url: 'https://www.raiders.com/team/injury-report/',
        },
        {
          label: 'Green Bay · Jacobs',
          url: 'https://www.packers.com/team/injury-report/',
        },
        {
          label: 'Baltimore · Flowers',
          url: 'https://www.baltimoreravens.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 15,
    sleeperMatchupId: 2,
    homeRosterId: 1,
    awayRosterId: 9,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFifteenPublishedAt,
      pickRosterId: 9,
      homeProjection: 116.67,
      awayProjection: 133.44,
      headline: 'The commissioner gets in. McCaffrey is already waiting.',
      summary:
        'Friday outlook after San Francisco’s 31–21 win over the Chargers. Jack leads Burns 28.20–0 in the other championship tie. Third against sixth, with Karl waiting for the winner.',
      sections: [
        {
          title: 'Jack has been here before',
          text: 'Ringrose won their Week 5 meeting 125.40–109.92. He’s since put up 159.58 and 163.44 in successive weeks and has now had 28.20 from Christian McCaffrey. Burns has all nine to come. It’s an uncomfortable start for a man who only got his seventh win last week.',
        },
        {
          title: 'Fifteen dollars for Washington',
          text: 'Jack swapped Carolina’s defence for Washington on waivers. Fannin was limited again Thursday, with Kincaid on the bench and Buffalo playing at 01:20 on Sunday in Ireland. Josh Allen starts that game for Jack. Burns has Swift and Bass in the same fixture, so there’s a fair chance both managers will have an opinion on fourth down.',
        },
        {
          title: 'Friday call: Jack Ringrose',
          text: 'We’ll take Jack at 2/5. Richardson gets Tennessee and the commissioner still has Chase, Tate and Collins to make a case for 5/2. Kelce plays in the last NFL game of the week. If it’s close by then, the man who runs the league will be up at quarter past one on Tuesday morning supervising Kansas City.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Sleeper · Championship draw',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/winners_bracket',
        },
        {
          label: 'Cleveland · Fannin',
          url: 'https://www.clevelandbrowns.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 15,
    sleeperMatchupId: 4,
    homeRosterId: 2,
    awayRosterId: 12,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFifteenPublishedAt,
      pickRosterId: 2,
      homeProjection: 124.92,
      awayProjection: 109.65,
      headline: 'Murphy’s first trip downstairs meets a man who knows the way.',
      summary:
        'Friday outlook after San Francisco–Los Angeles. Mike Evans has given Niall a 15.60–0 lead. Both finished 6–8, and Murphy’s first fixture outside the title bracket is a rematch of Week 4.',
      sections: [
        {
          title: 'The welcome committee',
          text: 'Murray went from champion in 2024 to the 50 Challenge in 2025. He’s reasonably well qualified to explain how quickly these things happen. Murphy won their first meeting 137.00–105.08 and arrives on three straight wins. He scored 140.04 last week despite getting 4.54 from Kirk Cousins, who keeps his place ahead of Prescott at the Friday check.',
        },
        {
          title: 'The new quarterback',
          text: 'Niall picked up Matthew Stafford for free on Wednesday and has him in against Dallas. Evans’ Thursday points count in full. Cook goes for Murphy in the Buffalo game before the ballot closes. Hockenson returned to limited work Thursday and Hutchinson was limited too, so both need another look before Sunday.',
        },
        {
          title: 'Friday call: Niall Murray',
          text: 'The form argument belongs to Murphy at 6/4. We’ll take Murray at 4/6 for the banked points, Stafford and the luxury of keeping Kenneth Walker for Monday night. Last Friday Niall had eight empty spaces around Walker. This week he has kindly let us see the entire team before we pick him.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Sleeper · Consolation draw',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/losers_bracket',
        },
        {
          label: 'Detroit · Gibbs and Hockenson',
          url: 'https://www.detroitlions.com/team/injury-report/',
        },
        {
          label: 'Houston · Hutchinson',
          url: 'https://www.houstontexans.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 15,
    sleeperMatchupId: 5,
    homeRosterId: 7,
    awayRosterId: 11,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFifteenPublishedAt,
      pickRosterId: 7,
      homeProjection: 128.4,
      awayProjection: 106.4,
      headline: 'Joe finally gets a rematch with the man who beat him by 0.62.',
      summary:
        'Friday outlook after San Francisco–Los Angeles. Purdy’s 22.58 against Hampton’s 8.60 puts Joe 13.98 ahead of Dave. Both finished 6–8. Joe has had five weeks to think about what that 0.62 cost him.',
      sections: [
        {
          title: 'Six tenths and change',
          text: 'Sharpe beat Ennis 100.82–100.20. Reverse that result and Joe finishes 7–7 with 25.76 more season points than Burns. Instead, here he is playing Dave again for a considerably smaller prize. The man who spent three years getting slagged for finishing fourth would have taken sixth off your hands.',
        },
        {
          title: 'The early game matters',
          text: 'Joe has Seattle’s defence and Zach Charbonnet selected for Saturday night in Philadelphia. The Seahawks list Charbonnet as questionable. Last week’s 22.70 pickup Raheim Sanders is on the bench, with Skattebo in the side. Dave has the Eagles defence opposite them and Jordan Love coming off 29.28. A repeat would make the weekend a fair bit more interesting.',
        },
        {
          title: 'Friday call: Joe Ennis',
          text: 'Joe at 1/3, Dave at 3/1. Golden has 51 points across two games and Purdy has already done his bit. Sharpe still has Rice and Justin Tucker for Monday night. If Joe leaves him needing less than a point again he deserves whatever comes next.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Sleeper · Consolation draw',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/losers_bracket',
        },
        {
          label: 'Seattle · Charbonnet',
          url: 'https://www.seahawks.com/team/injury-report/',
        },
      ],
    },
  },
];
