import test from "node:test";
import assert from "node:assert/strict";
import {
  serializedUtf8Bytes,
  assertChronicleResourceLimits,
  assertContinuityResourceLimits
} from "../../src/nexo/core/resource-limits.mjs";

const oracle = value => Buffer.byteLength(JSON.stringify(value, null, 2) + "\n");
const blank = { missions: [], attempts: [], executions: [], doNotRepeat: [], effectJournal: [] };

test("measurement never encodes a whole container or a large string at once", () => {
  const value = { entries: [{ content: "é".repeat(100000) }] };
  const expected = oracle(value);
  const original = JSON.stringify;
  let containers = 0;
  let largest = 0;
  try {
    JSON.stringify = function (part, ...args) {
      if (part !== null && typeof part === "object") containers++;
      if (typeof part === "string") largest = Math.max(largest, part.length);
      return original(part, ...args);
    };
    assert.equal(serializedUtf8Bytes(value), expected);
  } finally {
    JSON.stringify = original;
  }
  assert.equal(containers, 0);
  assert.ok(largest <= 4096);
});

for (const [name, count, check, code] of [
  ["Continuity", 16, rows => assertContinuityResourceLimits({ ...blank, doNotRepeat: rows }, 12),
    "NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED"],
  ["Chronicle", 32, rows => assertChronicleResourceLimits({ entries: rows }),
    "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED"]
]) {
  test(name + " stops before visiting records beyond the document budget", () => {
    const content = "a".repeat(262144);
    const rows = Array.from({ length: count * 4 }, (_, i) => ({ operationKey: String(i), content }));
    let reads = 0;
    // An observation point only in this direct helper test, never persisted.
    rows.push({ get content() { reads++; return "tail"; } });
    assert.throws(() => check(rows), { code });
    assert.equal(reads, 0);
  });
}

test("exact pretty JSON, escapes, surrogate pairs split at chunk boundaries and final LF", () => {
  assert.equal(serializedUtf8Bytes({}), 3);
  assert.equal(serializedUtf8Bytes({ a: 1 }), 13);
  const controls = Array.from({ length: 32 }, (_, i) => String.fromCharCode(i)).join("");
  const shared = { é: [null, 0, true, {}, [], -0, false, 1e-9, 1e25, Number.MAX_SAFE_INTEGER] };
  for (const n of [0, 4094, 4095, 4096, 8191, 8192]) {
    const s = "x".repeat(n) + "🧭" + controls + "\"\\\ud800x\udfff漢字\u2028";
    for (const item of [s, { [s]: s, nested: [shared, shared] }, [s, {}, [], null],
      { omitted: undefined, list: [, undefined, NaN, Infinity] }, Object.create(null)]) {
      assert.equal(serializedUtf8Bytes(item), oracle(item));
    }
  }
  const cycle = [];
  cycle.push(cycle);
  assert.throws(() => serializedUtf8Bytes(cycle), TypeError);
  assert.throws(() => serializedUtf8Bytes({ n: 1n }), TypeError);
});

test("deterministic differential check on 2000 nested JSON values", () => {
  let seed = 0xdec28;
  const pick = n => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) >>> 8) % n;
  function make(depth) {
    const kind = pick(depth ? 6 : 4);
    if (kind === 0) return null;
    if (kind === 1) return Boolean(pick(2));
    if (kind === 2) return (pick(99999) - 50000) / 7;
    if (kind === 3) return String.fromCharCode(pick(65536), pick(32)) + "界🍃";
    const children = Array.from({ length: pick(6) }, () => make(depth - 1));
    return kind === 4 ? children : Object.fromEntries(children.map((v, i) => ["key\n" + i, v]));
  }
  for (let i = 0; i < 2000; i++) {
    const value = make(6);
    assert.equal(serializedUtf8Bytes(value), oracle(value), "sample " + i);
  }
});
