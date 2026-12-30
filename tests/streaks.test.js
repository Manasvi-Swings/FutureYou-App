import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateStreak } from "../src/utils/streaks.js";

describe("calculateStreak", () => {
  it("counts consecutive days ending today", () => {
    const history = {
      "2026-05-01": 2,
      "2026-05-02": 1,
      "2026-05-03": 3
    };
    assert.equal(calculateStreak(history, "2026-05-03", 1), 3);
  });

  it("preserves an active streak ending yesterday when today is still 0", () => {
    const history = {
      "2026-05-01": 1,
      "2026-05-02": 2,
      "2026-05-03": 0
    };
    assert.equal(calculateStreak(history, "2026-05-03", 1), 2);
  });

  it("returns 0 when both today and yesterday miss the threshold", () => {
    const history = {
      "2026-05-01": 4,
      "2026-05-02": 0,
      "2026-05-03": 0
    };
    assert.equal(calculateStreak(history, "2026-05-03", 1), 0);
  });
});
