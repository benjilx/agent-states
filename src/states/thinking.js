// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, LW, Lseg, OMG, PI, RT5, Rng, alpha, clamp, disc, dot, eio3, hm, kick, line, mix, outE, ph, pr, sin2, sst, zr } from "../shared.js";
export const analyzing = { beat: 1.2, a: "Analyzing", b: "Analyzed", keep: 6, w: 0.4, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const S = 9, FIN = [1, 2, 2], work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.4, 0.22)));
  for (let k = 0; k < 3; k++) {
    const x = (k - 1) * S, top = k < 2 ? 3 : 2;
    const h = r >= 0 ? mix(FIN[k], 1, zr(r)) : work ? 1 + (top - 1) * sin2((u - 0.04 - k * 0.2) / 0.5) : mix(1, FIN[k], outE(pr(e, 0.02 + k * 0.06, 0.3)));
    const n = k < 2 ? 3 : 2;
    for (let j = 0; j < n; j++) {
      const a = k === 2 ? j ? clamp(h - 1) : 1 : clamp(h - j);
      if (a > 0.03) disc(c, x, S - j * S, 2.4 * sst(a), col);
    }
    if (k === 2) dot(c, x, S - h * S, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.4))));
  }
} };
export const deciding = { beat: 1.2, a: "Deciding", b: "Decided", keep: 5, w: 0.44, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const J = [-5, 0], U = [15, -12], Lo = [15, 12], work = e < 0, u = ph(e, 1.2), z = zr(r), f = eio3(pr(e, 0.02, 0.44)), col = G(c, clamp(DQ(this, e, 0.44, 0.22)));
  const s = Math.pow(Math.sin(2 * PI * u), 3), T = s >= 0 ? U : Lo, k = r >= 0 ? 1 - z : work ? 0.5 * Math.abs(s) : f, B = r >= 0 || !work ? U : T, x = mix(J[0], B[0], k), y = mix(J[1], B[1], k);
  const lo = r >= 0 ? z : work ? 1 : 1 - sst(pr(e, 0.05, 0.3));
  Lseg(c, -19, 0, J[0], 0, col);
  Lseg(c, J[0], J[1], U[0], U[1], col);
  disc(c, U[0], U[1], 2.7, col);
  if (lo > 0.02) alpha(c, lo, () => {
    Lseg(c, J[0], J[1], Lo[0], Lo[1], G(c, 0));
    disc(c, Lo[0], Lo[1], 2.7, G(c, 0));
  });
  dot(c, x, y, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.44))));
} };
export const drafting = { beat: 1.2, a: "Drafting", b: "Drafted", keep: 5, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const at = (s) => [-20 + 40 * s, -6.5 * Math.sin(s * 3 * PI)], work = e < 0, g = r >= 0 ? 1 - zr(r) : work ? sin2(ph(e, 1.2)) : eio3(pr(e, 0.02, 0.5)), col = G(c, clamp(DQ(this, e, 0.48, 0.22)));
  if (g > 0.01) {
    c.beginPath();
    for (let i = 0; i <= 48; i++) {
      const p2 = at(g * i / 48);
      i ? c.lineTo(p2[0], p2[1]) : c.moveTo(p2[0], p2[1]);
    }
    c.lineJoin = "round";
    line(c, col);
  }
  const p = at(g);
  dot(c, p[0], p[1], DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.5))));
} };
export const solving = { beat: 1.2, a: "Solving", b: "Solved", keep: 4, w: 0.95, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 12, RO = 20.5, GW = 0.66, TOP = -PI / 2, T = 0.95, work = e < 0, th0 = TOP + OMG * RT5 / 2, DL = 2 * PI - OMG * RT5 / 2, q = clamp(DQ(this, e, 0.95, 0.22));
  const th = r >= 0 ? TOP + OMG * r * r / (2 * RT5) : work ? th0 + OMG * (e + 3.6) : th0 + DL * hm(clamp(e / T), OMG * T / DL), rad = r >= 0 ? mix(R, RO, sst(pr(r, 0, 0.3))) : work ? RO : mix(RO, R, eio3(pr(e, 0.62, 0.36)));
  Rng(c, 0, 0, R, G(c, q), LW, TOP + GW, TOP + 2 * PI - GW);
  dot(c, rad * Math.cos(th), rad * Math.sin(th), DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.98))));
} };
export const brainstorming = { beat: 1.2, a: "Brainstorming", b: "Brainstormed", keep: 10, w: 0.36, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const P = [[-17, -7], [-5, -17], [11, -14], [18, 2], [8, 16], [-11, 13]], ORD = [0, 3, 1, 4, 2, 5], work = e < 0, u = ph(e, 1.2), z = zr(r), q = clamp(DQ(this, e, 0.34, 0.22));
  P.forEach(([x, y], k) => {
    const s = r >= 0 ? 1 - z : work ? sin2((u - 0.05 - ORD[k] * 0.14) / 0.25) : outE(pr(e, 0.03 * ORD[k], 0.26));
    if (s > 0.03) disc(c, x, y, 2.9 * s, G(c, q));
  });
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.3))));
} };
export const summarizing = { beat: 1.2, a: "Summarizing", b: "Summarized", keep: 8, w: 0.4, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const work = e < 0, k = r >= 0 ? 1 - zr(r) : work ? 0.2 * sin2(ph(e, 1.2)) : eio3(pr(e, 0.02, 0.4)), col = G(c, clamp(DQ(this, e, 0.4, 0.22)));
  for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) {
    if (!i && !j) continue;
    const keep = !j && Math.abs(i) === 1, far = Math.abs(i) === 2;
    const x = far ? i * mix(9, 4.5, k) : i * 9, y = j * 10 * (1 - k), a = keep ? 1 : 1 - sst(clamp((k - 0.55) / 0.4));
    if (a > 0.03) disc(c, x, y, 2.4 * (keep ? 1 + 0.12 * k : a), col);
  }
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.42))));
} };

export default { analyzing, deciding, drafting, solving, brainstorming, summarizing };
