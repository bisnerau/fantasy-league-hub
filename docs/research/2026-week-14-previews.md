# Week 14 Friday edition — 11 December 2026

Six Friday previews, Burns–Keenan as Match of the Week, three homepage stories
and twelve frozen prices. This is the final regular-season fixture. Tuesday's
Week 14 rankings and Week 13 reviews are retained.

## Evidence and timing

`2026-week-14-friday-sleeper.json` captures the public league feeds at 09:21 UTC:
records, selected lineups, available PPR projections, player tags, transactions
and ESPN's completed Minnesota 10–New England 9 game. The reports are explicitly
Friday outlooks after that game, never pregame calls. The ballot locks at 18:00
Irish time on Sunday 13 December; its identity is preserved in the audit.

Selected-lineup PPR estimates are distinct from banked points and custom-scoring
best-lineup prices. Burns filled his defence slot with Tampa Bay between the 09:13 initial check and
the final snapshot; his estimate is now 113.08.
Niall has only Walker selected and eight empty slots, with rostered cover. The incomplete
lineup is explicit in the report. Prices use nine eligible slots for all
teams, retain actual points for completed starters and exclude completed bench
players. Questionable players remain eligible under the existing model; IR and
Out players do not. No pricing rules changed.

| Fixture | Banked home–away | Friday call | Home / away price |
| --- | --- | --- | --- |
| Shane–Sharpe | 0–11.00 | Shane | 2/5 / 5/2 |
| Burns–Keenan | 0–0 | Keenan | 11/8 / 8/11 |
| Hugo–Murphy | 0–31.34 | Hugo | 4/7 / 7/4 |
| Karl–Joe | 0–0 | Joe | 15/8 / 8/15 |
| Niall–Alan | 0–10.00 | Alan | 11/10 / 10/11 |
| Tommy–Jack | 7.50–15.30 | Jack | 5/2 / 2/5 |

## Primary news checked Friday morning

Final Friday designations were not yet available. Practice participation is not
reported as clearance to play.

- [Lions–Titans](https://www.detroitlions.com/team/injury-report/): Gibbs absent
  both days; Pacheco and Tate full; Pollard's Thursday absence listed as rest.
  Pacheco retains Sleeper's IR tag despite practising and is excluded from prices.
- [Bengals–Chiefs](https://www.bengals.com/team/injury-report/): Higgins and Burrow
  improved to full Thursday; Rice full.
- [Commanders](https://www.commanders.com/team/injury-report/): Daniels full Thursday.
- [Packers](https://www.packers.com/team/injury-report/): Watson and Golden limited.
- [Eagles](https://www.philadelphiaeagles.com/team/injury-report/): Barkley full;
  Smith limited.
- [Bears–Dolphins](https://www.chicagobears.com/team/injury-report/): Swift limited;
  Loveland and Gordon absent.
- [Raiders](https://www.raiders.com/team/injury-report/): Bowers limited.
- [49ers](https://www.49ers.com/team/injury-report/): Evans absent.

Waiver amounts are from completed Sleeper transactions, including Wednesday
moves in the Week 13 feed. No new audio recording was supplied.

## Verification

The one-off edition audit passes all six ballot identities and selected-lineup
estimates, publication gates, Thursday banked totals, completed-bench exclusions,
nine-slot price coverage, current homepage edition and featured fixture. No
votes, Bankers or accounts are part of the update.

All 220 existing tests pass. Lint and the Vercel production build pass. Browser
inspection confirms the featured programme, expanded preview and source links.
A refresh of Playoff Chances was attempted but validation stopped on the missing
Week 14 projection for Dallas Goedert. He remains Questionable in Sleeper and
has not been ruled out in the available primary report, so no absence override
or replacement projection was invented. The dated 8 December forecast is retained.

The final lineup refresh and revised copy pass the edition audit and a second
production build. Twelve Week 14 prices were published once through the existing
freeze path. Database readback matches the receipt; Week 13 prices, both weeks'
ballot rows, votes and Bankers are unchanged. Private vote rows are kept out of
the committed evidence; the readback receipt contains only counts and digests.
