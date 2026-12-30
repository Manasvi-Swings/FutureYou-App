import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { generateFutureLetter } from "../src/utils/futureLetter.js";

describe("generateFutureLetter", () => {
  it("includes completed habits, active goal, latest update, and completed goal", () => {
    const habits = [{ name: "Walk 20 min", done: true }];
    const goals = [
      {
        title: "Learn Rust",
        nextStep: "Finish chapter 4",
        completed: false,
        updates: [{ date: "2026-05-01", text: "Built a CLI tool" }]
      },
      { title: "Run 5k", nextStep: "", completed: true, updates: [] }
    ];

    const paragraphs = generateFutureLetter(habits, goals, 0, "encouraging");
    const joined = paragraphs.join(" ");
    assert.match(joined, /Walk 20 min/);
    assert.match(joined, /Learn Rust/);
    assert.match(joined, /Built a CLI tool/);
    assert.match(joined, /Run 5k/);
  });

  it("changes opening and closing copy across tones", () => {
    const encouraging = generateFutureLetter([], [], 0, "encouraging");
    const direct = generateFutureLetter([], [], 0, "direct");
    const reflective = generateFutureLetter([], [], 0, "reflective");
    assert.notEqual(encouraging[0], direct[0]);
    assert.notEqual(direct[0], reflective[0]);
  });
});
