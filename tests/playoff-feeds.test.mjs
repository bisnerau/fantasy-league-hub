import test from 'node:test';
import assert from 'node:assert/strict';
import { refreshCompletedGames } from '../lib/playoffs/feeds.ts';
import { simulate } from '../lib/playoffs/model.ts';
const saved = {
  version: 'test',
  leagueId: 'fixture-league',
  season: 2026,
  asOf: '2026-11-19T10:00:00Z',
  sourceCutoff: '2026-11-19T10:00:00Z',
  completedThrough: 0,
  regularSeasonWeeks: 1,
  playoffTeams: 1,
  slots: ['QB'],
  returns: [],
  calibration: { teamVarianceScale: 1 },
  teams: [1, 2].map((id) => ({
    id,
    name: `Team ${id}`,
    manager: `Manager ${id}`,
    wins: 0,
    losses: 0,
    ties: 0,
    pointsFor: 0,
    pointsAgainst: 0,
    rank: id,
  })),
  fixtures: [{ key: '1:1', week: 1, matchupId: 1, home: 1, away: 2 }],
  lineups: [1, 2].map((id) => ({
    rosterId: id,
    week: 1,
    starterIds: [`${id}`],
    locked: [],
    notes: [],
    players: [
      {
        id: `${id}`,
        name: `Player ${id}`,
        position: 'QB',
        team: 'X',
        mean: 10,
        variance: 25,
        available: true,
        gameId: `${id}`,
        kickoff: '2026-01-01T18:00:00Z',
        state: 'pre',
        actual: null,
      },
    ],
  })),
};
const original = globalThis.fetch;
void test('read-only completion refresh banks only confirmed final points and preserves saved snapshot', async () => {
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, method: options?.method ?? 'GET' });
    return Response.json(
      (url instanceof Request ? url.url : url.toString()).includes('espn.com')
        ? {
            events: [
              { id: '1', status: { type: { state: 'post', completed: true } } },
              { id: '2', status: { type: { state: 'in', completed: false } } },
            ],
          }
        : [
            { roster_id: 1, starters: ['1'], players_points: { 1: 0 } },
            { roster_id: 2, starters: ['2'], players_points: { 2: 99 } },
          ],
    );
  };
  try {
    const input = await refreshCompletedGames(saved);
    assert.equal(input.lineups[0].players[0].actual, 0);
    assert.equal(input.lineups[1].players[0].actual, null);
    assert.equal(input.lineups[1].players[0].mean, 10);
    assert.equal(saved.lineups[0].players[0].state, 'pre');
    assert.ok(calls.every((c) => c.method === 'GET'));
    assert.ok(simulate(input).teams[1].playoff > 0.95);
  } finally {
    globalThis.fetch = original;
  }
});
void test('failed or incomplete completion feeds reject refresh instead of inventing final scores', async () => {
  try {
    globalThis.fetch = async () => new Response('Unavailable', { status: 503 });
    await assert.rejects(refreshCompletedGames(saved), /source unavailable/);
    globalThis.fetch = async (url) =>
      Response.json(
        (url instanceof Request ? url.url : url.toString()).includes('espn.com')
          ? {
              events: [
                {
                  id: '1',
                  status: { type: { state: 'post', completed: true } },
                },
              ],
            }
          : [{ roster_id: 1, starters: ['1'], players_points: {} }],
      );
    await assert.rejects(
      refreshCompletedGames(saved),
      /Missing final score|Missing NFL game status/,
    );
  } finally {
    globalThis.fetch = original;
  }
});
void test('public forecast reads cannot publish and retain valid snapshot when NFL status fails', async () => {
  process.env.NEXT_PUBLIC_SLEEPER_LEAGUE_ID = 'fixture-league';
  process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://fixture.invalid';
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'fixture-key';
  const snapshot = { id: 'fixture', input: saved, result: simulate(saved) },
    calls = [];
  // Existing daily snapshots remain immutable; their inputs can supply the new bye odds.
  const expected = structuredClone(snapshot.result);
  snapshot.result.teams.forEach((t) => delete t.bye);
  snapshot.result.fixtures.forEach((f) =>
    f.effects.forEach((e) => {
      if (e.homeWin) delete e.homeWin.bye;
      if (e.awayWin) delete e.awayWin.bye;
    }),
  );
  globalThis.fetch = async (url, options) => {
    calls.push(options?.method ?? 'GET');
    return (url instanceof Request ? url.url : url.toString()).includes(
      'fixture.invalid',
    )
      ? Response.json([snapshot])
      : new Response('unavailable', { status: 503 });
  };
  try {
    const { getPlayoffForecast } =
      await import('../lib/data/playoff-chances.ts');
    const response = await getPlayoffForecast();
    assert.equal(response.snapshot.id, 'fixture');
    assert.equal(response.stale, true);
    assert.match(response.notice, /last valid forecast/);
    assert.deepEqual(response.snapshot.result, expected);
    assert.ok(snapshot.result.teams.every((t) => !('bye' in t)));
    assert.ok(calls.every((m) => m === 'GET'));
  } finally {
    globalThis.fetch = original;
  }
});

