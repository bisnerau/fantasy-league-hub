# Friday playoff forecast — 11 December 2026

The commissioner requested publication despite Dallas Goedert's missing Week 14
projection. The existing dated-exclusion mechanism now includes one explicit
Week 14 modelling assumption: Goedert unavailable while unprojected. This is not
a claim that Philadelphia has ruled him out. The [Eagles' Thursday report](https://www.philadelphiaeagles.com/news/colts-vs-eagles-injury-report-2026-nfl-week-14-jeremiah-trotter-jr-riq-woolen-dallas-goedert)
confirms two missed practices with the shoulder injury. The assumption expires
after Week 14 and ceases to apply if a projection returns. Both the team notes
and the model's source list disclose it.

Fresh input passes all baseline, schedule and simulation validation. It includes
Thursday's completed Minnesota–New England starters and current rosters. The
published prices and Friday editorial winner calls are unchanged.

## Sensitivity check

Shane's selected model tight end is Kittle, projected at 13.55 league points.
A hypothetical available Goedert mean of 10 leaves the entire simulation result
identical. At 15, Shane's bye chance rises from 77.61% to 78.83% and Dave's playoff
chance falls from 16.08% to 15.20%. At 20, those become 82.66% and 12.48%. These are
stress-test inputs, not invented player projections or claims about availability.
The full comparison is in `2026-week-14-playoff-sensitivity.json`.

All 32 playoff model/feed tests, lint and the production build pass. The refresh
uses the existing 100,000-run model and existing snapshot publication path.
