import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { generateDailyNote } from "../src/utils/dailyNote.js";

describe("generateDailyNote", () => {
  it("returns gentle default copy when there is no activity", () => {
    const note = generateDailyNote([], [], "2026-05-01");
    assert.match(note, /perfect plan/i);
  });

  it("references completed habits and active goals deterministically by date", () => {
    const habits = [{ name: "Read", done: true }];
    const goals = [{ title: "Ship MVP", nextStep: "Write tests", completed: false, updates: [] }];
    const first = generateDailyNote(habits, goals, "2026-05-01");
    const second = generateDailyNote(habits, goals, "2026-05-02");
    assert.ok(first.length > 0);
    assert.ok(second.length > 0);
    assert.notEqual(first, second);
  });
});
