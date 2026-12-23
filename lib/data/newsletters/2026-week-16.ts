import type { MatchupNewsletter } from '../matchup-newsletters';

export const weekSixteenPublishedAt = '2026-12-23T15:41:40Z';

const sleeperSources = [
  {
    label: 'Sleeper · Wednesday lineups',
    url: 'https://api.sleeper.app/v1/league/1389706813993160704/matchups/16',
  },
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
  {
    label: 'NFL · Christmas week kickoffs',
    url: 'https://www.nfl.com/schedules/2026/REG16/',
  },
];

export const weekSixteenReports: MatchupNewsletter[] = [
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 16,
    sleeperMatchupId: 1,
    homeRosterId: 6,
    awayRosterId: 10,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekSixteenPublishedAt,
      headline:
        'Third time lucky for Alan?',
      summary:
        'Alan is one win from a third straight final. To get there the defending champion has to beat Shane, the top seed who’s already done him twice this year.',
      sections: [
        {
          title: 'An awkward sample size',
          text: 'Alan scored 136.16 against Shane on opening weekend and lost by 11.50. He brought 123.34 to the rematch and lost by 59.70. Even the 142.48 that sent Keenan home last week would have lost both. Horgan writes his own round-ups. He must be sick of looking up how to spell Smith-Njigba.',
        },
        {
          title: 'An expensive way to watch Hubbard',
          text: 'Alan has spent $15 on Carolina’s defence. Every time the Panthers force a punt on Sunday, they give the ball back to Shane’s Chuba Hubbard. The same game has Jaylen Warren running straight at Alan’s new purchase. There were quieter ways of spending the money.',
        },
        {
          title: 'Wednesday call: Shane Marmion',
          text: 'Shane at 8/11. With only 2.60 between the selected lineups, we’re siding with Smith-Njigba and Lamb. Sleeper has Burrow and Brown questionable for Alan at 11/8. If it’s close going into Giants–Lions, Horgan has Gibbs and Marmion has Detroit’s kicker. Try telling Shane a field goal is a disappointing end to a drive.',
        },
      ],
      sources: sleeperSources,
      pickRosterId: 10,
      homeProjection: 132.75,
      awayProjection: 135.35,
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 16,
    sleeperMatchupId: 2,
    homeRosterId: 5,
    awayRosterId: 9,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekSixteenPublishedAt,
      headline: 'Karl gets a fortnight off and draws a man averaging 160.85.',
      summary:
        'Moroney went 10–4 again and is one win from another final. His reward for finishing above Jack is a semi-final against the only man who could put up 159.54 last week and call it a dip in form.',
      sections: [
        {
          title: 'The case for the prosecution',
          text: 'Karl lost 124.72–88.72 to Jack in Week 7. Ringrose’s last three scores are 159.58, 163.44 and 159.54. For once we’ll hear the scheduling complaint in full. We’d particularly like to know who Karl had in mind as a softer opponent in a championship semi-final.',
        },
        {
          title: 'Christmas dinner',
          text: 'At 21:30 Irish time on Christmas night, Josh Allen goes to Denver for Jack. Karl has Jonah Coleman on the other side. He’ll have had a look at Houston’s defence by then, with Bijan Robinson still carrying a questionable tag on Wednesday. Pickens and McBride are both back in the side that managed 92.46 against Joe.',
        },
        {
          title: 'Wednesday call: Jack Ringrose',
          text: 'We’ll take Jack at 4/7 over Karl at 7/4. McCaffrey and Allen contributed 60.74 against Burns. Even if Karl keeps up with those two, he’ll want a lead before Jameson Williams gets the last game of the week.',
        },
      ],
      sources: sleeperSources,
      pickRosterId: 9,
      homeProjection: 124.49,
      awayProjection: 137.69,
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 16,
    sleeperMatchupId: 3,
    homeRosterId: 1,
    awayRosterId: 3,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekSixteenPublishedAt,
      headline: 'Burns and Keenan get the decider. Fifth will have to do.',
      summary:
        'Andrew won by 0.36 in Week 3. Burns won by 40.76 in Week 14. They’ve gone to an awful lot of trouble to arrange a third meeting two weeks later.',
      sections: [
        {
          title: 'The short turnaround',
          text: 'The last time these two played, Burns needed a win to be sure of getting into the playoffs. What he got for his trouble was a 49.84-point beating from Jack and the very same opponent back again. Andrew can at least guarantee an improvement on two ninth-place finishes in a row.',
        },
        {
          title: 'Three at the dinner table',
          text: 'Keenan has Jacobs and Watson selected for Green Bay with Odunze opposite them for Chicago. Both Packers carry Wednesday questionable tags. DeVonta Smith is on the bench and Philadelphia play at 01:15 Irish time on Christmas morning, nearly seventeen hours before that trio kicks off. Smith’s 19.90 last week makes it a proper decision.',
        },
        {
          title: 'Wednesday call: Emmet Burns',
          text: 'Burns at 11/10 in the closest of the six prices. Collins gets Philadelphia in the opener and Chase has just put 27.10 on Jack. We’ll take those two over Keenan at 10/11, with the distinct possibility of Goff overturning the whole thing for Andrew in the last game.',
        },
      ],
      sources: sleeperSources,
      pickRosterId: 1,
      homeProjection: 116.06,
      awayProjection: 121.61,
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 16,
    sleeperMatchupId: 4,
    homeRosterId: 4,
    awayRosterId: 12,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekSixteenPublishedAt,
      headline: 'Tommy is favourite. Someone check which team we’ve priced.',
      summary:
        'The prices have O’Brien at 8/11. The teams actually selected on Wednesday have Murphy 8.51 ahead. Tommy’s best chance of avoiding the Toilet Bowl final involves a conversation with his own bench.',
      sections: [
        {
          title: 'The one that got away',
          text: 'Tommy beat Murphy 157.12–120.44 in Week 5 for his first win of the season. He managed two more in the next nine games. That first performance was built around Stafford and Nacua. Justin Herbert gets the nod this time, having scored 22.44 for Tommy on a weekend when he had nobody to beat.',
        },
        {
          title: 'A better team on paper',
          text: 'Our prices use the strongest eligible nine. That puts Fernando Mendoza in at quarterback and finds room for Bucky Irving and Colston Loveland. All three are on Tommy’s bench. Sleeper has Irving and Loveland questionable, so the difference between the two team sheets may take some closing.',
        },
        {
          title: 'Wednesday call: Aidan Murphy',
          text: 'We’ll take Murphy at 11/8. Cook plays on Christmas night and Hockenson, if available, gets Washington. London and Meyers are both back in the side after a pair of zeroes. Tommy can keep himself out of the last game, though the Away Day went with the regular-season table.',
        },
      ],
      sources: sleeperSources,
      pickRosterId: 12,
      homeProjection: 102.15,
      awayProjection: 110.66,
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 16,
    sleeperMatchupId: 5,
    homeRosterId: 7,
    awayRosterId: 8,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekSixteenPublishedAt,
      headline: 'Joe has four lads in the last game and a vacancy at kicker.',
      summary:
        'Hugo gets another go at a team he lost to by 5.02 in Week 8. At Wednesday’s check Joe has a kicker on injured reserve and a fair chunk of his side playing after one on Tuesday morning.',
      sections: [
        {
          title: 'The empty chair',
          text: 'Drew Stevens is still in the side with an IR tag and no projection. Joe’s 114.18 counts the other eight. There’s no spare kicker on his bench either, so even the best lineup we can price has eight players. For a man who knows exactly what six tenths of a point can cost, it’s a brave place to economise.',
        },
        {
          title: 'A change of allegiance',
          text: 'Hugo has dropped Denver’s defence for Buffalo’s just in time to watch them play each other on Christmas night. Caleb Williams keeps Patrick Mahomes on the bench. Saturday brings Taylor and Higgins on opposite sides in Indianapolis.',
        },
        {
          title: 'Wednesday call: Hugo Walsh',
          text: 'We’re taking Hugo at 5/6 on Wednesday’s team sheets. Joe at 6/5 has Skattebo and Nabers opposite St. Brown and LaPorta in Giants–Lions. St. Brown is questionable. If all four play, Walsh could go to bed on Monday with a forty-point lead and still have a rotten night’s sleep.',
        },
      ],
      sources: sleeperSources,
      pickRosterId: 8,
      homeProjection: 114.18,
      awayProjection: 118.89,
    },
  },
  {
    leagueId: '1389706813993160704',
    season: '2026',
    week: 16,
    sleeperMatchupId: 6,
    homeRosterId: 2,
    awayRosterId: 11,
    preview: {
      version: 1,
      editorial: true,
      publishedAt: weekSixteenPublishedAt,
      headline: 'Niall has hired two quarterbacks to sit down for Christmas.',
      summary:
        'Murray and Sharpe won their way out of the Toilet Bowl and now play for seventh. Dave took their Week 7 meeting by 13.16 and has just made a show of our 3/1 about him beating Joe.',
      sections: [
        {
          title: 'Fifteen seconds of business',
          text: 'At 11:58 Irish time on Wednesday, Niall swapped Stafford for J.J. McCarthy. Fifteen seconds later he dropped Brian Thomas Jr. for Spencer Rattler. Both new arrivals are behind Trevor Lawrence, who has a questionable tag and a 01:20 Monday kickoff in Dallas. That’s a long time to be weighing up the merits of three quarterbacks.',
        },
        {
          title: 'Charlie Smyth gets the call',
          text: 'Dave’s done his shopping at the other end of the team sheet. Justin Tucker got eight against Joe and makes way for Charlie Smyth. The Giants gave Sharpe twelve and have been replaced by the Chargers. Jordan Love survives the clear-out after 56.58 across two games and goes first against Chicago at six on Christmas evening.',
        },
        {
          title: 'Wednesday call: Niall Murray',
          text: 'At 2/5 we’re relying on Lawrence and Parker Washington against Dallas, with Walker coming off 24.80. Dave is 5/2. A second win over Niall would give him four wins over two managers who both finished above him.',
        },
      ],
      sources: sleeperSources,
      pickRosterId: 2,
      homeProjection: 127.02,
      awayProjection: 104.17,
    },
  },
];
