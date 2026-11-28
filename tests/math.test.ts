import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { linearRegression, predict, round } from "../src/lib/stats";
import {
  circularPermutations,
  combinations,
  combinationsWithRepetition,
  factorial,
  permutations,
  permutationsWithRepeats,
} from "../src/lib/combinatorics";
import { atLeastOne, combineEvents, complement } from "../src/lib/probability";

describe("linear regression", () => {
  it("matches the study-hours worked example", () => {
    const data = [
      { x: 2, y: 60 },
      { x: 4, y: 70 },
      { x: 6, y: 75 },
      { x: 8, y: 85 },
      { x: 10, y: 90 },
    ];
    const result = linearRegression(data);
    assert.ok(result);
    assert.equal(round(result.slope, 2), 3.75);
    assert.equal(round(result.intercept, 2), 53.5);
    assert.equal(round(result.r, 3), 0.993);
    assert.equal(round(result.r2, 3), 0.987);
    assert.equal(round(predict(result, 7), 2), 79.75);
  });

  it("matches the temperature vs jacket example", () => {
    const data = [
      { x: 10, y: 95 },
      { x: 15, y: 85 },
      { x: 20, y: 75 },
      { x: 25, y: 70 },
      { x: 30, y: 60 },
    ];
    const result = linearRegression(data);
    assert.ok(result);
    assert.equal(round(result.slope, 2), -1.7);
    assert.equal(round(result.intercept, 2), 111);
    assert.equal(round(predict(result, 22), 2), 73.6);
    assert.ok(result.r < 0);
  });

  it("rejects degenerate input", () => {
    assert.equal(linearRegression([]), null);
    assert.equal(linearRegression([{ x: 1, y: 2 }]), null);
    assert.equal(
      linearRegression([
        { x: 2, y: 1 },
        { x: 2, y: 5 },
      ]),
      null,
    );
  });
});

describe("counting rules", () => {
  it("computes permutations of officers", () => {
    assert.equal(permutations(8, 3), 336);
    assert.equal(permutations(5, 5), 120);
    assert.equal(permutations(3, 5), 0);
  });

  it("computes combinations of a committee", () => {
    assert.equal(combinations(8, 3), 56);
    assert.equal(combinations(10, 2), 45);
    assert.equal(combinations(5, 0), 1);
  });

  it("handles repeated letters in MATEMATIKA", () => {
    assert.equal(permutationsWithRepeats(10, [3, 2, 2]), 151200);
  });

  it("computes combinations with repetition", () => {
    assert.equal(combinationsWithRepetition(3, 4), 15);
    assert.equal(combinationsWithRepetition(5, 20), 10626);
  });
  it("handles circular arrangements", () => {
    assert.equal(circularPermutations(5), 24);
    assert.equal(factorial(6), 720);
  });
});

describe("probability of compound events", () => {
  it("uses the addition rule with an overlap", () => {
    const pair = combineEvents(0.6, 0.45, 0.25);
    assert.equal(round(pair.pUnion, 4), 0.8);
    assert.equal(round(pair.pAGivenB, 4), 0.5556);
    assert.equal(pair.independent, false);
    assert.equal(pair.mutuallyExclusive, false);
  });

  it("detects mutually exclusive events", () => {
    const pair = combineEvents(0.5, 1 / 6, 0);
    assert.equal(pair.mutuallyExclusive, true);
    assert.equal(round(pair.pUnion, 4), 0.6667);
  });

  it("detects independent events", () => {
    const pair = combineEvents(0.8, 0.7, 0.56);
    assert.equal(pair.independent, true);
    assert.equal(round(pair.pUnion, 4), 0.94);
  });

  it("computes complements and at-least-one", () => {
    assert.equal(complement(0.3), 0.7);
    assert.equal(round(atLeastOne([0.8, 0.7]), 4), 0.94);
  });
});
