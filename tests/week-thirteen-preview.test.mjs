import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  weekThirteenReports,
  weekThirteenPublishedAt,
} from '../lib/data/newsletters/2026-week-13.ts';
import { getMatchupNewsletter } from '../lib/data/matchup-newsletters.ts';
import { getMatchOfTheWeek } from '../lib/data/match-of-the-week.ts';
import {
  getClubhouseEditorial,
  getLeadBesideTicket,
} from '../lib/data/clubhouse-editorial.ts';
import { getPreviewTalkingPoints } from '../lib/data/preview-talking-points.ts';
import { sundayKickoffForWeek } from '../lib/predictions/rules.ts';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const evidence = read('../docs/research/2026-week-13-friday-sleeper.json');
const audit = read('../docs/research/2026-week-13-friday-audit.json');
const odds = read('../lib/data/experiments/odds-week-thirteen.json');
const now = Date.parse(weekThirteenPublishedAt);
const data = {
  leagueId: evidence.leagueId,
  season: evidence.season,
  week: 13,
  finalized: false,
  matchups: weekThirteenReports.map((entry) => ({
    sleeperMatchupId: entry.sleeperMatchupId,
    home: { rosterId: entry.homeRosterId },
    away: { rosterId: entry.awayRosterId },
    preview: entry.preview,
  })),
};

void test('Week 13 Friday reports match live fixtures, projections and publication gates', () => {
  assert.equal(weekThirteenReports.length, 6);
  assert.equal(
    new Set(weekThirteenReports.map((r) => r.sleeperMatchupId)).size,
    6,
  );
  assert.ok(now >= Date.parse(evidence.fetchedAt));
  assert.ok(now > Date.parse(evidence.firstKickoff));
  const week = audit.weeks.find((w) => w.week === 13);
  assert.equal(
    sundayKickoffForWeek(2026, 13).toISOString(),
    new Date(week.locks_at).toISOString(),
  );
  for (const entry of weekThirteenReports) {
    const pair = evidence.teams.filter(
      (t) => t.fixture === entry.sleeperMatchupId,
    );
    const ballot = audit.matchups.find(
      (m) =>
        m.prediction_week_id === week.id &&
        m.sleeper_matchup_id === entry.sleeperMatchupId,
    );
    assert.deepEqual(
      [entry.homeRosterId, entry.awayRosterId],
      pair.map((t) => t.id),
    );
    assert.deepEqual(
      [entry.homeRosterId, entry.awayRosterId],
      [ballot.home_roster_id, ballot.away_roster_id],
    );
    assert.equal(entry.preview.homeProjection, pair[0].projection);
    assert.equal(entry.preview.awayProjection, pair[1].projection);
    assert.ok(pair.some((t) => t.id === entry.preview.pickRosterId));
    assert.match(
      entry.preview.summary,
      /Friday.*after Kansas City–Los Angeles/,
    );
    assert.equal(
      getMatchupNewsletter(entry, undefined, now).preview,
      entry.preview,
    );
    assert.equal(getMatchupNewsletter(entry, undefined, now - 1).preview, null);
    assert.equal(getMatchupNewsletter(entry, undefined, now).review, null);
  }
  const feature = getMatchOfTheWeek(data, undefined, now);
  assert.deepEqual(
    [feature.sleeperMatchupId, feature.homeRosterId, feature.awayRosterId],
    [4, 6, 8],
  );
  assert.equal(getMatchOfTheWeek(data, undefined, now - 1), null);
  const editorial = getClubhouseEditorial(data, null, now);
  assert.equal(editorial.lead.matchup.sleeperMatchupId, 4);
  assert.notEqual(getLeadBesideTicket(editorial).matchup.sleeperMatchupId, 4);
  assert.equal(editorial.ranking.week, 13);
  assert.notDeepEqual(editorial.talkingPoints, editorial.ranking.talkingPoints);
  assert.match(
    editorial.talkingPoints[2].text,
    /18:00 Irish time on Sunday 6 December/,
  );
  assert.equal(getPreviewTalkingPoints(data, now - 1), null);
  assert.equal(
    getPreviewTalkingPoints({ ...data, finalized: true }, now),
    null,
  );
  assert.equal(getPreviewTalkingPoints({ ...data, week: 14 }, now), null);
});

void test('Week 13 prices retain completed starters and exclude locked bench players and byes', () => {
  assert.equal(odds.week, 13);
  assert.equal(odds.lineupBasis, 'best');
  assert.equal(odds.matchups.length, 6);
  const round = (n) => Math.round(n * 100) / 100;
  for (const matchup of odds.matchups) {
    assert.deepEqual(
      matchup.teams.map((t) => t.id),
      evidence.teams.filter((t) => t.fixture === matchup.id).map((t) => t.id),
    );
    for (const team of matchup.teams) {
      const source = evidence.teams.find((t) => t.id === team.id);
      const locked = source.starters.filter((p) => p.date === '2026-12-03');
      assert.equal(team.banked, source.points);
      assert.equal(
        team.banked,
        round(locked.reduce((sum, p) => sum + p.actual, 0)),
      );
      assert.equal(team.adjustedLineup.length, 9);
      assert.equal(new Set(team.adjustedLineup.map((p) => p.name)).size, 9);
      assert.deepEqual(
        team.adjustedLineup
          .filter((p) => p.locked)
          .map((p) => p.name)
          .sort(),
        locked.map((p) => p.name).sort(),
      );
      for (const player of team.adjustedLineup) {
        const original = [...source.starters, ...source.bench].find(
          (p) => p.name === player.name,
        );
        assert.ok(original, player.name);
        if (player.locked) {
          assert.equal(player.points, original.actual);
          assert.equal(player.fromBench, false);
        } else {
          assert.ok(
            !['Out', 'IR', 'PUP', 'Sus'].includes(original.status),
            player.name,
          );
          assert.notEqual(original.ppr, null, player.name);
          assert.ok(original.date > '2026-12-03', player.name);
        }
      }
      assert.equal(
        team.adjustedTotal,
        round(team.adjustedLineup.reduce((sum, p) => sum + p.points, 0)),
      );
    }
  }
});
