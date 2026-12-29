// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, Lseg, PI, Rng, alpha, amt, clamp, disc, dot, eio3, kick, md, mix, outE, ph, pr, sin2, sq, swing, zr } from "../shared.js";
export const sorting = { beat: 1.8, a: "Sorting", b: "Sorted", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const XS = [-16, 0, 16], work = e < 0, q = clamp(DQ(this, e, 0.5, 0.22)), P = [[0, 0], [0, 0], [0, 0]];
  if (work) {
    const v = md(e, 1.8), n = Math.floor(v / 0.3), p = eio3(clamp((v - n * 0.3) / 0.26)), ord = [0, 1, 2];
    for (let i = 0; i < n; i++) {
      const a2 = i % 2, t = ord[a2];
      ord[a2] = ord[a2 + 1];
      ord[a2 + 1] = t;
    }
    const a = n % 2;
    ord.forEach((it, pos) => {
      P[it] = [XS[pos], 0];
    });
    P[ord[a]] = [mix(XS[a], XS[a + 1], p), -8 * Math.sin(PI * p)];
    P[ord[a + 1]] = [mix(XS[a + 1], XS[a], p), 8 * Math.sin(PI * p)];
  } else {
    const f = r >= 0 ? 1 - zr(r) : eio3(pr(e, 0.02, 0.5));
    P[0] = [mix(-16, 0, f), 0];
    P[1] = [mix(0, 16, f), 0];
    P[2] = [mix(16, -16, f), -12 * Math.sin(PI * f)];
  }
  disc(c, P[1][0], P[1][1], 6.2, G(c, q));
  disc(c, P[2][0], P[2][1], 2.6, G(c, q));
  dot(c, P[0][0], P[0][1], DR * (1 + (work || r >= 0 ? 0 : 0.12 * kick(e - 0.5))));
} };
export const removing = { beat: 1.2, a: "Removing", b: "Removed", keep: 5, w: 0.4, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const S = [[-8.5, -6.5, 2.3], [8.5, 1.5, 1.6], [-2.5, 9.5, 1.9]], work = e < 0, u = ph(e, 1.2);
  sq(c, 0, 0, 31, 8.5, G(c, clamp(DQ(this, e, 0.4, 0.22))));
  S.forEach(([x, y, R], k) => {
    const s = r >= 0 ? zr(r) : work ? 1 - sin2((u - 0.05 - k * 0.28) / 0.34) : 1 - outE(pr(e, 0.02 + k * 0.09, 0.2));
    if (s > 0.03) disc(c, x, y, R * s, G(c, 0));
  });
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.4))));
} };
export const deleting = { beat: 1.2, a: "Deleting", b: "Deleted", keep: 5, w: 0.34, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R0 = DR + 3.4, STUB = 2.4, FULL = 8.6, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.34, 0.22)));
  for (let k = 0; k < 4; k++) {
    const a = -3 * PI / 4 + k * PI / 2, cs = Math.cos(a), sn = Math.sin(a);
    const len = r >= 0 ? mix(FULL, STUB, zr(r)) : work ? mix(STUB, FULL, sin2((u - 0.04 - k * 0.22) / 0.3)) : mix(STUB, FULL, outE(pr(e, 0.02 + k * 0.04, 0.26))) + 0.9 * kick(e - 0.3 - k * 0.04);
    Lseg(c, R0 * cs, R0 * sn, (R0 + len) * cs, (R0 + len) * sn, col);
  }
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.36))));
} };
export const trimming = { beat: 0.6, a: "Trimming", b: "Trimmed", keep: 4, w: 0.3, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const YL = 3, XC = 11, Y0 = -11, work = e < 0, z = zr(r), col = G(c, clamp(DQ(this, e, 0.3, 0.22))), y = r >= 0 ? mix(YL, Y0, z) : work ? Y0 + 5.5 * sin2(ph(e, 0.6)) : mix(Y0, YL, eio3(pr(e, 0.02, 0.22)));
  Lseg(c, -22, YL, XC, YL, col);
  if (r >= 0) {
    if (z > 0.02) Lseg(c, XC, YL, XC + 11 * z, YL, G(c, 0));
  } else if (work) Lseg(c, XC, YL, 22, YL, G(c, 0));
  else {
    const p = pr(e, 0.2, 0.42);
    if (p < 1) alpha(c, 1 - p, () => Lseg(c, XC + 5.5, YL + 15 * p * p, 22, YL + 15 * p * p + 5 * p, G(c, 0)));
  }
  dot(c, XC, y, DR * (1 + (work || r >= 0 ? 0 : 0.12 * kick(e - 0.24))));
} };
export const emptying = { beat: 1.2, a: "Emptying", b: "Emptied", keep: 4, w: 0.45, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const work = e < 0, R = r >= 0 ? 11 * zr(r) : work ? mix(11, 7.2, sin2(ph(e, 1.2))) : 11 * (1 - eio3(pr(e, 0.02, 0.45)));
  Rng(c, 0, 0, 15.5, G(c, clamp(DQ(this, e, 0.45, 0.22))));
  if (R > DR) alpha(c, 0.55, () => disc(c, 0, 0, R, G(c, 0)));
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.45))));
} };
export const tidying = { beat: 1.2, a: "Tidying", b: "Tidied", keep: 3, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const S = [[-15, -11], [-8, 9], [9, -9], [16, 10]], ROW = [-18, -9, 9, 18], work = e < 0, f = r >= 0 ? 1 - zr(r) : work ? 0 : eio3(pr(e, 0.05, 0.42)), a = amt(e, r, 3), p = swing(e, r), col = G(c, clamp(DQ(this, e, 0.46, 0.22)));
  S.forEach(([x, y], k) => disc(c, mix(x, ROW[k], f) + a * 2.6 * Math.sin(p + k * 1.9), mix(y, 0, f) + a * 2.6 * Math.cos(p + k * 2.6), 2.8, col));
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.12 * kick(e - 0.46))));
} };

export default { sorting, removing, deleting, trimming, emptying, tidying };
