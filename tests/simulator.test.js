import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateRoutineSimulation } from "../src/utils/simulator.js";

describe("calculateRoutineSimulation", () => {
  it("computes weekly deltas and waking-day balance accurately", () => {
    const result = calculateRoutineSimulation({
      study: 2,
      sleep: 8,
      exercise: 3,
      screen: 4
    });

    assert.equal(result.extraStudy, 3.5);
    assert.equal(result.screenSaved, 14);
    assert.equal(result.sleepDifference, 1);
    assert.equal(result.wakingHours, 16);
    assert.equal(result.isBalanced, true);
    assert.equal(result.routineDonut.length, 4);
    assert.equal(result.balanceDonut.length, 3);
  });

  it("flags unbalanced routines with a gentle adjustment message", () => {
    const result = calculateRoutineSimulation({
      study: 1,
      sleep: 5,
      exercise: 0,
      screen: 9
    });

    assert.equal(result.isBalanced, false);
    assert.match(result.message, /realistic adjustment/i);
  });
});
