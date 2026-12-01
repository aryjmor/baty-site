import { test } from "node:test";
import assert from "node:assert/strict";
import { computeLivingScore, computeLifestyleMatch, dbSum } from "../src/lib/scoring/engine";
import type { Indicator } from "../src/lib/scoring/types";
import { buildProfile, emptyAnswers } from "../src/lib/lifestyle/profile";
import { annualHours } from "../src/components/home/TimeCalculator";

const ind = (id: string, dimension: Indicator["dimension"], value: number | string): Indicator => ({ id, dimension, label: id, value, source: "test", verification: "estimated", confidence: "medium" });

test("missing data never yields a positive score", () => {
  const r = computeLivingScore([]);
  assert.equal(r.score, null);
  for (const d of Object.values(r.dimensions)) assert.equal(d.score, null);
});

test("aggregate requires at least 3 dimensions", () => {
  const two = computeLivingScore([ind("noise.road.day", "silence", 50), ind("light.facade.best", "light", 700)]);
  assert.equal(two.score, null);
  assert.equal(two.available, 2);
  const three = computeLivingScore([ind("noise.road.day", "silence", 50), ind("light.facade.best", "light", 700), ind("time.transport.class", "time", "A - très bonne desserte")]);
  assert.notEqual(three.score, null);
});

test("silence is monotonic and bounded", () => {
  const quiet = computeLivingScore([ind("noise.road.day", "silence", 40)]).dimensions.silence.score!;
  const loud = computeLivingScore([ind("noise.road.day", "silence", 72)]).dimensions.silence.score!;
  assert.equal(quiet, 100);
  assert.equal(loud, 0);
});

test("energetic dB sum", () => {
  assert.ok(Math.abs(dbSum(60, 60) - 63.01) < 0.02);
});

test("lifestyle match is distinct and needs coverage", () => {
  const living = computeLivingScore([ind("noise.road.day", "silence", 45), ind("light.facade.best", "light", 300), ind("time.transport.class", "time", "A")]);
  const silenceLover = computeLifestyleMatch(living, { silence: 3, light: 0, nature: 0, time: 0, comfort: 0 }).match;
  const lightLover = computeLifestyleMatch(living, { silence: 0, light: 3, nature: 0, time: 0, comfort: 0 }).match;
  assert.ok(silenceLover! > lightLover!);
  assert.equal(computeLifestyleMatch(living, { silence: 0, light: 0, nature: 3, time: 0, comfort: 1 }).match, null);
});

test("profile is deterministic and weights sum ~100", () => {
  const a = { ...emptyAnswers(), project: "primary" as const, priorities: { silence: 2 as const, nature: 1 as const, commute: 1 as const } };
  const p1 = buildProfile(a), p2 = buildProfile(a);
  assert.deepEqual(p1, p2);
  assert.equal(p1.dominant, "silence");
  const sum = Object.values(p1.weights).reduce((x, y) => x + y, 0);
  assert.ok(sum >= 99 && sum <= 101);
});

test("commute arithmetic (45 vs 25 min, 5 d, 46 w ≈ 153 h)", () => {
  assert.equal(Math.round(annualHours(45, 5, 46) - annualHours(25, 5, 46)), 153);
});