// A complete twelve-team feed isolates documented missing projections from
// ordinary source failures. All twelve completed games were ties at zero.
async function withProjectionFeed(options, run) {
  const { buildInput } = await import('../lib/playoffs/feeds.ts');
  const season = options.season ?? 2026;
  const ids = [
    '13301',
    '6803',
    ...Array.from({ length: 10 }, (_, i) => `wr${i}`),
  ];
  const rows = ids.map((id, i) => ({
    roster_id: i + 1,
    matchup_id: Math.floor(i / 2) + 1,
    points: 0,
    starters: [id],
    players_points: { [id]: 0 },
  }));
  const priorFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const path = url instanceof Request ? url.url : url.toString();
    if (path.endsWith('/players/nfl'))
      return Response.json(
        Object.fromEntries(
          ids.map((id) => [
            id,
            {
              full_name:
                id === '13301'
                  ? 'Antonio Williams'
                  : id === '6803'
                    ? 'Brandon Aiyuk'
                    : id,
              position: 'WR',
              team: 'WAS',
              status: 'Active',
              injury_status: id === '13301' ? 'Questionable' : null,
            },
          ]),
        ),
      );
    if (path.endsWith('/rosters'))
      return Response.json(
        ids.map((id, i) => ({
          roster_id: i + 1,
          players: [id],
          reserve: [],
          settings: { wins: 0, losses: 0, ties: 12, fpts: 0, fpts_against: 0 },
        })),
      );
    if (path.endsWith('/users')) return Response.json([]);
    if (path.includes('/matchups/')) return Response.json(rows);
    if (path.includes('/projections/')) {
      const week = Number(path.match(/\/projections\/nfl\/\d+\/(\d+)/)[1]);
      const date = `${season}-12-${week === 13 ? '06' : '13'}`;
      return Response.json(
        Array.from({ length: 200 }, (_, i) => {
          const id = ids[i] ?? `filler${i}`;
          const missing =
            (i < 2 && !options.restored) || id === options.missing;
          return {
            player_id: id,
            team: 'WAS',
            opponent: 'TEN',
            date: missing ? null : date,
            stats: missing ? { adp_dd_ppr: 1000 } : { rec: 5 },
          };
        }),
      );
    }
    if (path.includes('espn.com')) {
      const date = path.match(/dates=(\d{4})(\d{2})(\d{2})/);
      return Response.json({
        events: [
          {
            id: date[0],
            date: `${date[1]}-${date[2]}-${date[3]}T18:00Z`,
            status: { type: { state: 'pre', completed: false } },
            competitions: [
              {
                competitors: [
                  { team: { abbreviation: 'WAS' } },
                  { team: { abbreviation: 'TEN' } },
                ],
              },
            ],
          },
        ],
      });
    }
    return Response.json({
      league_id: 'fixture-league',
      season: String(season),
      total_rosters: 12,
      settings: {
        playoff_week_start: 15,
        playoff_teams: 6,
        last_scored_leg: 12,
      },
      roster_positions: ['WR', 'BN'],
      scoring_settings: { rec: 1 },
    });
  };
  try {
    await run(() => buildInput('fixture-league'));
  } finally {
    globalThis.fetch = priorFetch;
  }
}

void test('documented unprojected absences permit a current forecast and disclose the exclusions', async () => {
  await withProjectionFeed({}, async (build) => {
    const input = await build();
    assert.equal(input.completedThrough, 12);
    assert.equal(input.fixtures.length, 12);
    for (const id of ['13301', '6803']) {
      const affected = input.lineups.filter((l) =>
        l.players.some((p) => p.id === id),
      );
      assert.equal(affected.length, 2);
      for (const lineup of affected) {
        assert.equal(lineup.players[0].available, false);
        assert.match(lineup.notes.join(' '), /Excluded while unprojected/);
        assert.match(lineup.notes.join(' '), /commanders.com/);
      }
    }
  });
});

void test('restored projections re-enable eligible players without retaining an exclusion note', async () => {
  await withProjectionFeed({ restored: true }, async (build) => {
    const input = await build();
    for (const lineup of input.lineups) {
      assert.equal(lineup.players[0].available, true);
      assert.equal(lineup.players[0].mean, 5);
      assert.doesNotMatch(lineup.notes.join(' '), /Excluded while unprojected/);
    }
  });
});

void test('unexplained missing projections still block publication and dated exceptions expire', async () => {
  await withProjectionFeed({ missing: 'wr0' }, async (build) => {
    await assert.rejects(build(), /Missing roster projection: wr0, Week 13/);
  });
  await withProjectionFeed({ season: 2027 }, async (build) => {
    await assert.rejects(
      build(),
      /Missing roster projection: Antonio Williams, Week 13/,
    );
  });
});
