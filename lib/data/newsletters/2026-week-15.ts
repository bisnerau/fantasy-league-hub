import type { MatchupNewsletter } from '../matchup-newsletters';

export const weekFifteenPublishedAt = '2026-12-18T14:52:25Z';

export const weekFifteenReviewPublishedAt = '2026-12-23T15:41:40Z';

const reviewSources = [
  {
    label: 'Sleeper · Week 15 scores and benches',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/15',
  },
  {
    label: 'Sleeper · Week 15 moves',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/15',
  },
  {
    label: 'Sleeper · Week 16 moves',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/16',
  },
  {
    label: 'Sleeper · Championship bracket',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/winners_bracket',
  },
  {
    label: 'Sleeper · Toilet Bowl',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/losers_bracket',
  },
  {
    label: 'Sleeper · How the Toilet Bowl works',
    url: 'https://support.sleeper.com/en/articles/2203534-consolation-bracket-vs-toilet-bowl',
  },
];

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
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekFifteenReviewPublishedAt,
      headline:
        'Keenan got 17 out of Tommy Tremble. Alan got 20 out of his tight end.',
      summary:
        'The champion beats Andrew 142.48–117.78. Keenan spent $3 on one of the best pickups of the round and still lost ground in the very position he’d fixed.',
      sections: [
        {
          title: 'The Saturday decision',
          text: 'We made a great fuss about Andrew having to decide on the Eagles. He left both on the bench. Saquon Barkley scored 7.60 and DeVonta Smith got 19.90. Even the kindest bit of hindsight, Smith in for Flowers, only buys him 9.50 of the 24.70 he needed to get level.',
        },
        {
          title: 'The dearer option',
          text: 'Tremble’s seventeen came within half a point of Josh Jacobs. Across the way Brock Bowers had twenty, Luther Burden added 21.20 and Jahmyr Gibbs got 30.20. Alan went from bottom scorer in Week 14 to a position where he could leave Jordan Addison’s 23.60 sitting on the bench without having to explain himself.',
        },
        {
          title: 'The Friday call: Alan Horgan — correct',
          text: 'We fancied Chase Brown against Carolina. Brown gave us 11.10 and Gibbs did most of the convincing. Jared Goff’s 6.58 left Andrew with a fifth-place game against Burns. Horgan has beaten Keenan twice this year. He now needs to beat a man who’s done exactly that to him.',
        },
      ],
      sources: reviewSources,
    },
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
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekFifteenReviewPublishedAt,
      headline: 'Jack could have left Allen and his defence at home.',
      summary:
        'Ringrose wins 159.54–109.70. Take away Josh Allen’s 32.54 and Washington’s twelve and Jack still beats the commissioner by 5.30.',
      sections: [
        {
          title: 'Some prospect of a comeback',
          text: 'Ja’Marr Chase gave Burns 27.10. That very nearly paid off the 28.20 Christian McCaffrey had put on the tab before we wrote the preview. The trouble was finding somebody to cover Allen. Anthony Richardson and D’Andre Swift had 32.90 between them. That left Burns a man down for the sake of 0.36.',
        },
        {
          title: 'The $15 defence',
          text: 'Jack paid fifteen for Washington, got twelve points and had seventeen sitting there for him from Detroit. He also left Khalil Shakir’s 25 on the bench. There’s a lovely comfort in being able to get two decisions wrong and still lead the entire league in scoring.',
        },
        {
          title: 'The Friday call: Jack Ringrose — correct',
          text: 'We thought Travis Kelce might keep the commissioner up for the last game. He’d have needed 61.04 just to draw level once you count everything else. Kelce supplied 11.20. Burns gets his seventh straight playoff appearance in the record book and Keenan for Christmas.',
        },
      ],
      sources: reviewSources,
    },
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
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekFifteenReviewPublishedAt,
      headline: 'Niall finally clears a hundred and gives Stafford his notice.',
      summary:
        'Murray beats Murphy 107.00–79.58. Matthew Stafford got fifteen on his first outing for Niall. By Wednesday lunchtime he’d been replaced twice over.',
      sections: [
        {
          title: 'An improvement at quarterback',
          text: 'We wondered how long Kirk Cousins could keep the job after his 4.54 the previous week. He scored 18.78, more than anybody else in Murphy’s side. Drake London and Jakobi Meyers had both cleared 23 against Hugo. Between them this time they scored zero.',
        },
        {
          title: 'Walker earns his place',
          text: 'A fortnight ago Kenneth Walker was the only name on Murray’s Friday team sheet. His 24.80 here went a long way towards ending a run of four scores below a hundred. Mike Evans had already given Niall 15.60 on Thursday and Chris Olave chipped in with 19.40.',
        },
        {
          title: 'The Friday call: Niall Murray — correct',
          text: 'Dak Prescott’s 28.04 off the bench would have improved Murphy by 9.26. He’d still have lost by 18.16. Aidan goes on to play Tommy in the Toilet Bowl. Murray gets Dave for seventh and has picked up J.J. McCarthy and Spencer Rattler to watch Trevor Lawrence from the bench.',
        },
      ],
      sources: reviewSources,
    },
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
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekFifteenReviewPublishedAt,
      headline:
        'Dave beats Joe again. This time you can put the calculator away.',
      summary:
        'Sharpe follows up his 0.62 win with a 125.90–101.98 hiding. At 3/1 he was the only underdog to win a game this week. We’d taken Joe at 1/3.',
      sections: [
        {
          title: 'The 13.98 head start',
          text: 'Purdy and Hampton had left Joe almost fourteen clear on Friday. Tetairoa McMillan scored 34.10 for Dave, the best individual return from any starter in the four ties. Joe’s three starting receivers combined for 36.20.',
        },
        {
          title: 'One more free transfer',
          text: 'On Friday evening Dave dropped Philadelphia for the Giants. Twelve points there and 16.90 from Konata Mumpfield meant Sharpe could afford to get 2.70 out of Rashee Rice. Jordan Love followed his 29.28 against Shane with 27.30 against Joe.',
        },
        {
          title: 'The Friday call: Joe Ennis — wrong',
          text: 'We put our faith in Matthew Golden after 51 points in two games. We got 8.40. Joe has now lost twice to the lowest scorer in the regular season. Dave plays for seventh and Ennis has to beat Hugo to keep out of the Toilet Bowl final.',
        },
      ],
      sources: reviewSources,
    },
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
