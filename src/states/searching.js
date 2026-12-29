// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { C, G } from "../pen.js";
import { CYC, DQ, DR, LW, Lseg, PI, Rng, clamp, disc, dot, eio3, kick, line, md, mix, outE, pr, sst, swell } from "../shared.js";
function spr(tau, w = 16, z = 0.75) {
  if (tau <= 0) return 0;
  if (Math.exp(-z * w * tau) < 12e-4) return 1;
  if (z >= 1) return 1 - Math.exp(-w * tau) * (1 + w * tau);
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * tau) * (Math.cos(wd * tau) + z * w / wd * Math.sin(wd * tau));
}
export const finding = { a: "Finding", b: "Found", keep: 1, w: 0.46, W: 3, D: 2.3, draw(c, e, r = -1) {
  const R = 9.5, T = [10, 10], O = [-8, -2], A = 9, om = 2 * PI / 3, L0 = [O[0] + A, O[1]], RT = CYC - this.W - this.D, VY = A * om;
  let lx, ly;
  if (r >= 0) {
    const p = clamp(r / RT), h = p * p * (3 - 2 * p);
    lx = mix(T[0], L0[0], h);
    ly = mix(T[1], L0[1], h) + VY * RT * (p * p * p - p * p);
  } else if (e < 0) {
    lx = O[0] + A * Math.cos(om * (e + this.W));
    ly = O[1] + A * Math.sin(om * (e + this.W));
  } else {
    const h = eio3(pr(e, 0, 0.52));
    lx = mix(L0[0], T[0], h);
    ly = mix(L0[1], T[1], h) + VY * e * Math.exp(-e * 9);
  }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
    let x = -20 + 10 * i, y = -10 + 10 * j;
    const hit = x === T[0] && y === T[1], dx = x - lx, dy = y - ly, d = Math.hypot(dx, dy), m = 1 - sst(pr(d, R * 0.25, R * 0.6));
    if (d > 0.01) {
      const u = 2.6 * Math.sin(PI * clamp(d / (R + 2.5)));
      x += dx / d * u;
      y += dy / d * u;
    }
    if (hit) dot(c, x, y, mix(2.3, DR, m));
    else disc(c, x, y, 1.9 + 1.5 * m, C(mix(132, 172, m)));
  }
  Rng(c, lx, ly, R, G(c, clamp(DQ(this, e, 0.4, 0.22))));
} };
export const scanning = { beat: 1.5, a: "Scanning", b: "Scanned", keep: 5, w: 0.8, W: 3, D: 2.2, draw(c, e, r = -1) {
  const per = 1.5, XS = [-20, -15, -10, -5, 0, 5, 10, 15, 20], WS = [3.3, 2, 3.3, 2, 2, 3.3, 2, 3.3, 2], Y0 = -15, Y1 = 6, YD = 14.8, work = e < 0, v = work ? md(e, per) : e, go = (p) => mix(clamp(p), sst(p), 0.5);
  const x = r >= 0 ? mix(20, -20, sst(pr(r, 0.05, 0.7))) : work && v > 0.75 ? mix(20, -20, go((v - 0.75) / 0.75)) : mix(-20, 20, go(v / 0.75)), moving = work || r >= 0 || e < 0.75;
  XS.forEach((bx, i) => {
    const k = sst(pr(x - bx, -2.5, 5)), b = moving ? Math.exp(-Math.pow((x - bx) / 4.2, 2)) : 0;
    Lseg(c, bx, Y0 - 2.4 * b, bx, Y1, C(mix(132, work ? 212 : 255, k)), WS[i]);
  });
  dot(c, x, YD, DR);
} };
export const matching = { span: [-2.7, -0.9], a: "Matching", b: "Matched", keep: 5, w: 0.3, W: 3, D: 2.2, draw(c, e, r = -1) {
  const SL = 0.6, YD = -7.5, YM = 7.5, YF = YM - 2 * DR - 1.8, RT = CYC - this.W - this.D, tt = (r >= 0 ? r - RT : e + this.W) + 0.3, work = e < 0, k = Math.floor(tt / SL + 1e-6), v = tt - k * SL;
  const s = (work || r >= 0) && k >= 0 && k <= 4 ? sst(pr(v, 0, 0.16)) * (1 - sst(pr(v, 0.44, 0.16))) : 0, col = C(138), kind = k % 3;
  if (s > 0.03) {
    if (kind === 0) {
      c.beginPath();
      c.arc(0, YM, 4.6 * s, 0, 7);
      line(c, col, LW * Math.min(1, s * 1.5));
    } else if (kind === 1) Lseg(c, -5.5 * s, YM, 5.5 * s, YM, col, LW * Math.min(1, s * 1.5));
    else disc(c, 0, YM, 2.4 * s, col);
  }
  const tw = r >= 0 ? 1 - sst(pr(r, 0, 0.24)) : outE(pr(e, -0.12, 0.24)), pop = work || r >= 0 ? 1 : 1 + 0.12 * kick(e - 0.28, 9, 22);
  if (tw > 0.03) disc(c, 0, YM, DR * tw * pop, G(c, clamp(DQ(this, e, 0.28, 0.2))));
  dot(c, 0, r >= 0 ? mix(YF, YD, sst(pr(r, 0.04, 0.4))) + 1.5 * s : work ? YD + 1.5 * s : mix(YD, YF, eio3(pr(e, 0.04, 0.28))), DR * pop);
} };
export const locating = { a: "Locating", b: "Located", keep: 5, w: 0.4, W: 3, D: 2.3, draw(c, e, r = -1) {
  const om = 2 * PI / 3, AX = 11, AY = 8.5, LAG = 0.18, P = (t2) => [AX * Math.sin(om * t2), AY * Math.sin(2 * om * t2)], work = e < 0, t = e + this.W;
  let d = [0, 0], m = [0, 0], sp = 0;
  if (work) {
    d = P(t);
    m = P(t - LAG * (r < -1 ? 1 : sst(t / 0.5)));
  } else if (r < 0) {
    const k = e * Math.exp(-6 * e);
    d = [AX * om * k, AY * 2 * om * k];
    const g = 1 - sst(pr(e, 0, 0.45)), a = P(-LAG);
    m = [a[0] * g + d[0] * (1 - g), a[1] * g + d[1] * (1 - g)];
    sp = e < 0.22 ? 0 : spr(e - 0.22, 15, 0.58);
  } else sp = 1 - sst(pr(r, 0, 0.4));
  const ri = mix(12.5, 8.2, sp), ro = mix(17.5, 12.8, sp), col = G(c, clamp(DQ(this, e, 0.36, 0.22)));
  for (const [ux, uy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) Lseg(c, m[0] + ux * ri, m[1] + uy * ri, m[0] + ux * ro, m[1] + uy * ro, col);
  dot(c, d[0], d[1], DR);
} };
export const filtering = { beat: 1.5, a: "Filtering", b: "Filtered", keep: 6, w: 0.92, W: 3, D: 2.3, draw(c, e, r = -1) {
  const per = 1.5, TX = 20, TY = -12, TH = 6, GP = 6.6, PR = 2.6, OUT = 17, work = e < 0, v = work ? md(e, per) : e, gp = r >= 0 ? GP * (1 - eio3(pr(r, 0, 0.3))) : work ? 0 : GP * eio3(pr(e, 0.5, 0.24));
  const on = (sg, s, rad, g) => {
    const dx = sg * (TX - g), dy = TY - TH, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = sg > 0 ? uy : -uy, ny = sg > 0 ? -ux : ux, o = rad + LW / 2;
    return [sg * g + ux * s + nx * o, TH + uy * s + ny * o];
  };
  const S0 = 14, S1 = 5.36, A = on(1, S0, DR, 0), TP = on(1, S1, DR, 0), TOPY = -24, col = G(c, clamp(DQ(this, e, 0.95, 0.22)));
  for (const sg of [-1, 1]) Lseg(c, sg * TX, TY, sg * gp, TH, col);
  [13, 19.4].forEach((s, i) => {
    const q = on(-1, s, PR, gp);
    disc(c, q[0], q[1] - (r >= 0 ? 0 : 1.6 * swell(v - 0.6 - 0.04 * i, 0.06)), PR, C(mix(132, 168, clamp(DQ(this, e, 0.95, 0.22)))));
  });
  if (r >= 0) {
    dot(c, 0, OUT, DR * (1 - sst(pr(r, 0, 0.2))));
    return dot(c, A[0], TOPY, DR * outE(pr(r, 0.4, 0.26)));
  }
  let x, y;
  if (v < 0.3) {
    x = A[0];
    y = mix(TOPY, A[1], v / 0.3 * (v / 0.3));
  } else if (v < 0.62) {
    const p = pr(v, 0.3, 0.32), q = on(1, mix(S0, S1, 1 - (1 - p) * (1 - p)), DR, 0);
    x = q[0];
    y = q[1];
  } else if (work && v >= 0.8) {
    const p = pr(v, 0.8, 0.7);
    x = mix(TP[0], A[0], p);
    y = mix(TP[1], TOPY, 1 - (1 - p) * (1 - p));
  } else {
    const p = work ? 0 : pr(e, 0.66, 0.36);
    x = TP[0];
    y = mix(TP[1], OUT, p * p * (3 - 2 * p));
  }
  dot(c, x, y, DR);
} };
export const comparing = { a: "Comparing", b: "Compared", keep: 6, w: 0.8, W: 3, D: 2.2, draw(c, e, r = -1) {
  const PX = 15.5, HW = 10.5, DP = 10, RT = CYC - this.W - this.D, work = e < 0, sw = (u) => 7 * Math.sin(0.32 * Math.sin(PI * u)) / Math.sin(0.32);
  const s = work ? sw(e) : r >= 0 ? sw(r - RT - this.W) * sst(clamp(r / RT)) : sw(e) * Math.exp(-2.2 * e) * (1 - sst(pr(e, 1, 0.8))), q = clamp(DQ(this, e, 0.8, 0.3));
  [[-1, 4 - s], [1, 4 + s]].forEach(([sg, y]) => {
    c.beginPath();
    c.moveTo(sg * PX - HW, y);
    c.quadraticCurveTo(sg * PX, y + DP, sg * PX + HW, y);
    line(c, G(c, q), LW * 0.9);
    const by = y + DP / 2 - LW * 0.45 - DR;
    if (sg < 0) disc(c, -PX, by, DR, C(mix(150, 190, q)));
    else dot(c, PX, by, DR);
  });
} };

export default { finding, scanning, matching, locating, filtering, comparing };
