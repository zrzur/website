import assert from "node:assert/strict";
import test from "node:test";
import { scrubRange } from "../src/motion.ts";

test("a part moves from the lower edge of the screen to its mark", () => {
  assert.deepEqual(scrubRange("1 .5", 2000, 400, 800, 9000), [1200, 1600]);
});
test("a part of the first screen starts from rest", () => {
  const [from, to] = scrubRange("1 .16", 680, 700, 900, 9000);
  assert.equal(from, 0);
  assert.ok(to > 500);
});
test("the last part of the page finishes its movement", () => {
  const [from, to] = scrubRange("1 .3", 9500, 300, 900, 9000);
  assert.equal(to, 9000);
  assert.ok(from < to);
});
test("the first words leave with their own height", () => {
  assert.deepEqual(scrubRange("out", 0, 600, 900, 9000), [0, 510]);
});
