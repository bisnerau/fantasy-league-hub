# Week 13 Friday edition — 4 December 2026

Six Friday outlooks, winner calls, Alan–Hugo as Match of the Week, homepage
talking points and Week 13 practice prices. Tuesday’s rankings and all earlier
reports remain unchanged.

## Evidence

`2026-week-13-friday-sleeper.json` preserves the 09:13 UTC public Sleeper
snapshot: NFL state, twelve selected lineups and PPR estimates, current records,
bench availability, completed moves and Week 12 player points. Wednesday waivers
appear in the Week 12 transaction feed; later moves appear in Week 13.
`2026-week-13-friday-audit.json` preserves the public ballot and prior finals.
The live ballot locks Sunday 6 December at 18:00 Irish time.

[The Rams game centre](https://www.therams.com/game-day/2026/reg-week-13/chiefs-at-rams/)
confirms Thursday’s game is final. Every report and the featured selection
disclose the Friday timing. Selected-lineup PPR projections are kept separate
from completed points and the custom-scoring best-lineup price model.
The [NFL schedule](https://www.nfl.com/schedules/2026/by-week/week-13) confirms
the Baltimore, Indianapolis, Jets and Las Vegas byes.

| Fixture | Points already scored | Friday call | Home / away price |
| --- | --- | --- | --- |
| Burns–Sharpe | 8.90–15.50 | Burns | 5/6 / 6/5 |
| Shane–Murphy | 0–0 | Shane | 8/15 / 15/8 |
| Keenan–Joe | 0–0 | Keenan | 15/8 / 8/15 |
| Alan–Hugo | 0–0 | Alan | 4/11 / 11/4 |
| Tommy–Karl | 0–13.00 | Karl | 13/8 / 8/13 |
| Niall–Jack | 19.00–0 | Jack | 7/4 / 4/7 |

Keenan is an editorial underdog call based on Joe’s unresolved quarterback and
Giants availability. The price model retains its established policy: projected
Questionable players remain eligible, while Out/IR players and byes are excluded.
Completed starters retain actual points; completed bench players cannot enter.
No pricing rules changed.

## Current primary news

All checks were made Friday morning; final Friday designations were still blank.

- [49ers–Giants](https://www.49ers.com/team/injury-report/): Purdy limited;
  Evans, Samuel, Nabers and Skattebo absent Thursday.
- [Packers–Saints](https://www.packers.com/team/injury-report/): Jacobs and
  Watson limited; Etienne absent for a personal matter.
- [Eagles](https://www.philadelphiaeagles.com/team/injury-report/): Barkley,
  Smith and Shipley limited Thursday.
- [Bengals–Browns](https://www.bengals.com/team/injury-report/): Burrow full;
  Higgins and Fannin limited.
- [Bills](https://www.buffalobills.com/team/injury-report/): Kincaid full;
  Cook listed with illness. The team table says DNP while NFL’s roundup says
  limited, so the story reports the illness without asserting participation.
- [Titans](https://www.tennesseetitans.com/team/injury-report/): Tate limited.
- [NFL’s Thursday roundup](https://fantasy-www.nfl.com/news/nfl-news-roundup-latest-league-updates-from-thursday-dec-3):
  Waller improved to limited.

Tommy released Herbert on Wednesday. His selected quarterback is Milton, bought
for $6; Tuesday’s quarterback outlook must not be repeated as current news.
Dave spent $27 on Buffalo and $26 on Pitts; Burns spent $4 on Darnold.

## Copy review

No suitable writing references found in the returned writing-style results.
The existing commissioner brief and manager profiles supply the voice.
Humanizer checker flags: repeated generic confidence phrases; a repeated kitchen
joke between the report and feature; long explanatory injury clauses. Hand edits
trim these while preserving the Friday caveats and manager-specific jokes.
The reports use sourced practice status without turning it into game clearance.

## Verification

All 220 unit/integration tests pass, including fixture identity, publication
gates, frozen selected-lineup estimates and completed-player pricing checks.
Lint, the production build and the Vercel Build Output API build pass.
An initial archive-order failure was fixed by appending the new featured
selection chronologically; the full suite then passed.

The built app was checked in Chrome: Week 13 cards, featured selection, Report
tab, expanded preview and source links render correctly. The three targeted
Playwright checks could not launch because the Chromium binary is not installed;
they did not reach application assertions. Physical-device Safari was not tested.

Twelve prices were published once through the existing freeze path. The public
readback matches the receipt exactly; Week 12 finals and Week 13 matchup rows
are unchanged. No votes, Bankers or accounts were modified. Production content
verification follows the Vercel deployment.
