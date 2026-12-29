// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { DR, KK, LW, PI, Rng, bnc, clamp, dot, eio3, mix, nC, nF, nM, nW, nd, outE, ph, pr, sin2, sq, sst, zr } from "../shared.js";
export const navigating = { beat: 1.2, a: "Navigating", b: "Navigated", keep: 7, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), t = Math.max(0, e - 0.02), col = nC(this, c, e, 0.5);
  const th = e < 0 ? 0.95 * Math.sin(2 * PI * u) * sin2(u) : r >= 0 ? -PI / 2 * (1 - zr(r)) : -PI / 2 * (1 - Math.exp(-6.5 * t) * Math.cos(12 * t)), cx = Math.cos(th), sy = Math.sin(th);
  nd(c, -10.5 * cx, -10.5 * sy, 2.5, col);
  nd(c, 0, 0, 1.7, col);
  nM(this, c, e, r, 11 * cx, 11 * sy, 0.3, 0.1);
} };
export const rerouting = { beat: 1.2, a: "Rerouting", b: "Rerouted", keep: 6, w: 0.56, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const BOW = [0, 0.72, 1, 0.72, 0], u = ph(e, 1.2), col = nC(this, c, e, 0.56), g = r >= 0 ? 1 - zr(r) : e < 0 ? 0.6 * nW(e) : eio3(pr(e, 0.02, 0.3));
  const q = r >= 0 ? 4 * (1 - zr(r)) : e < 0 ? 0.85 * sin2((u - 0.08) / 0.84) : 4 * eio3(pr(e, 0.1, 0.46)), P = BOW.map((b, k) => [-18 + 9 * k, 5 - 13 * b * g]);
  const i = Math.min(3, Math.floor(q)), fr = q - i, mx = mix(P[i][0], P[i + 1][0], fr), my = mix(P[i][1], P[i + 1][1], fr);
  P.forEach(([x, y]) => nd(c, x, y, 2.5 * clamp((Math.hypot(x - mx, y - my) - 5) / 4), col));
  nM(this, c, e, r, mx, my, 0.58);
} };
export const departing = { beat: 1.2, a: "Departing", b: "Departed", keep: 6, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const p = e < 0 ? 0.4 * nW(e) : nF(e, r, 0.52), col = nC(this, c, e, 0.5), REST = 9 - 2.5 - DR - 1.7;
  const mx = mix(-18, 17, p), lift = 12.5 * sst(clamp((p - 0.42) / 0.58)), gr = clamp(1 - lift / 3) * (e < 0 ? nW(e) / 0.5 : r >= 0 ? 0 : sst(pr(e, 0, 0.1)));
  for (let k = 0; k < 4; k++) {
    const x = -18 + 9 * k;
    nd(c, x, 9 + 1.1 * gr * clamp(1 - Math.abs(mx - x) / 6), 2.5, col);
  }
  nM(this, c, e, r, mx, REST - lift, 0.54);
} };
export const requesting = { beat: 1.2, a: "Requesting", b: "Requested", keep: 7, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), col = nC(this, c, e, 0.46), A = -PI / 5, R = 12.5, CX = -2, bo = (p) => 1 + 2 * Math.pow(p - 1, 3) + 1 * Math.pow(p - 1, 2), f = r >= 0 ? 1 - zr(r) : e < 0 ? 0 : bo(pr(e, 0.02, 0.44)), k = r >= 0 ? 1 - zr(r) : e < 0 ? 0 : sst(pr(e, 0.02, 0.24));
  if (e < 0) {
    const p = clamp((u - 0.04) / 0.82), lw = LW * Math.pow(1 - p, 1.3) * sst(clamp(p / 0.14));
    if (p > 0 && lw > 0.25) Rng(c, CX, 0, mix(8.5, 17.5, outE(p)), col, lw);
  } else {
    const gp = 0.4 * clamp(f), rad = mix(25, R, f);
    if (k > 0.06) Rng(c, CX, 0, R, col, LW * k, A + gp, A + 2 * PI - gp);
    nd(c, CX + rad * Math.cos(A), rad * Math.sin(A), 2.6 * sst(clamp(f * 2.2)), col);
  }
  dot(c, CX, 0, DR * (1 + (e < 0 ? 0.1 * sin2(u / 0.22) : 0)) * KK(e < 0, r, e, 0.46));
} };
export const landing = { beat: 1.2, a: "Landing", b: "Landed", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const p = e < 0 ? 0.46 * nW(e) : nF(e, r, 0.46), col = nC(this, c, e, 0.5), REST = 9 - 2.5 - DR - 1.7;
  const mx = mix(-16, 9, p), my = mix(-12, REST, 1 - (1 - p) * (1 - p)) - (r < 0 ? bnc(e - 0.47, 2.4, 0.15, 8) : 0), gr = r < 0 && e > 0.44 ? 1.3 * sst(pr(e, 0.44, 0.05)) * Math.exp(-(e - 0.49) * 7) : 0;
  for (let k = 0; k < 5; k++) {
    const x = -18 + 9 * k;
    nd(c, x, 9 + 1.1 * gr * clamp(1 - Math.abs(mx - x) / 6), 2.5, col);
  }
  nM(this, c, e, r, mx, my, 0.5, 0.1);
} };
export const parking = { beat: 1.2, a: "Parking", b: "Parked", keep: 4, w: 0.48, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const p = e < 0 ? 0.5 * nW(e) : nF(e, r, 0.46), col = nC(this, c, e, 0.48), sq2 = 1.3 * sin2(p);
  [-18, -9 - sq2, 9 + sq2, 18].forEach((x) => nd(c, x, 5, 2.5, col));
  nM(this, c, e, r, mix(8, 0, sst(clamp((p - 0.15) / 0.85))), mix(-9, 5, p), 0.5);
} };

export default { navigating, rerouting, departing, requesting, landing, parking };
