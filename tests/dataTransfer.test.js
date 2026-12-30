import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createBackupPayload, validateBackupPayload } from "../src/utils/dataTransfer.js";

describe("dataTransfer utilities", () => {
  it("round-trips a valid backup payload", () => {
    const payload = createBackupPayload({
      habits: [{ id: "h1", name: "Meditate", category: "Wellness", done: true }],
      goals: [{ id: "g1", title: "Write book", type: "Long-term", completed: false, updates: [] }],
      habitHistory: { "2026-05-03": 1 },
      letterArchive: [{ id: "l1", date: "2026-05-03", tone: "direct", source: "Local", text: "Hi" }],
      scenario: { study: 3, sleep: 8, exercise: 4, screen: 3 },
      theme: "night"
    });

    const result = validateBackupPayload(JSON.stringify(payload));
    assert.equal(result.ok, true);
    assert.equal(result.data.habits.length, 1);
    assert.equal(result.data.goals.length, 1);
    assert.equal(result.data.theme, "night");
  });

  it("rejects malformed JSON and empty objects", () => {
    assert.equal(validateBackupPayload("{bad").ok, false);
    assert.equal(validateBackupPayload("{}").ok, false);
    assert.equal(validateBackupPayload("[]").ok, false);
  });
});
