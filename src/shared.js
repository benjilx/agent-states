// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
// Easing, dots, rings, and shapes that more than one set draws with.
import { INKC, G } from "./pen.js";
const PI = Math.PI;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, p) => a + (b - a) * p;
const pr = (t, a, d) => clamp((t - a) / d);
const sst = (p) => {
  p = clamp(p);
  return p * p * p * (p * (6 * p - 15) + 10);
};
function bez(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  return (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let lo = 0, hi = 1, s = p;
    for (let i = 0; i < 36; i++) {
      s = (lo + hi) / 2;
      if (((ax * s + bx) * s + cx) * s < p) lo = s;
      else hi = s;
    }
    return ((ay * s + by) * s + cy) * s;
  };
}
const outE = bez(0.16, 1, 0.3, 1);
const disc = (c, x, y, r, col) => {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fillStyle = col;
  c.fill();
};
const alpha = (c, a, fn) => {
  if (a <= 3e-3) return;
  c.save();
  c.globalAlpha *= Math.min(1, a);
  fn();
  c.restore();
};
const LW = 3.3;
const DR = 4.3;
const dot = (c, x, y, r = DR, sx = 1, sy = 1) => {
  if (r <= 0.05) return;
  c.beginPath();
  c.ellipse(x, y, r * sx, r * sy, 0, 0, 7);
  c.fillStyle = INKC;
  c.fill();
};
const line = (c, col, lw = LW) => {
  c.lineWidth = lw;
  c.strokeStyle = col;
  c.lineCap = c.lineJoin = "round";
  c.stroke();
};
const md = (a, n) => (a % n + n) % n;
const hop = (p) => 4 * p * (1 - p);
const eio3 = (p) => {
  p = clamp(p);
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
};
const CYC = 6;
const kick = (z, d = 9, w = 22) => z > 0 ? Math.exp(-z * d) * Math.sin(z * w) : 0;
const swell = (z, tau) => z <= 0 ? 0 : z / tau * (z / tau) * Math.exp(2 - 2 * z / tau);
const Lseg = (c, x0, y0, x1, y1, col, lw = LW) => {
  c.beginPath();
  c.moveTo(x0, y0);
  c.lineTo(Math.hypot(x1 - x0, y1 - y0) < 0.1 ? x0 + 0.1 : x1, y1); // a line with no length is a dot, but only Safari draws it
  line(c, col, lw);
};
const Rng = (c, x, y, R, col, lw = LW, a0 = 0, a1 = 7) => {
  if (R <= 0.2 || a1 - a0 < 0.01) return;
  c.beginPath();
  c.arc(x, y, R, a0, a1);
  line(c, col, lw);
};
const bnc = (z, h, T = 0.26, d = 4.5) => z <= 0 ? 0 : h * Math.abs(Math.sin(z * PI / T)) * Math.exp(-z * d) * (1 - sst(pr(z, 2 * T, T)));
const DQ = (o, e, a, d) => sst(pr(e, a, d)) - sst(pr(e, o.D, 0.26));
const pulse = (a) => a <= 0 ? 0 : sst(a / 0.13) * Math.exp(-Math.max(0, a - 0.13) / 0.13);
const polyAt = (P, h) => {
  for (let i = 0; i < P.length - 1; i++) {
    const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
    if (h <= L || i === P.length - 2) {
      const k = clamp(h / L);
      return [mix(P[i][0], P[i + 1][0], k), mix(P[i][1], P[i + 1][1], k), i];
    }
    h -= L;
  }
};
const polyLen = (P) => P.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - P[i][0], q[1] - P[i][1]), 0);
const seg2 = (p) => mix(p, sst(p), 0.6);
const sq = (c, x, y, S, R, col, dash) => {
  c.save();
  if (dash) c.setLineDash(dash);
  c.beginPath();
  c.roundRect(x - S / 2, y - S / 2, S, S, R);
  line(c, col);
  c.restore();
};
const hm = (p, v) => 3 * p * p - 2 * p * p * p + v * (p * p * p - 2 * p * p + p);
const RT5 = 0.5;
const zr = (r) => sst(clamp(r / RT5));
const ph = (e, per) => md(e, per) / per;
const sin2 = (p) => {
  const s = Math.sin(PI * clamp(p));
  return s * s;
};
const OMG = 2 * PI / 1.2;
const swing = (e, r) => r >= 0 ? OMG * r * r / (2 * RT5) : OMG * (e + 3.6) + OMG * RT5 / 2;
const amt = (e, r, k = 2.4) => r >= 0 ? zr(r) : e < 0 ? 1 : Math.exp(-Math.pow(e * k, 2));
const KK = (work, r, e, t0, k = 0.14) => 1 + (work || r >= 0 ? 0 : k * kick(e - t0));
const nF = (e, r, d = 0.44, t0 = 0.02) => r >= 0 ? 1 - zr(r) : e < 0 ? 0 : eio3(pr(e, t0, d));
const nW = (e) => e < 0 ? sin2(ph(e, 1.2)) : 0;
const nC = (o, c, e, w) => G(c, clamp(DQ(o, e, w, 0.22)));
const nd = (c, x, y, rr, col) => {
  if (rr > 0.08) disc(c, x, y, rr, col);
};
const nM = (o, c, e, r, x, y, t0, k = 0.14) => dot(c, x, y, DR * KK(e < 0, r, e, t0, k));
export {
  CYC,
  DQ,
  DR,
  KK,
  LW,
  Lseg,
  OMG,
  PI,
  RT5,
  Rng,
  alpha,
  amt,
  bez,
  bnc,
  clamp,
  disc,
  dot,
  eio3,
  hm,
  hop,
  kick,
  line,
  md,
  mix,
  nC,
  nF,
  nM,
  nW,
  nd,
  outE,
  ph,
  polyAt,
  polyLen,
  pr,
  pulse,
  seg2,
  sin2,
  sq,
  sst,
  swell,
  swing,
  zr
};
