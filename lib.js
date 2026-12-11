// Amer Karim Projectile Motion - range, height, time of flight and the velocity at any moment (no DOM)
(function (root) {
  'use strict';
  var G = 9.8;
  var D2R = Math.PI / 180;

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function launchAngle(v) {
    var a = real(v, 'زاوية القذف');
    if (a <= 0 || a >= 90) throw new Error('زاوية القذف لازم تكون بين صفر و90 درجة');
    return a;
  }
  function gravity(g) { return g === undefined ? G : pos(g, 'g'); }

  function components(speed, angleDeg) {
    var v = pos(speed, 'السرعة'), a = launchAngle(angleDeg) * D2R;
    return { vx: v * Math.cos(a), vy: v * Math.sin(a) };
  }

  function timeOfFlight(speed, angleDeg, g) {
    var c = components(speed, angleDeg);
    return 2 * c.vy / gravity(g);
  }
  function maxHeight(speed, angleDeg, g) {
    var c = components(speed, angleDeg);
    return c.vy * c.vy / (2 * gravity(g));
  }
  function range(speed, angleDeg, g) {
    var v = pos(speed, 'السرعة'), a = launchAngle(angleDeg) * D2R;
    return v * v * Math.sin(2 * a) / gravity(g);
  }

  // Where the body is at a moment, and how fast it is moving then
  function positionAt(speed, angleDeg, t, g) {
    var c = components(speed, angleDeg), gg = gravity(g), time = real(t, 'الزمن');
    if (time < 0) throw new Error('الزمن مش ممكن يكون سالب');
    return { x: c.vx * time, y: c.vy * time - 0.5 * gg * time * time };
  }
  function velocityAt(speed, angleDeg, t, g) {
    var c = components(speed, angleDeg), gg = gravity(g), time = real(t, 'الزمن');
    if (time < 0) throw new Error('الزمن مش ممكن يكون سالب');
    var vy = c.vy - gg * time;
    return { vx: c.vx, vy: vy, speed: Math.sqrt(c.vx * c.vx + vy * vy), angle: Math.atan2(vy, c.vx) / D2R };
  }

  // The two launch angles that reach a given range with a given speed, when it can be reached at all
  function anglesForRange(speed, wantedRange, g) {
    var v = pos(speed, 'السرعة'), r = pos(wantedRange, 'المدى'), gg = gravity(g);
    var s = r * gg / (v * v);
    if (s > 1 + 1e-12) throw new Error('المدى ده مش ممكن بالسرعة دي');
    var twoA = Math.asin(Math.min(1, s)) / D2R;
    return { low: twoA / 2, high: 90 - twoA / 2 };
  }

  // A body thrown horizontally off a height: how long it falls and how far it goes
  function horizontalThrow(height, speed, g) {
    var h = pos(height, 'الارتفاع'), v = pos(speed, 'السرعة'), gg = gravity(g);
    var t = Math.sqrt(2 * h / gg);
    return { time: t, distance: v * t, impactSpeed: Math.sqrt(v * v + (gg * t) * (gg * t)) };
  }

  var api = {
    G: G,
    components: components,
    timeOfFlight: timeOfFlight,
    maxHeight: maxHeight,
    range: range,
    positionAt: positionAt,
    velocityAt: velocityAt,
    anglesForRange: anglesForRange,
    horizontalThrow: horizontalThrow
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Projectile = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);