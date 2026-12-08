import type { MatchupNewsletter } from '../matchup-newsletters';

export const weekThirteenPublishedAt = '2026-12-04T09:15:24Z';

export const weekThirteenReviewPublishedAt = '2026-12-08T09:01:46Z';

const reviewSources = [
  {
    label: 'Sleeper · completed Week 13 scores and recorded starter points',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/13',
  },
  {
    label: 'Sleeper · Tuesday records and current rosters',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/rosters',
  },
  {
    label: 'Sleeper · final regular-season fixtures, Week 14',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/14',
  },
];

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
    review: {
      version: 1,
      editorial: true,
      publishBeforeSettlement: true,
      publishedAt: weekThirteenReviewPublishedAt,
      headline: 'Dave beats the commissioner without breaking a hundred.',
      summary:
        'Sharpe wins 99.46–90.08 and joins Burns at 6–7. The commissioner still holds sixth on points, but the final playoff place now comes with a direct challenger and one game left.',
      sections: [
        {
          title: 'The receivers did their part',
          text: 'Tate scored 30.70 and Chase added 29.20. The other seven Burns starters combined for 30.18. Swift and Kyren managed six between them, Collins returned 4.50 and Darnold’s Monday 6.28 finished the chase. Two excellent receiver scores should have bought more than this. Burns has somehow submitted both the case for his playoff place and the case against it on the same team sheet.',
        },
        {
          title: 'Dave gets value from the familiar faces',
          text: 'Love’s 23.76 and McMillan’s 22.40 supplied nearly half Sharpe’s total. His new Pitts–Buffalo combination returned 13.40, useful rather than spectacular after the $53 waiver spend. The 9.38 margin also survives the obvious Burns bench appeal: putting Wilson’s 11.20 in for Kyren’s 2.50 adds 8.70 and still leaves the commissioner 0.68 short. That is hindsight, not proof the change was obvious before kickoff.',
        },
        {
          title: 'The Friday call: Emmet Burns — wrong',
          text: 'We trusted Burns’ remaining receivers to erase Dave’s Thursday advantage. They delivered; the rest of the lineup did not. Burns leads Dave by 258.10 season points, so equal records currently favour him. Week 14 sends Keenan to Burns and Shane to Dave. Joe, Murphy and Niall are still one win back. Sixth place has become a crowded conversation in which nobody is particularly entitled to sound confident.',
        },
      ],
      sources: reviewSources,
    },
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
    review: {
      version: 1,
      editorial: true,
      publishBeforeSettlement: true,
      publishedAt: weekThirteenReviewPublishedAt,
      headline: 'Murphy brings Shane back down from 183.',
      summary:
        'Aidan wins 112.82–92.62 for his second straight victory. Shane drops to 9–4 and loses the league lead to Karl; Murphy reaches 5–8 and keeps a narrow route to sixth alive.',
      sections: [
        {
          title: 'A different Monday experience',
          text: 'Last week Hubbard and Coker supplied 72.20 for Shane. This time they combined for 15.20, while Smith-Njigba returned 5.20 and Stroud 11.82. Lamb’s Monday 20.90 was welcome but could not repair the rest. The total fell by 90.42 in a week. Shane still leads the league in season scoring; Murphy has simply demonstrated that previous points are not transferable.',
        },
        {
          title: 'Enough help to survive Dak',
          text: 'Prescott scored 7.82, but London’s 22.80 and Meyers’ 17.30 had already given Murphy a platform. Cook, Etienne, Judkins and Hockenson all reached double figures, with Reichard adding twelve. Aidan won without needing one enormous individual return. His receivers have also become more important: Monday’s Rams update says Adams will not have his practice window opened this week.',
        },
        {
          title: 'The Friday call: Shane Marmion — wrong',
          text: 'We backed the leader and Murphy beat him by 20.20. Aidan cannot catch the top five, but sixth remains reachable if he beats Hugo, both Burns and Dave lose, and the points tiebreak falls his way against the other contenders. He starts only 2.08 season points behind Burns. Shane gets Dave with a first-round bye still to secure. Murphy’s playoff attendance speech has acquired a small, inconvenient amount of supporting evidence.',
        },
      ],
      sources: [
        ...reviewSources,
        {
          label: 'NFL, 7 December · Adams practice window remains closed',
          url: 'https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-monday-dec-7',
        },
      ],
    },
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
    review: {
      version: 1,
      editorial: true,
      publishBeforeSettlement: true,
      publishedAt: weekThirteenReviewPublishedAt,
      headline: 'Four straight for Keenan. Joe runs out of Monday.',
      summary:
        'Andrew wins 130.22–118.12 and reaches 9–4. Charbonnet’s Monday haul makes the finish respectable for Joe, but a third consecutive defeat leaves Ennis needing help in the final round.',
      sections: [
        {
          title: 'The returning players make themselves useful',
          text: 'Watson supplied 20.30 and Jacobs 10.70 after last week’s availability concerns. Odunze led with 29.90, Barkley added 23.80 and Smith contributed sixteen. Keenan has scored at least 130 in each of the last three weeks, averaging 136.60. The 2021 champion is making a much more current argument than the usual request to respect the framed certificate.',
        },
        {
          title: 'Joe’s rally comes with a bench complaint',
          text: 'Purdy’s 29.32, Golden’s 25.60 and Charbonnet’s 26.50 accounted for 81.42 of Joe’s points. The other six starters managed 36.70. Seattle’s twelve and Freiermuth’s 12.80 sat behind Cincinnati’s four and LaPorta’s 5.30. Those two position-compatible hindsight swaps add 15.50, enough to reverse the 12.10 defeat; neither one alone does it. The bench had an answer, although that does not make the pregame choices automatic.',
        },
        {
          title: 'The Friday call: Andrew Keenan — correct',
          text: 'Andrew’s depth justified the call and takes him into Week 14 against Burns with a bye still possible. Joe faces leader Karl at 5–8. He needs a win, defeats for Burns and Dave, and the scoring tiebreak to cooperate. Monday’s news gives him something to monitor: Gordon is day to day and Skattebo could return. Neither is a confirmed Week 14 clearance. Joe’s fourth-place reputation now sounds positively aspirational.',
        },
      ],
      sources: [
        ...reviewSources,
        {
          label: 'NFL, 7 December · Gordon and Skattebo updates',
          url: 'https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-monday-dec-7',
        },
      ],
    },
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
    review: {
      version: 1,
      editorial: true,
      publishBeforeSettlement: true,
      publishedAt: weekThirteenReviewPublishedAt,
      headline: 'Alan keeps the house. Hugo keeps the guitar in sight.',
      summary:
        'The household Match of the Week goes to Alan, 105.24–77.16. Horgan reaches 9–4 and stays in the bye race; Hugo remains 3–10, just 25.92 season points above Tommy with one round left.',
      sections: [
        {
          title: 'A derby won without much shouting',
          text: 'Gibbs’ 23.50 led Alan, with Waller adding 12.10 and both Philadelphia and Sunday pickup Myers returning twelve. Burrow’s 10.24 was modest, but the champion did not need a spectacular quarterback performance. He recovered from the Shane defeat by 28.08. The household bragging rights are clear enough, even if neither resident will be framing this particular scoreboard.',
        },
        {
          title: 'Taylor’s bye leaves a hole',
          text: 'Caleb supplied 21.16 and McConkey 17.20 for Hugo. Montgomery and Javonte combined for 15.50, while Cameron, Lemon and Kraft managed 12.30 between them. Concepcion’s 17.40 on the bench makes a fair hindsight talking point: replacing Cameron adds 13.90, still only half the losing margin. Hugo recorded the weekly low. Tommy scored just 0.14 more, trimming the last-place points gap without either side winning.',
        },
        {
          title: 'The Friday call: Alan Horgan — correct',
          text: 'Taylor’s absence and Alan’s stronger available lineup made the call work. The next worry is Gibbs: Detroit said Monday his ankle had soreness and swelling, with his status to be decided later in the week. Alan faces Niall; Hugo gets Murphy as Taylor comes off his bye. The punishment follows regular-season last place. A Hugo win with a Tommy defeat ends the argument; matching results leave the points totals to decide whose Christmas becomes musical.',
        },
      ],
      sources: [
        ...reviewSources,
        {
          label: 'Sleeper · Myers and Nix acquired by Alan on Sunday',
          url: 'https://api.sleeper.app/v1/league/1389706813993160704/transactions/13',
        },
        {
          label: 'Lions, 7 December · Gibbs ankle update from Dan Campbell',
          url: 'https://www.detroitlions.com/news/key-questions-what-are-the-injury-updates-coming-out-of-sunday-s-win-over-falcons-sewell-gibbs-wagner',
        },
      ],
    },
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
    review: {
      version: 1,
      editorial: true,
      publishBeforeSettlement: true,
      publishedAt: weekThirteenReviewPublishedAt,
      headline: 'Karl goes top with 82. Tommy would like a recount.',
      summary:
        'Moroney wins the week’s closest game, 82.00–77.30, and takes sole possession of first at 10–3. Tommy remains last at 3–10 after another opportunity slips through his fingers.',
      sections: [
        {
          title: 'First place, fourth-lowest score',
          text: 'Daniels left Washington’s game with an ankle injury and returned 0.40. Coleman’s 16.30, Bijan’s 15.20, McBride’s 13.40 and Corum’s thirteen gave Karl just enough elsewhere. His 82 would have lost to eight of the other eleven teams. Instead, it becomes a fifth straight win and the league lead after Shane’s defeat. Moroney is entitled to enjoy it. Nobody else is obliged to admire the presentation.',
        },
        {
          title: 'Seven points on the wrong defence',
          text: 'Irving and Stevenson supplied 36.40, but Milton returned 9.80 and Roush zero. Chicago scored thirteen on Tommy’s bench while Houston scored six in his lineup. That seven-point hindsight swap turns a 4.70 loss into a 2.30 win. It is not proof Chicago was the obvious choice before kickoff; it is proof that Shark Boy has another deeply unpleasant result to inspect after it.',
        },
        {
          title: 'The Friday call: Karl Moroney — correct, barely',
          text: 'Karl survived the quarterback injury and gets Joe next. Monday’s update says Daniels’ MRI was clean, with practice planned and an expectation of playing, subject to setbacks. That is better news than Tuesday’s still-Out Sleeper tag, but not a final designation. Tommy gets Jack, whose 159.58 led the week, and trails Hugo by 25.92 season points. The last-place escape route exists. It has not been made especially welcoming.',
        },
      ],
      sources: [
        ...reviewSources,
        {
          label: 'NFL, 7 December · Daniels MRI and planned return to practice',
          url: 'https://amp.nfl.com/news/commanders-qb-jayden-daniels-gets-good-news-on-mri-will-practice-this-week',
        },
      ],
    },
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
    review: {
      version: 1,
      editorial: true,
      publishBeforeSettlement: true,
      publishedAt: weekThirteenReviewPublishedAt,
      headline: 'Jack scores 159. Niall makes it look even bigger.',
      summary:
        'Ringrose wins 159.58–79.86, the week’s highest score and biggest margin. Jack ends a two-game slide and secures a playoff place at 8–5; Niall falls to 5–8 with one game left.',
      sections: [
        {
          title: 'Jefferson takes charge',
          text: 'Jefferson’s 40.90 set the pace, with McCaffrey adding 24.80, Allen 21.68 and Shakir twenty. Even the $5 kicker purchase joined in: Smack supplied seventeen. Jack did not require Henry during Baltimore’s bye to produce the weekly high. After two totals below 111, this was a properly substantial reply. Ringrose has remembered that a playoff campaign is easier when the team scores some points.',
        },
        {
          title: 'Nineteen points were not much of a head start',
          text: 'Walker’s Thursday nineteen had given Niall something encouraging to discuss. Dowdle and Olave then combined for 2.20, Lawrence returned 10.56 and Jacksonville one. The total stopped at 79.86, a third straight week below a hundred. Downs’ 16.60 on the bench would improve matters but comes nowhere near explaining a 79.72-point defeat. This one cannot be solved by finding a single unused substitute.',
        },
        {
          title: 'The Friday call: Jack Ringrose — correct',
          text: 'Jack’s remaining firepower erased the early deficit and leaves him beyond the reach of the sixth-place contenders. He faces Tommy in the final round. Niall gets Alan and needs a win plus defeats for both Burns and Dave, followed by a favourable scoring tiebreak. He starts 90.94 season points behind Burns, with Joe and Murphy also chasing. Hall’s return from the Jets’ bye helps; the arithmetic remains distinctly less friendly.',
        },
      ],
      sources: reviewSources,
    },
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
