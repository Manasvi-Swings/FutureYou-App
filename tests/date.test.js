import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseDateKey, shiftDateKey, toDateKey } from "../src/utils/date.js";

describe("date utilities", () => {
  it("formats a Date into YYYY-MM-DD", () => {
    const date = new Date(2026, 0, 5);
    assert.equal(toDateKey(date), "2026-01-05");
  });

  it("parses valid YYYY-MM-DD keys and rejects invalid ones", () => {
    const parsed = parseDateKey("2026-11-23");
    assert.equal(parsed.getFullYear(), 2026);
    assert.equal(parsed.getMonth(), 10);
    assert.equal(parsed.getDate(), 23);
    assert.equal(parseDateKey("not-a-date"), null);
  });

  it("shifts date keys across month and year boundaries", () => {
    assert.equal(shiftDateKey("2026-12-31", 1), "2027-01-01");
    assert.equal(shiftDateKey("2026-03-01", -1), "2026-02-28");
  });
});
