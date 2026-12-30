import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { readStorage, removeStorage, writeStorage } from "../src/utils/storage.js";

const originalDescriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");

beforeEach(() => {
  const store = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, val) => store.set(key, String(val)),
      removeItem: (key) => store.delete(key)
    }
  });
});

afterEach(() => {
  if (originalDescriptor) {
    Object.defineProperty(globalThis, "localStorage", originalDescriptor);
  } else {
    delete globalThis.localStorage;
  }
});

describe("storage utilities", () => {
  it("writes, reads, and removes JSON values safely", () => {
    assert.equal(writeStorage("k", { count: 3 }), true);
    assert.deepEqual(readStorage("k", null), { count: 3 });
    assert.equal(removeStorage("k"), true);
    assert.equal(readStorage("k", "fallback"), "fallback");
  });

  it("returns fallback when stored JSON is malformed", () => {
    globalThis.localStorage.setItem("broken", "{not-json");
    assert.deepEqual(readStorage("broken", []), []);
  });
});
