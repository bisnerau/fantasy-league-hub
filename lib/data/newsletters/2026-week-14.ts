import type { MatchupNewsletter } from '../matchup-newsletters';

export const weekFourteenPublishedAt = '2026-12-11T09:21:30Z';

const sleeperSources = [
  {
    label: 'Sleeper · Friday Week 14 selected lineups and Thursday points',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/14',
  },
  {
    label: 'Sleeper · current records, rosters and availability tags',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
  },
  {
    label: 'Sleeper · Wednesday waivers recorded in the Week 13 feed',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/13',
  },
  {
    label: 'Sleeper · later Week 14 moves',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/14',
  },
];

// Friday outlooks after Minnesota–New England. Selected-lineup PPR estimates
// remain separate from banked points and the best-lineup custom-scoring prices.
export const weekFourteenReports: MatchupNewsletter[] = [
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 14,
    sleeperMatchupId: 1,
    homeRosterId: 10,
    awayRosterId: 11,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFourteenPublishedAt,
      pickRosterId: 10,
      homeProjection: 124.67,
      awayProjection: 105.87,
      headline: 'Dave has beaten Burns. Now he needs Shane and a favour.',
      summary:
        'Friday outlook after Minnesota–New England: Mason has put Sharpe 11.00–0 ahead. Dave is 6–7 and chasing the final playoff place; Shane is 9–4 and still chasing a bye. One of them will be checking Burns’ score all Sunday.',
      sections: [
        {
          title: 'The quiet man gets another big assignment',
          text: 'Sharpe beat Burns by 9.38 last week and now gets the league’s leading season scorer. Mason’s eleven is a useful start, with Love, Hampton, McMillan and Rice still to come. Tyler Warren is selected at tight end; Pitts is on the bench. Rice practised fully Thursday. Dave’s 258.10-point deficit to Burns makes winning while the commissioner loses his practical route to sixth. Matching Burns’ result leaves an enormous scoring gap to overturn.',
        },
        {
          title: 'Thirty-six dollars, no immediate starters',
          text: 'Shane paid $18 each for Pacheco and Pat Bryant. Both are on the bench at this check. Pacheco practised fully twice but still carries Sleeper’s IR tag, so practice participation alone is not activation. Lamb’s Dallas bye leaves Coker and Smith-Njigba in the receiver slots, with Hubbard and Stroud central to the recovery from last week’s 92.62. Shane has already booked the playoffs. He would quite like to spend the first round watching them.',
        },
        {
          title: 'Friday call: Shane Marmion',
          text: 'Shane at 2/5, with Dave 5/2. Mason’s points are included in those frozen prices. The remaining scoring depth favours Marmion, though Dave has just demonstrated that a commissioner can be beaten without reaching a hundred. Friday’s final designations are pending. Jaylen Warren’s Monday game means Shane may keep the league waiting for the answer.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Bengals–Chiefs · Rice full Thursday',
          url: 'https://www.bengals.com/team/injury-report/',
        },
        {
          label: 'Lions · Pacheco full in practice',
          url: 'https://www.detroitlions.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 14,
    sleeperMatchupId: 2,
    homeRosterId: 1,
    awayRosterId: 3,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFourteenPublishedAt,
      pickRosterId: 3,
      homeProjection: 113.08,
      awayProjection: 117.33,
      headline: 'Six years of playoff attendance meet Keenan’s winning streak.',
      summary:
        'Friday outlook after Minnesota–New England: neither side has points banked. Burns starts the final regular-season fixture in sixth at 6–7. Keenan arrives at 9–4 with four straight wins and a bye still in reach. This is Match of the Week.',
      sections: [
        {
          title: 'The commissioner completes the paperwork',
          text: 'Burns has added Richardson for nothing, Harvey for $4 and Tampa Bay’s defence for nothing. All three are now selected: Tampa Bay filled the empty defence slot between our first check and the 09:21 lineup refresh. His full selected-lineup PPR estimate is 113.08. Chase, Tate and Collins give him a credible rescue party after last week’s 90.08. Tate practised fully Thursday; Swift remained limited with a knee issue.',
        },
        {
          title: 'Keenan remembers the kicker',
          text: 'Andrew picked up Jason Sanders for $0 to cover Aubrey’s bye. Barkley practised fully Thursday, while Smith and Watson remained limited. Both receivers are selected and their final Friday designations are pending. Goff, Jeanty and Flowers complete the main case for a fifth straight win. Keenan is already in the playoffs. Being responsible for the commissioner’s final weekend of spreadsheet arithmetic would be an agreeable extra.',
        },
        {
          title: 'Friday call: Andrew Keenan',
          text: 'Keenan at 8/11 against Burns at 11/8. Burns leads Dave by 258.10 season points, so a win gives him a very strong position without making that tiebreak mathematically untouchable. A loss leaves him watching Dave, Joe, Murphy and Niall. The commissioner has always made the playoffs. This is an unusually public way to test whether that is a tradition or a rule.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Bears · Swift limited Thursday',
          url: 'https://www.chicagobears.com/team/injury-report/',
        },
        {
          label: 'Lions–Titans · Tate full Thursday',
          url: 'https://www.detroitlions.com/team/injury-report/',
        },
        {
          label: 'Packers · Watson limited Thursday',
          url: 'https://www.packers.com/team/injury-report/',
        },
        {
          label: 'Eagles · Barkley full, Smith limited',
          url: 'https://www.philadelphiaeagles.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 14,
    sleeperMatchupId: 3,
    homeRosterId: 8,
    awayRosterId: 12,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFourteenPublishedAt,
      pickRosterId: 8,
      homeProjection: 105.76,
      awayProjection: 107.06,
      headline:
        'Murphy brings half of Minnesota. Hugo brings the guitar problem.',
      summary:
        'Friday outlook after Minnesota–New England: Murphy leads 31.34–0, but four of his starters have finished. Aidan is 5–8 with a narrow route to sixth. Hugo is 3–10, level with Tommy and 25.92 season points ahead in the fight to avoid last.',
      sections: [
        {
          title: 'The Vikings delegation has gone home',
          text: 'Cousins returned 4.54, Hockenson 9.80, Reichard six and Minnesota’s defence eleven. That leaves Murphy five starters against Hugo’s nine. Cook and London carry much of the remaining upside; Meyers is selected for Monday and carries a Questionable tag. Murphy starts only 2.08 season points behind Burns. He needs his own win, defeats for Burns and Dave, and the final points tiebreak to fall his way. The route exists. It has several junctions.',
        },
        {
          title: 'Hugo spends on the running-back problem',
          text: 'Walsh paid $23 for Vaki on Wednesday and another $6 for Braelon Allen on Friday. Vaki is selected alongside Taylor; Allen is on the bench. Gibbs missed both practices, which makes the Detroit backfield worth following without guaranteeing Vaki a particular workload. Higgins returned to full practice Thursday. Caleb Williams remains Hugo’s selected quarterback with Mahomes on the bench. Final weekend designations are still pending.',
        },
        {
          title: 'Friday call: Hugo Walsh',
          text: 'Hugo at 4/7, Murphy at 7/4. The 31.34-point lead looks less comfortable once the four completed slots are accounted for. We take Walsh’s remaining volume to edge it. A Hugo win with a Tommy defeat settles last place against O’Brien; matching results sends them to season points. Neither man has earned the right to put the guitar case away yet.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Lions · Gibbs absent Wednesday and Thursday',
          url: 'https://www.detroitlions.com/team/injury-report/',
        },
        {
          label: 'Bengals · Higgins full Thursday',
          url: 'https://www.bengals.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 14,
    sleeperMatchupId: 4,
    homeRosterId: 5,
    awayRosterId: 7,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFourteenPublishedAt,
      pickRosterId: 7,
      homeProjection: 109.28,
      awayProjection: 123.08,
      headline:
        'Karl needs one more win. Joe needs a small committee of favours.',
      summary:
        'Friday outlook after Minnesota–New England: both teams remain on zero. Karl is 10–3 after five straight wins; victory secures the top seed. Joe is 5–8 after three straight defeats and needs help to reach the final playoff place.',
      sections: [
        {
          title: 'First place, temporary tight end',
          text: 'McBride and Pickens are on bye, so Karl has selected new arrival Gesicki and Keenan Allen. Cleveland’s defence cost $11 and goes straight in. Daniels improved from limited to full practice Thursday, a useful development for a manager trying to finish the job himself. Bijan, Corum and Coleman provide the running-back core. Aaron Jones’ 9.70 is already stranded on the bench and is excluded from the price model’s remaining options.',
        },
        {
          title: 'Joe buys the tight-end aisle',
          text: 'Higbee for $2, Schultz for $4 and Strange for $6: three Wednesday claims, all behind selected starter LaPorta. Twelve dollars of reassurance will not fix everything. Gordon missed Thursday with an ankle issue and Golden remained limited; Nabers also carries Sleeper’s Questionable tag. Joe needs to follow the final reports. Purdy, Charbonnet and St. Brown give him enough scoring potential to make the leader uncomfortable if the lineup holds.',
        },
        {
          title: 'Friday call: Joe Ennis',
          text: 'Joe at 8/15, Karl at 15/8. The roster-based prices favour Ennis despite the very different recent records; Questionable players remain eligible in that model. This call needs the availability checks to cooperate. A win alone is not enough for Joe: Burns and Dave must both lose, then season points decide the teams tied on six wins. He starts 17.68 points ahead of Burns. Karl can remove himself from all this by winning.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Commanders · Daniels full Thursday',
          url: 'https://www.commanders.com/team/injury-report/',
        },
        {
          label: 'Bears–Dolphins · Gordon absent Thursday',
          url: 'https://www.chicagobears.com/team/injury-report/',
        },
        {
          label: 'Packers · Golden limited Thursday',
          url: 'https://www.packers.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 14,
    sleeperMatchupId: 5,
    homeRosterId: 2,
    awayRosterId: 6,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFourteenPublishedAt,
      pickRosterId: 6,
      homeProjection: 22.93,
      awayProjection: 122.49,
      headline:
        'Niall has selected Walker. The other eight places are available.',
      summary:
        'Friday outlook after Minnesota–New England: Addison has given Alan a 10.00–0 lead. Alan is 9–4 and chasing a bye; Niall is 5–8 with eight empty starting slots at the morning check. His 09:21 selected-lineup estimate of 22.93 counts only Walker, not a full-team forecast.',
      sections: [
        {
          title: 'An incomplete team sheet, not an empty roster',
          text: 'Lawrence, Hall, Olave, Likely and the rest of Niall’s cover are on the bench. There is time to set a team; the snapshot cannot tell us why it is unfinished. The price model uses the best eligible rostered lineup and makes this close, rather than treating those eight blanks as a realistic final score. Evans missed Thursday practice with an Achilles issue. Murray needs his own win, losses for Burns and Dave, and a points turnaround: he begins 90.94 behind Burns.',
        },
        {
          title: 'The champion waits on Gibbs',
          text: 'Gibbs missed Wednesday and Thursday with an ankle issue. Bowers remained limited, while Burrow returned to full participation. All three are selected; final Friday designations are pending. Alan’s $5 Las Vegas defence is also in, with Addison’s ten already banked. The champion has the playoff place secured, but Gibbs’ status could change the outlook of this fixture considerably. A bye would be a useful reward for surviving the week’s injury report.',
        },
        {
          title: 'Friday call: Alan Horgan',
          text: 'Alan at 10/11, Niall at 11/10: the closest price of the week once rostered cover is counted. We give Horgan the narrow call, with Gibbs the major unresolved condition. Neither the partial 22.93 estimate nor the current ten-point lead justifies treating this as a walkover. Niall’s next contribution should be eight names on a team sheet.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: '49ers · Evans absent Thursday',
          url: 'https://www.49ers.com/team/injury-report/',
        },
        {
          label: 'Lions · Gibbs absent Thursday',
          url: 'https://www.detroitlions.com/team/injury-report/',
        },
        {
          label: 'Raiders · Bowers limited Thursday',
          url: 'https://www.raiders.com/team/injury-report/',
        },
        {
          label: 'Bengals · Burrow full Thursday',
          url: 'https://www.bengals.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 14,
    sleeperMatchupId: 6,
    homeRosterId: 4,
    awayRosterId: 9,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekFourteenPublishedAt,
      pickRosterId: 9,
      homeProjection: 109.12,
      awayProjection: 123.67,
      headline: 'Tommy changes quarterback. The guitar keeps its appointment.',
      summary:
        'Friday outlook after Minnesota–New England: Jack leads 15.30–7.50 after Jefferson and Stevenson played. Ringrose is safely in the playoffs at 8–5. Tommy is 3–10, has lost four straight and starts 25.92 season points behind Hugo.',
      sections: [
        {
          title: 'Free quarterback, expensive consequences',
          text: 'Tommy picked up Mendoza and Dicker for $0 each and has selected both. Otton is the new starting tight end, with Loveland tagged Out in Sleeper after missing both practices. Irving, Moore and Monangai need to help make up for Stevenson’s 7.50. O’Brien has enough moving parts to improve his position, but the final regular-season Sunday is an awkward time to be introducing everyone.',
        },
        {
          title: 'Jack gets a head start',
          text: 'Jefferson’s 15.30 leaves Jack 7.80 ahead with eight starters each still to play. Allen, McCaffrey and Pollard supply the main threat; Fannin carries a Questionable tag and Kincaid is available on the bench. Pollard’s Thursday absence was listed as rest, rather than a new injury. Final Friday designations are pending. Jack already has his playoff place, with final seeding still to resolve. Making Tommy spend Sunday watching two scoreboards is an additional incentive.',
        },
        {
          title: 'Friday call: Jack Ringrose',
          text: 'Jack at 2/5 against Tommy at 5/2. We back Ringrose’s remaining core and the banked advantage. If Tommy wins while Hugo loses, he escapes last place on record. If their results match, he must erase the 25.92 season-points deficit; if Tommy loses and Hugo wins, it is settled. There are several routes out. None begins with another quiet week.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Bears · Loveland absent both practices',
          url: 'https://www.chicagobears.com/team/injury-report/',
        },
        {
          label: 'Lions–Titans · Pollard absent for rest Thursday',
          url: 'https://www.detroitlions.com/team/injury-report/',
        },
      ],
    },
  },
];
