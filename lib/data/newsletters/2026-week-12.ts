import type { MatchupNewsletter } from '../matchup-newsletters';

// Commissioner-requested Friday refresh after the four early NFL games.
// Original Thursday reports are retained in docs/research/2026-week-12-thursday-previews.json.
export const weekTwelvePublishedAt = '2026-11-27T09:34:37.343Z';

export const weekTwelveReviewPublishedAt = '2026-12-01T09:53:42.194Z';

export const weekTwelveReports: MatchupNewsletter[] = [
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 12,
    sleeperMatchupId: 1,
    homeRosterId: 11,
    awayRosterId: 12,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: '2026-11-27T09:34:37.343Z',
      pickRosterId: 12,
      homeProjection: 99.41,
      awayProjection: 117.31,
      headline: 'Dave has brought leftovers to a proper dinner.',
      summary:
        'Friday Thanksgiving update: Murphy leads 45.04–26.42 after Prescott and Cook delivered. Sharpe has already used four starters. Dave’s 5–6 record still has him in the playoff queue, but his plate is looking distinctly underfilled.',
      sections: [
        {
          title: 'The first helping',
          text: 'Prescott supplied 25.54 and Cook added 19.50. Murphy has an 18.62-point lead with seven starters still to play, against Dave’s five. Rice returned 3.90 and Dallas three, leaving Sharpe dependent on the weekend after Love and Mumpfield’s Wednesday contributions. Last week he beat Joe by 0.62. This week he may need to ask whether that service comes with free refills.',
        },
        {
          title: 'What is left in the kitchen',
          text: 'London, Judkins, Etienne and Hockenson give Murphy several ways to extend the lead. Meyers remains Questionable in Friday morning’s Sleeper feed. Dave needs Hampton, Mason and Warren to beat their estimates, with McMillan’s Questionable tag complicating Monday. Godwin is on his bench as another Monday option. The lineup check matters more than another argument about how Dave keeps surviving with fewer season points than everyone around him.',
        },
        {
          title: 'Friday call: Aidan Murphy',
          text: 'Still Murphy. The Friday odds refresh makes Murphy 1/10 and Sharpe 9/1, with the holiday scores banked. Aidan is 3–8 and can hardly afford to waste this start. Sharpe has made a habit of turning low totals into wins, but asking five remaining players to cover this much dinner is ambitious even by his standards.',
        },
      ],
      sources: [
        {
          label: 'Sleeper · Friday scores and selected lineups',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Friday rosters and available cover',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
      ],
      previousCall: {
        publishedAt: '2026-11-26T10:42:58.327Z',
        pickRosterId: 12,
      },
    },
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekTwelveReviewPublishedAt,
      headline: 'Murphy remembers how to win. Dave remembers how to score 95.',
      summary:
        'Aidan ends four straight defeats with a 134.64–95.32 win. Sharpe drops out of the group chasing sixth on equal wins, while Murphy puts a little distance between himself and the punishment argument.',
      sections: [
        {
          title: 'The regulars finally turn up together',
          text: 'Prescott and Cook supplied 45.04 before the weekend, and Murphy found enough help to make that start count. Hockenson’s 18.30 and Minnesota’s 18 were particularly welcome after last week’s 95.50. Six offensive starters reached double figures. This looked much more like the team with five consecutive playoff appearances, although the old attendance record does not count towards this year’s qualification.',
        },
        {
          title: 'Dave’s quarterback appeal changes very little',
          text: 'Love returned 8.62 while Ward scored 24.42 on the bench. That 15.80-point hindsight improvement would still leave Dave 23.52 short. Hampton’s 19.90 kept the running backs respectable, but Rice’s 3.90 offered little help. Sharpe is 5–7 with a league-low 1,139.24 season points. The playoff application remains open; the supporting documents remain unusually thin.',
        },
        {
          title: 'The Friday call: Aidan Murphy — correct',
          text: 'We backed Murphy and his early cushion held. He reaches 4–8, one win above Hugo and Tommy, with two regular-season games left. Dave gets Burns next, a direct chance to erase the one-win gap to sixth. Murphy gets Shane, fresh from 183.04. Aidan has escaped one difficult conversation and been handed a considerably louder one.',
        },
      ],
      sources: [
        {
          label:
            'Sleeper · completed Week 12 scores and recorded player points',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Tuesday records, rosters and availability tags',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
        {
          label: 'Sleeper · Week 13 fixtures',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/13',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 12,
    sleeperMatchupId: 2,
    homeRosterId: 1,
    awayRosterId: 7,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: '2026-11-27T09:34:37.343Z',
      pickRosterId: 1,
      homeProjection: 120.6,
      awayProjection: 131.56,
      headline: 'Burns gets seconds. Joe checks the kitchen.',
      summary:
        'Friday Thanksgiving update: Burns leads Joe 67.80–40.90 in the fight around sixth. Swift’s 29.20 and Bass’ eleven have improved the commissioner’s position; Purdy’s ankle still leaves Ennis with an awkward Sunday question.',
      sections: [
        {
          title: 'A seat worth fighting over',
          text: 'Both began 5–6, with Joe ahead by 21.14 season points. Burns now has a 26.90-point lead, although Joe has six starters left to his five. Swift did the heavy lifting, with Kyren, Kelce and Bass also on the board. St. Brown and LaPorta gave Joe a combined 36.00 after Golden’s 4.90. Ennis put up a respectable start and still spent the evening watching Burns go back for seconds.',
        },
        {
          title: 'The quarterback check',
          text: 'Purdy missed Thursday practice as well as Wednesday and remains Questionable in the Friday Sleeper snapshot. Hurts is still on Joe’s IR, so there is no healthy quarterback alternative on that roster at this check. Skattebo, Gordon and Nabers give Joe plenty of remaining upside. Burns has Shough selected, with Chase and Collins to come; Nix is on his bench ahead of Friday’s game. Any change there needs to happen before Denver kicks off.',
        },
        {
          title: 'Friday call: Emmet Burns',
          text: 'Burns stays the call. The Friday odds refresh makes Burns 4/11 and Joe 11/4. Three regular-season games remain, and neither manager can clinch here. A win would move one a full game ahead of the other. Six years of perfect playoff attendance is still an excellent dinner-party fact. Burns would prefer not to spend December explaining the word “previously”.',
        },
      ],
      sources: [
        {
          label: 'Sleeper · Friday scores and selected lineups',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Friday rosters and available cover',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
        {
          label: 'Thursday update · Purdy misses a second practice',
          url: 'https://www.sportsnet.ca/nfl/article/49ers-purdy-misses-practice-for-second-straight-day-sundays-status-in-question/',
        },
      ],
      previousCall: {
        publishedAt: '2026-11-26T10:42:58.327Z',
        pickRosterId: 1,
      },
    },
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekTwelveReviewPublishedAt,
      headline:
        'Burns takes sixth. Joe’s fourth-place booking needs a deposit.',
      summary:
        'The Match of the Week goes to Burns, 141.22–109.72. Two straight wins put the commissioner alone at 6–6, one win clear of Joe, Niall and Dave with two regular-season games remaining.',
      sections: [
        {
          title: 'Tate makes the starting lineup count',
          text: 'Swift’s 29.20 gave Burns the early advantage, but Tate’s 22.10 and Washington’s 20 made it stick. The receiver who featured in the commissioner’s Week 4 bench inquiry was firmly on the pitch this time. Burns still reached 141.22 despite Chase returning 2.50. McCarthy’s 12.62 also beat the 1.46 Nix left on his bench; the weekend quarterback shopping ended with a usable receipt.',
        },
        {
          title: 'Joe finds cover, then runs out of help',
          text: 'Sunday pickup Geno Smith supplied 13.52 with Purdy out. St. Brown’s 21.60 and Gordon’s 18.30 kept Joe competitive, but Golden returned 4.90. Egbuka scored 20.40 on the bench; that single hindsight swap still leaves a 16-point defeat. This was Joe’s second consecutive loss, and the points tiebreaker he held over Burns has gone too: the commissioner now leads him by 10.36.',
        },
        {
          title: 'The Friday call: Emmet Burns — correct',
          text: 'We kept Burns after Thanksgiving and he won by 31.50. The fixture deserved its billing for the playoff consequences, even if the finish lacked suspense. Burns faces Sharpe next; Joe gets an 8–4 Keenan. Fourth place has been Joe’s familiar address, but the next fortnight is about getting through the front door of the playoffs at all.',
        },
      ],
      sources: [
        {
          label:
            'Sleeper · completed Week 12 scores and recorded player points',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Tuesday records, rosters and availability tags',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
        {
          label: 'Sleeper · completed Week 12 moves',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/12',
        },
        {
          label: 'Sleeper · Week 13 fixtures',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/13',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 12,
    sleeperMatchupId: 3,
    homeRosterId: 6,
    awayRosterId: 10,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: '2026-11-27T09:34:37.343Z',
      pickRosterId: 6,
      homeProjection: 132.81,
      awayProjection: 132.69,
      headline: 'Gibbs takes the whole serving dish.',
      summary:
        'Friday Thanksgiving update: Alan leads Shane 55.70–40.40 after Gibbs scored 48.20. Both are 8–3. Thursday’s call was Shane; the champion’s running back has supplied a fairly persuasive request for a rewrite.',
      sections: [
        {
          title: 'The head of the table moves',
          text: 'Gibbs alone outscored Shane’s three completed starters. Burden added 7.50, while Lamb, Bates and the Rams defence supplied Marmion’s 40.40. Alan leads by 15.30 with seven starters remaining to Shane’s six. The champion has won five straight and now has a meaningful cushion. Horgan did not need help introducing his title into conversations, but Gibbs appears determined to provide some anyway.',
        },
        {
          title: 'Friday still has a say',
          text: 'Lutz goes for Alan in Denver–Pittsburgh; Warren is selected for Shane. Burrow and Brown remain Alan’s main Sunday engine, with Bowers still Questionable in the morning feed. Shane retains Stroud, Kittle and Smith-Njigba, whose Questionable tag also needs checking. His last three weekly totals exceeded 143, so writing him off would be careless. Karl is also 8–3 and will be following this fixture with all the affection of a man hoping both dinners catch fire.',
        },
        {
          title: 'Friday call: Alan Horgan',
          text: 'Changing from Shane to Alan, with the Thanksgiving scoring explicitly known. Gibbs’ return and Alan’s extra remaining starter outweigh the recent-form argument that favoured Marmion yesterday. The Friday odds refresh now shows Alan at 8/15 and Shane at 15/8. The original Thursday call stays in the report history.',
        },
      ],
      sources: [
        {
          label: 'Sleeper · Friday scores and selected lineups',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Friday rosters and available cover',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
      ],
      previousCall: {
        publishedAt: '2026-11-26T10:42:58.327Z',
        pickRosterId: 10,
      },
    },
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekTwelveReviewPublishedAt,
      headline: 'Shane sends Alan the bill for changing our mind.',
      summary:
        'Marmion beats the reigning champion 183.04–123.34. Hubbard and Coker supplied 72.20 on Monday night, turning the meeting of the leaders into the week’s highest score and a rather expensive Friday prediction.',
      sections: [
        {
          title: 'Monday belongs to Carolina and Shane',
          text: 'Hubbard’s 44.00 and Coker’s 28.20 finished the job. Carolina’s own report records 198 rushing yards and three touchdowns for Hubbard, with Coker catching six passes for 162 yards and a score in the 38–20 win. Smith-Njigba had already added 26.80 and Lamb 20.40. Shane did all this with Nacua and Jackson still on IR. The manager once associated with forgetting a lineup is now making everyone else wish he would.',
        },
        {
          title: 'Gibbs cannot carry every room in the house',
          text: 'Gibbs’ 48.20 was the highest individual starting score in MAC 12, and Rodriguez added 21.80. Alan still lost by 59.70. Brown and Waller combined for 6.40, leaving too much work to too few players. Five straight wins end here. Horgan remains 8–4 and second on season points, but Karl’s ninth win pushes him out of the two bye positions.',
        },
        {
          title: 'The Friday call: Alan Horgan — wrong',
          text: 'Thursday’s Shane call was right; our Friday switch to Alan was wrong. Both remain on the record. Marmion keeps first at 9–3 and faces Murphy next. Alan gets housemate Hugo, whose win over Jack offers absolutely no prospect of a sympathetic household debrief. The champion can bring Gibbs’ score to that conversation. Hugo can bring the result.',
        },
      ],
      sources: [
        {
          label:
            'Sleeper · completed Week 12 scores and recorded player points',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Tuesday records, rosters and availability tags',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
        {
          label: 'Panthers · Hubbard and Coker lead Monday’s 38–20 win',
          url: 'https://www.panthers.com/news/rapid-reactions-panthers-get-a-big-one-in-tampa-build-huge-division-lead-nfc-south-chuba-hubbard-jalen-coker',
        },
        {
          label: 'Sleeper · Week 13 fixtures',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/13',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 12,
    sleeperMatchupId: 4,
    homeRosterId: 3,
    awayRosterId: 4,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: '2026-11-27T09:34:37.343Z',
      pickRosterId: 3,
      homeProjection: 129.14,
      awayProjection: 113.82,
      headline: 'Keenan gets the feast. Tommy gets the washing-up.',
      summary:
        'Friday Thanksgiving update: Keenan leads 105.62–3.00. DeVonta Smith’s 43.00 rescued a night that also included Barkley’s 0.70; Moore and Loveland left Tommy with three points between them. O’Brien has seven starters left, and quite a lot to explain.',
      sections: [
        {
          title: 'Smith orders for the table',
          text: 'Andrew has three starters left against Tommy’s seven, but his first six have already put him beyond 100. Smith’s 43.00, Johnson’s 19.60 and Watson’s banked 16.50 have covered for Barkley’s quiet return. Goff and Aubrey supplied the rest. Odunze’s 26.70 stayed on the bench, which means Keenan can even complain that he left points behind. Everyone else should prepare for that particular lecture.',
        },
        {
          title: 'Tommy needs an entire second dinner',
          text: 'Moore scored 3.50; Loveland finished on minus 0.50 and now carries an Out tag. Those points are banked. Deshaun Watson remains selected, with Irving, Stevenson, Tyson and Boston among the remaining players. Boston and bench option Tuten are Questionable in Friday’s feed. Seven starters can close a large gap, but Keenan still has Flowers, Okonkwo and Cleveland’s defence. Tommy’s rescue plan requires more than the opposition quietly leaving the restaurant.',
        },
        {
          title: 'Friday call: Andrew Keenan',
          text: 'Still Keenan, now 1/8 in the Friday odds refresh, with Tommy out to 8/1 after the early damage. Andrew can reach 8–4; Tommy risks 3–9 while Hugo has made a strong start elsewhere. The 2021 champion has a very current reason to be smug. The football expert may want to postpone his tactical presentation until after dessert.',
        },
      ],
      sources: [
        {
          label: 'Sleeper · Friday scores and selected lineups',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Friday rosters and available cover',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
      ],
      previousCall: {
        publishedAt: '2026-11-26T10:42:58.327Z',
        pickRosterId: 3,
      },
    },
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekTwelveReviewPublishedAt,
      headline:
        'Keenan survives 71.70 from Tommy’s backs. Shark Boy sinks anyway.',
      summary:
        'Andrew wins 141.42–126.30 for his third straight victory. Tommy’s Stevenson–Irving rescue attempt falls short, leaving him below Hugo on points at 3–9 and facing another quarterback change.',
      sections: [
        {
          title: 'Smith does the heavy lifting',
          text: 'DeVonta Smith’s 43.00 gave Andrew the biggest contribution, with Flowers adding 22.00 and Emmett Johnson another 19.60. Barkley returned only 0.70, yet Keenan posted the second-highest team score of the week. Odunze’s 26.70 stayed on the bench, which is an unusually pleasant selection complaint. The 2021 champion has won three in a row and is 8–4; the old title is finally receiving some current support.',
        },
        {
          title: 'Two running backs cannot replace an entire team',
          text: 'Stevenson’s 42.00 and Irving’s 29.70 supplied more than half of Tommy’s score. Moore, Tyson and Loveland combined for 9.80, including the tight end’s minus 0.50. It was still Tommy’s best total of the last three weeks, but the 15.12-point loss leaves him last on season points, 26.06 behind Hugo. Shark Boy has improved his swimming just as the water gets deeper.',
        },
        {
          title: 'The Friday call: Andrew Keenan — correct',
          text: 'Keenan held the huge Thanksgiving lead, although Tommy made the score respectable. Andrew gets Joe next; Tommy gets Karl. Cleveland has confirmed Deshaun Watson’s season-ending knee surgery, and Herbert remains in concussion protocol. Stafford is still rostered as cover. Keenan also needs availability checks: Christian Watson remains in protocol and Jacobs’ return depends on practice. Eight wins do not fill Sunday’s lineup by themselves.',
        },
      ],
      sources: [
        {
          label:
            'Sleeper · completed Week 12 scores and recorded player points',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Tuesday records, rosters and availability tags',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
        {
          label: 'Browns, 30 November · Deshaun Watson out for the season',
          url: 'https://www.clevelandbrowns.com/news/deshaun-watson-to-undergo-season-ending-surgery-to-repair-fracture-and-lateral-ligaments',
        },
        {
          label:
            'NFL, 30 November · Walker, Jacobs, Watson, Herbert and Burrow updates',
          url: 'https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-monday-nov-30',
        },
        {
          label: 'Sleeper · Week 13 fixtures',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/13',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 12,
    sleeperMatchupId: 5,
    homeRosterId: 8,
    awayRosterId: 9,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: '2026-11-27T09:34:37.343Z',
      pickRosterId: 8,
      homeProjection: 121.85,
      awayProjection: 125.12,
      headline: 'Hugo gets a feast. Allen sends Jack the bill.',
      summary:
        'Friday Thanksgiving update: Hugo leads Jack 62.00–17.54. Caleb and Javonte combined for 58.60, while Allen returned 3.54. Thursday’s call was Jack. The man at the bottom has since made a rather convincing entrance.',
      sections: [
        {
          title: 'The Williams service',
          text: 'Caleb scored 25.30 and Javonte 33.30 to add to Kraft’s 3.40. Hugo has six starters left against Jack’s seven, but a 44.46-point cushion makes that a much happier calculation. Jameson Williams supplied Ringrose’s other fourteen. Buffalo won its game; Allen’s fantasy manager got a very different evening. Jack is discovering that a successful Thanksgiving for the Bills does not automatically entitle him to one.',
        },
        {
          title: 'There is still a weekend to play',
          text: 'Denver’s defence goes for Hugo on Friday before Taylor, Higgins, Concepcion, McConkey and Little finish his lineup. Jack still has McCaffrey, Jefferson, Henry and Pollard, so the quality to answer is there. Henry remains Questionable in the morning feed; Fannin is selected at tight end after Kincaid’s 3.30 stayed on the bench. Hugo is 2–9 and needs a win to turn improving scores into actual relief. Tommy’s early deficit makes this a particularly good time to start.',
        },
        {
          title: 'Friday call: Hugo Walsh',
          text: 'Changing from Jack to Hugo with all four early NFL games completed. The cushion is large enough to favour Walsh, despite Ringrose’s remaining stars and extra starter. The Friday odds refresh makes Hugo 2/7 and Jack 10/3. Both managers know what a league forfeit feels like. One of them has just found a reason to let somebody else rehearse for it.',
        },
      ],
      sources: [
        {
          label: 'Sleeper · Friday scores and selected lineups',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Friday rosters and available cover',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
      ],
      previousCall: {
        publishedAt: '2026-11-26T10:42:58.327Z',
        pickRosterId: 9,
      },
    },
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekTwelveReviewPublishedAt,
      headline: 'Hugo beats Jack and hands Tommy the guitar case.',
      summary:
        'Walsh wins 139.90–110.74 to end four straight defeats. He remains 3–9 but climbs above Tommy on season points, while Jack’s second consecutive loss leaves him fifth at 7–5.',
      sections: [
        {
          title: 'The backfield finally buys a win',
          text: 'Javonte Williams and Taylor combined for 66.20, giving Hugo enough to survive quieter returns from McConkey and Kraft. Caleb Williams added 25.30 while Mahomes scored 7.16 on the bench. That decision bought 18.14 points, and Hugo won by 29.16. The team that kept finding increasingly irritating ways to lose has finally supplied a result to go with the explanation.',
        },
        {
          title: 'Jack’s stars stay within polite limits',
          text: 'Allen’s 3.54 left Ringrose needing a rescue. McCaffrey supplied 19.10, but Henry returned 9.60 and nobody in Jack’s lineup reached 20. Jefferson, Pollard and Jameson Williams were useful without changing the argument. Two defeats have followed the 172.04 explosion. The inaugural champion still has seven wins and a deep roster, but neither item scored anything extra against the team that started the week last.',
        },
        {
          title: 'The Friday call: Hugo Walsh — correct',
          text: 'We changed from Jack on Thursday to Hugo after Thanksgiving’s 44.46-point lead; the refreshed call lands. Both calls stay visible. Hugo now leads Tommy by 26.06 season points, with Murphy one win above them. The punishment belongs to last in the regular season, so these final two weeks matter. Hugo gets housemate Alan next; Jack gets Niall. Walsh has earned one week without a Grafton Street soundcheck.',
        },
      ],
      sources: [
        {
          label:
            'Sleeper · completed Week 12 scores and recorded player points',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Tuesday records, rosters and availability tags',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
        {
          label: 'Sleeper · Week 13 fixtures',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/13',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 12,
    sleeperMatchupId: 6,
    homeRosterId: 2,
    awayRosterId: 5,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: '2026-11-27T09:34:37.343Z',
      pickRosterId: 5,
      homeProjection: 121.98,
      awayProjection: 130.91,
      headline: 'Karl has eaten. Niall is still reading the menu.',
      summary:
        'Friday Thanksgiving update: Karl leads Niall 40.20–0.00 after Corum’s 28.50 and Pickens’ 11.70. Murray has all nine starters left, so the zero is a start time rather than a performance review. The matchup is still uncomfortable.',
      sections: [
        {
          title: 'A proper head start',
          text: 'Karl’s two completed players have given him a useful cushion without exhausting the strongest part of his lineup. Daniels, Bijan and McBride remain, along with Coleman and Wilson. Moroney is 8–3 alongside Alan and Shane, whose meeting gives this fixture extra value. He has already been served forty points. Niall would probably have preferred the waiter to lose that order.',
        },
        {
          title: 'Murray’s checks come on Sunday',
          text: 'Lawrence and Olave lead Niall’s response, with Hall and Dowdle selected at running back. Parker Washington, Likely and Evans all carry Questionable tags in the Friday morning feed. Walker did not play Thursday and remains on the bench. There is no need to invent a crisis from a zero before any starter has played, but an entire Sunday lineup still needs to be available. Murray’s other problem is that Karl has seven players left too.',
        },
        {
          title: 'Friday call: Karl Moroney',
          text: 'Still Karl, now 4/11 in the Friday odds refresh alongside Niall’s 11/4. Niall is 5–6, level on wins with Joe, Burns and Sharpe; the Burns–Joe meeting guarantees someone around that cut line a difficult weekend unless they tie. Murray needs to exploit it. Karl is trying to make sure his biggest Sunday problem is deciding which of Alan and Shane he would prefer to annoy next.',
        },
      ],
      sources: [
        {
          label: 'Sleeper · Friday scores and selected lineups',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Friday rosters and available cover',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
      ],
      previousCall: {
        publishedAt: '2026-11-26T10:42:58.327Z',
        pickRosterId: 5,
      },
    },
    review: {
      version: 1,
      editorial: true,
      publishedAt: weekTwelveReviewPublishedAt,
      headline: 'Karl wins by 64.28. The schedule complaint takes a week off.',
      summary:
        'Moroney beats Murray 126.90–62.62 and reaches 9–3. Niall posts the weekly low, falls one win behind sixth and needs a recovery against Jack with two regular-season fixtures left.',
      sections: [
        {
          title: 'The running backs remove the suspense',
          text: 'Corum’s 28.50 and Bijan’s 26.30 gave Karl 54.80 between them, with Coleman contributing another 15.20. McBride added 18.70. Daniels returned 7.10 and Tampa Bay’s defence finished on minus one, but Moroney still won by the week’s widest margin. Three straight wins put him alongside Shane on nine. A schedule that hands you 62.62 is difficult to cross-examine convincingly.',
        },
        {
          title: 'Olave and Lawrence look around for assistance',
          text: 'Olave’s 19.90 and Lawrence’s 16.42 supplied 36.32 of Niall’s total. Hall and Dowdle combined for 8.70; Sunday pickup Brian Thomas Jr. returned 1.70. Murray has fallen from 129.98 to 97.04 to 62.62 over three weeks. Shrader’s 12 on the bench against McLaughlin’s two would barely dent this margin. There is no single clever substitution hiding a competitive team total here.',
        },
        {
          title: 'The Friday call: Karl Moroney — correct',
          text: 'We kept Karl after his early lead, and Niall never made the final score close. Moroney faces Tommy next with a first-round bye to pursue. Murray gets Jack at 5–7. Walker practised fully Monday, which offers hope after another absence, although it is not a final game designation. Niall needs the reinforcement: Burns has moved a win ahead, while Joe leads him by 70.37 season points.',
        },
      ],
      sources: [
        {
          label:
            'Sleeper · completed Week 12 scores and recorded player points',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/12',
        },
        {
          label: 'Sleeper · Tuesday records, rosters and availability tags',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
        },
        {
          label: 'Sleeper · completed Week 12 moves',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/12',
        },
        {
          label:
            'NFL, 30 November · Walker, Jacobs, Watson, Herbert and Burrow updates',
          url: 'https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-monday-nov-30',
        },
        {
          label: 'Sleeper · Week 13 fixtures',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/13',
        },
      ],
    },
  },
];
