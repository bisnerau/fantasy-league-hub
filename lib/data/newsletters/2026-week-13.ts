import type { MatchupNewsletter } from '../matchup-newsletters';

export const weekThirteenPublishedAt = '2026-12-04T09:15:24Z';

const sleeperSources = [
  {
    label: 'Sleeper · Friday Week 13 scores and selected lineups',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/13',
  },
  {
    label: 'Sleeper · current records, rosters and availability tags',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
  },
  {
    label: 'Sleeper · Wednesday waivers recorded in the Week 12 feed',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/12',
  },
  {
    label: 'Sleeper · completed Week 13 moves',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/13',
  },
];

// Friday outlooks after Kansas City–Los Angeles. PPR estimates preserve the
// selected-lineup snapshot; completed points are discussed separately.
export const weekThirteenReports: MatchupNewsletter[] = [
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 13,
    sleeperMatchupId: 1,
    homeRosterId: 1,
    awayRosterId: 11,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekThirteenPublishedAt,
      pickRosterId: 1,
      homeProjection: 121.45,
      awayProjection: 106.79,
      headline: 'Dave spends $53 to ask the commissioner a difficult question.',
      summary:
        'Friday outlook after Kansas City–Los Angeles: Sharpe leads Burns 15.50–8.90, with seven starters each still to play. Dave can draw level on wins with sixth place. The commissioner’s perfect playoff attendance has another inspection.',
      sections: [
        {
          title: 'The quiet man discovers the auction',
          text: 'Sharpe paid $27 for Buffalo’s defence and $26 for Pitts on Wednesday. Both are selected. For a manager whose biography largely accuses him of leaving the app unattended, that is an expensive rebuttal. Rice and Mumpfield have banked the early lead; Love, Hampton and McMillan get the chance to finish the job. Dave starts 5–7, one win behind Burns, with two fixtures left.',
        },
        {
          title: 'Kyren makes the paperwork uncomfortable',
          text: 'Williams returned 2.50 and Kelce 6.40, leaving Burns short of the Thursday start he wanted. His $4 Darnold pickup is selected, with Chase and Collins carrying much of the recovery case. Tate was limited Thursday with shoulder and neck issues; Friday’s final designation is still pending. Burns has won twice in a row, but the latest one did not purchase immunity from this weekend.',
        },
        {
          title: 'Friday call: Emmet Burns',
          text: 'A narrow Burns call with Thursday’s points known. His remaining receivers give him the edge, though Dave’s 6.60-point head start makes this the week’s closest price. A Sharpe win puts both at 6–7; Burns currently leads him by 267.48 season points. The commissioner would much prefer not to need that sentence explained at the next meeting.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Titans · Thursday practice report, Tate limited',
          url: 'https://www.tennesseetitans.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 13,
    sleeperMatchupId: 2,
    homeRosterId: 10,
    awayRosterId: 12,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekThirteenPublishedAt,
      pickRosterId: 10,
      homeProjection: 132.35,
      awayProjection: 114.58,
      headline: 'Murphy escapes Dave and walks straight into Shane.',
      summary:
        'Friday outlook after Kansas City–Los Angeles: neither side has starter points banked. Murphy ended four straight defeats last week. His reward is the league leader, fresh from 183.04 and still chasing a first-round bye.',
      sections: [
        {
          title: 'The league’s least inviting welcome back',
          text: 'Hubbard and Coker supplied 72.20 against Alan, and both stay selected alongside Smith-Njigba and Lamb. Shane is 9–3 with 1,709.98 season points, 204.94 ahead of Karl. The injuries to Jackson and Nacua have not stopped the scoring. Marmion’s historical habit of becoming everybody else’s problem has acquired a much more respectable explanation this year.',
        },
        {
          title: 'Murphy needs his running backs available',
          text: 'The 134.64 win over Sharpe gives Murphy something to build on. Cook appeared on Buffalo’s Thursday report with illness, while Etienne missed New Orleans practice for a personal matter. Final game statuses remain pending. Prescott, London and Hockenson give him routes to a competitive score, but this is an awkward week to lose either starting back. At 4–8 he is only one win above Hugo and Tommy.',
        },
        {
          title: 'Friday call: Shane Marmion',
          text: 'Shane’s receiving strength and recent form earn the call. Murphy has scored enough lately to make an upset plausible, and last week’s win finally rewarded it. He now needs to do it against the highest-scoring team in MAC 12. The annual playoff attendance boast is looking ambitious; avoiding the punishment conversation would be a useful alternative booking.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Bills · Thursday injury report, Cook illness',
          url: 'https://www.buffalobills.com/team/injury-report/',
        },
        {
          label: 'Packers–Saints · Thursday report, Etienne personal absence',
          url: 'https://www.packers.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 13,
    sleeperMatchupId: 3,
    homeRosterId: 3,
    awayRosterId: 7,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekThirteenPublishedAt,
      pickRosterId: 3,
      homeProjection: 113.46,
      awayProjection: 126.28,
      headline: 'Joe’s favourite price comes with a waiting room.',
      summary:
        'Friday outlook after Kansas City–Los Angeles: both teams are yet to score. Joe is the model favourite, but Purdy, Nabers and Skattebo all need watching. Keenan brings three straight wins and plenty of medical correspondence of his own.',
      sections: [
        {
          title: 'An attractive team if everybody turns up',
          text: 'Joe is 5–7 after losing to Burns, with St. Brown and LaPorta central to his response. Purdy was limited Thursday; Nabers and Skattebo missed both Wednesday and Thursday. Ennis released Geno Smith overnight, leaving no healthy rostered quarterback alternative while Hurts remains on IR. The selected lineup projects well. Friday’s reports could make the Sunday shopping list rather longer.',
        },
        {
          title: 'Keenan has his own forms to sign',
          text: 'Jacobs and Christian Watson were limited Thursday, as were Barkley and DeVonta Smith. None of those practice entries is a final clearance. Flowers and Jeanty have byes, so Odunze’s opportunity matters after 26.70 on last week’s bench. Andrew added Shipley for $1 Friday, though he too was limited. The co-pilot has assembled a cockpit with rather a lot of warning lights.',
        },
        {
          title: 'Friday call: Andrew Keenan',
          text: 'Taking Keenan as the editorial underdog because Joe’s unresolved quarterback and Giants absences make his apparent advantage fragile. Andrew’s own injury risk keeps this tentative. Goff, Odunze and the recent winning run just earn the nod at 8–4. Joe needs a response before the final week; fourth place has become a remarkably optimistic version of the usual joke.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: '49ers–Giants · Thursday practice report',
          url: 'https://www.49ers.com/team/injury-report/',
        },
        {
          label: 'Packers · Jacobs and Watson limited Thursday',
          url: 'https://www.packers.com/team/injury-report/',
        },
        {
          label: 'Eagles · Thursday practice report',
          url: 'https://www.philadelphiaeagles.com/team/injury-report/',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 13,
    sleeperMatchupId: 4,
    homeRosterId: 6,
    awayRosterId: 8,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekThirteenPublishedAt,
      pickRosterId: 6,
      homeProjection: 123.94,
      awayProjection: 102.2,
      headline: 'One house. A bye chase. A guitar nobody wants.',
      summary:
        'Friday Match of the Week after Kansas City–Los Angeles: Alan and Hugo are both yet to score. The champion needs to stay in the bye race; Walsh is only 26.06 season points above Tommy at the bottom. They still have to live together afterwards.',
      sections: [
        {
          title: 'Alan brings Gibbs and a grievance',
          text: 'Gibbs scored 48.20 last week and Alan still lost by 59.70. There is only so much a running back can do about Shane’s Monday. Horgan is now 8–4, a win behind the top two. Burrow practised fully Thursday; Waller improved to limited and remains selected. The champion can recover, provided his housemate does not decide this is the week to become difficult.',
        },
        {
          title: 'Hugo’s best escape route has a bye',
          text: 'Taylor sits out with Indianapolis, leaving Montgomery and Javonte in the selected backfield. Higgins improved to limited Thursday but remains on the bench; his final status could change Walsh’s options. Caleb starts again with Mahomes already finished on the bench. Hugo’s 139.90 beat Jack and lifted him above Tommy on season points. The guitar case is somebody else’s problem for now, but nobody has put it in storage.',
        },
        {
          title: 'Friday call: Alan Horgan',
          text: 'Alan’s Gibbs-led lineup gets the nod, with Taylor’s absence taking too much from Hugo’s recovery. A Walsh win would be enormous for the punishment battle and give him conversational material available at breakfast. Most managers can mute the group chat. Alan would need to mute the kitchen.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: 'Bengals · Burrow full and Higgins limited Thursday',
          url: 'https://www.bengals.com/team/injury-report/',
        },
        {
          label: 'NFL, 3 December · Waller returns to limited practice',
          url: 'https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-thursday-dec-3',
        },
      ],
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 13,
    sleeperMatchupId: 5,
    homeRosterId: 4,
    awayRosterId: 5,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekThirteenPublishedAt,
      pickRosterId: 5,
      homeProjection: 103.06,
      awayProjection: 126.66,
      headline: 'Tommy hires Joe Milton. Karl checks the cancellation policy.',
      summary:
        'Friday outlook after Kansas City–Los Angeles: Corum has given Karl a 13.00–0.00 lead. Tommy has changed quarterbacks and remains last at 3–9. Moroney is 9–3 and pursuing a bye, which should briefly limit his complaints about the schedule.',
      sections: [
        {
          title: 'The quarterback department gets another rebuild',
          text: 'Tommy paid $6 for Milton and dropped Deshaun Watson, then released Herbert while adding Chicago’s defence. Stafford has already played on the bench. That leaves Milton selected for the weekend, with fellow $6 arrival Roush at tight end while Loveland is tagged Out. Shark Boy has reached the part of his research where the bibliography is mostly waiver receipts.',
        },
        {
          title: 'The backfield keeps Tommy in the argument',
          text: 'Irving and Stevenson combined for 71.70 last week, and another big return is his clearest route out of trouble. Karl has Corum’s thirteen banked, with Bijan, Coleman and McBride still available to answer. Fields moves into Moroney’s selected receiving pair after 24.00 on last week’s bench. Tommy’s 126.30 was competitive in defeat; Karl’s third straight win was considerably less stressful.',
        },
        {
          title: 'Friday call: Karl Moroney',
          text: 'Karl’s deeper attack and early points earn the call. Tommy can still produce a running-back ambush, but he needs more help around it than last week. The punishment goes to last in the regular season, and only this fixture and Week 14 remain. Moroney has spent years arguing that opponents get lucky against him. Tommy would appreciate the chance to provide a fresh example.',
        },
      ],
      sources: sleeperSources,
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 13,
    sleeperMatchupId: 6,
    homeRosterId: 2,
    awayRosterId: 9,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekThirteenPublishedAt,
      pickRosterId: 9,
      homeProjection: 109.48,
      awayProjection: 121.36,
      headline: 'Walker returns. Niall remembers what points look like.',
      summary:
        'Friday outlook after Kansas City–Los Angeles: Walker’s 19.00 gives Murray a head start against Jack’s untouched lineup. Niall needs to recover from 62.62; Ringrose needs to stop a two-game slide before his playoff cushion gets any thinner.',
      sections: [
        {
          title: 'A welcome change to the injury conversation',
          text: 'Walker’s points are finally on the board after the absences. At 5–7, Niall needs them: he is a win behind Burns with two fixtures left. Hall has the Jets’ bye, while Evans missed both Wednesday and Thursday practice with an Achilles issue. Murray has Lawrence and Olave leading the remaining response, with Douglas selected in the flex. A nineteen-point head start is a much nicer problem than last week’s total.',
        },
        {
          title: 'Jack has cover, if he uses it',
          text: 'Henry has Baltimore’s bye and Pollard starts alongside McCaffrey. Deebo missed both practices; Fannin improved to limited but remains in the concussion watch. Kincaid practised fully and offers rostered tight-end cover. Shakir is another bench option. Jack paid $5 for Trey Smack to cover kicker, a name that will do much of the headline writing if this goes badly.',
        },
        {
          title: 'Friday call: Jack Ringrose',
          text: 'Allen, McCaffrey and Jefferson give Jack the firepower to chase nineteen, with all nine starters left. His cover helps the Friday call, although final designations remain pending. Niall’s last-place experience is recent; Jack’s involved a calendar. Both should know the value of sorting the lineup before it becomes commemorative material.',
        },
      ],
      sources: [
        ...sleeperSources,
        {
          label: '49ers · Evans and Samuel absent Thursday',
          url: 'https://www.49ers.com/team/injury-report/',
        },
        {
          label: 'Bengals–Browns · Fannin limited Thursday',
          url: 'https://www.bengals.com/team/injury-report/',
        },
        {
          label: 'Bills · Kincaid full Thursday',
          url: 'https://www.buffalobills.com/team/injury-report/',
        },
      ],
    },
  },
];
