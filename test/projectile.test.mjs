import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const P = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the launch speed splits into two components", () => {
  const c = P.components(20, 30);
  close(c.vx, 20 * Math.cos(Math.PI / 6), 1e-12, "horizontal");
  close(c.vy, 10, 1e-12, "vertical, half of twenty at thirty degrees");
});

test("time of flight, height and range for a known throw", () => {
  close(P.timeOfFlight(20, 30), 2 * 10 / 9.8, 1e-12, "up and back down");
  close(P.maxHeight(20, 30), 100 / (2 * 9.8), 1e-12, "the top of the path");
  close(P.range(20, 30), 400 * Math.sin(Math.PI / 3) / 9.8, 1e-12, "the full range");
});

test("forty five degrees gives the longest range", () => {
  const best = P.range(20, 45);
  [15, 30, 60, 75].forEach(a => assert.ok(P.range(20, a) < best, `${a} degrees must fall short`));
  close(best, 400 / 9.8, 1e-12, "at forty five the range is v squared over g");
});

test("complementary angles reach the same range", () => {
  close(P.range(25, 30), P.range(25, 60), 1e-9, "thirty and sixty degrees land in the same place");
  close(P.range(25, 20), P.range(25, 70), 1e-9, "and twenty with seventy");
});

test("the position and the velocity at a moment", () => {
  const at = P.positionAt(20, 30, 1);
  close(at.x, 20 * Math.cos(Math.PI / 6), 1e-12, "horizontal distance after one second");
  close(at.y, 10 - 4.9, 1e-12, "height after one second");
  const v = P.velocityAt(20, 30, 1);
  close(v.vy, 10 - 9.8, 1e-12, "the vertical speed has dropped");
  close(v.vx, at.x, 1e-12, "the horizontal speed never changes");
  close(P.velocityAt(20, 30, P.timeOfFlight(20, 30)).speed, 20, 1e-9, "it lands at the speed it was thrown");
});

test("the two angles that reach a given range", () => {
  const r = P.range(20, 45);
  const a = P.anglesForRange(20, r);
  close(a.low, 45, 1e-9, "the only angle at the maximum range");
  const b = P.anglesForRange(20, P.range(20, 30));
  close(b.low, 30, 1e-9, "the low one");
  close(b.high, 60, 1e-9, "the high one");
  assert.throws(() => P.anglesForRange(5, 100), /مش ممكن/);
});

test("a body thrown horizontally off a height", () => {
  const h = P.horizontalThrow(20, 10);
  close(h.time, Math.sqrt(40 / 9.8), 1e-12, "the fall time");
  close(h.distance, 10 * h.time, 1e-12, "how far it travels sideways");
  close(h.impactSpeed, Math.sqrt(100 + (9.8 * h.time) ** 2), 1e-9, "the speed at the ground");
});

test("nonsense input is refused, not guessed", () => {
  assert.throws(() => P.range(0, 30), /أكبر من صفر/);
  assert.throws(() => P.range(20, 90), /بين صفر و90/);
  assert.throws(() => P.range(20, 0), /بين صفر و90/);
  assert.throws(() => P.positionAt(20, 30, -1), /سالب/);
  assert.throws(() => P.timeOfFlight("abc", 30), /مش رقم/);
});