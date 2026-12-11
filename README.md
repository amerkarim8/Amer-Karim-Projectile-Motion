# Amer Karim - Projectile Motion

Throwing a body at an angle, as a working page: the two components, the time of flight, the maximum
height, the range, where the body is and how fast it moves at any moment, the two angles that reach a
given range, and a horizontal throw off a height. The path is drawn from the same numbers.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The components**: `vx = v cos A` stays the same all the way, `vy = v sin A` falls by g every second.
- **Time of flight, maximum height and range**, with the drawing scaled to the actual path.
- **Position and velocity at a moment**, and the check that the body lands at the speed it was thrown.
- **The two launch angles** that reach a given range, refusing a range the speed cannot reach.
- **A horizontal throw off a height**: fall time, sideways distance and impact speed.
- Refusals: a launch angle outside 0 to 90 degrees, a negative time, a zero speed and text that is not a
  number all raise a clear message instead of a made-up answer.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js` and drawing the path.
- `test/projectile.test.mjs` - the suite.

## License

MIT, Amer Karim.