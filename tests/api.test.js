import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildLetterPrompt,
  sanitizeText,
  validateLetterPayload
} from "../api/generate-letter.js";

describe("generate-letter API helpers", () => {
  it("sanitizes whitespace and clamps long text", () => {
    assert.equal(sanitizeText("  hello   world \n "), "hello world");
    assert.equal(sanitizeText("a".repeat(250), 10).length, 10);
  });

  it("validates payload structure and falls back to encouraging tone", () => {
    const result = validateLetterPayload({
      tone: "unknown",
      habits: [{ name: "  Stretch  ", category: "Health", done: true }],
      goals: [{ title: "Build portfolio", type: "Long-term", nextStep: "Design hero" }]
    });

    assert.equal(result.ok, true);
    assert.equal(result.tone, "encouraging");
    assert.equal(result.habits[0].name, "Stretch");
    assert.equal(result.goals[0].type, "Long-term");
  });

  it("rejects invalid JSON and non-object payloads", () => {
    assert.equal(validateLetterPayload("{bad").ok, false);
    assert.equal(validateLetterPayload([]).ok, false);
  });

  it("builds a prompt reflecting habits, goals, and selected tone", () => {
    const prompt = buildLetterPrompt({
      tone: "direct",
      habits: [{ name: "Study", done: true }],
      goals: [{ title: "Ship v1", nextStep: "Run tests", completed: false, updates: [] }]
    });

    assert.match(prompt, /zero fluff/i);
    assert.match(prompt, /Study/);
    assert.match(prompt, /Ship v1/);
  });
});
