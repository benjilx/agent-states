// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, KK, LW, PI, Rng, bnc, clamp, disc, dot, eio3, mix, outE, ph, polyAt, polyLen, pr, pulse, sin2, sst, zr } from "../shared.js";
export const mapping = { beat: 1.2, a: "Mapping", b: "Mapped", keep: 4, w: 0.54, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const P = [[-21, 8], [-7, -8], [7, 8], [21, -8]], L = polyLen(P), UP = 9, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.54, 0.22)));
  const h = r >= 0 ? L * (1 - zr(r)) : work ? L * 0.62 * sin2(u) : L * eio3(pr(e, 0.02, 0.44)), q = pr(e, 0.32, 0.18);
  const lift = r >= 0 ? UP * zr(r) : work ? UP + 1.6 * sin2(u) : UP * (1 - q * q) + bnc(e - 0.5, 3.2, 0.15, 8);
  for (let s = 0; s < L - 3; s += 7.1) {
    const a = sst(clamp((h + 3 - s - 5.5) / 3));
    if (a > 0.03) {
      const [x, y] = polyAt(P, s);
      disc(c, x, y, 2.3 * a, col);
    }
  }
  dot(c, P[3][0], P[3][1] - lift, DR * KK(work, r, e, 0.5, 0.1));
} };
export const ranking = { beat: 1.2, a: "Ranking", b: "Ranked", keep: 4, w: 0.44, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const S = 9, X = [-10, 0, 10], A = [3, 1, 2], B = [1, 2, 3], FIN = [2, 3, 2], work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.44, 0.22)));
  const w = work ? eio3(clamp((u - 0.05) / 0.38)) * (1 - eio3(clamp((u - 0.57) / 0.38))) : 0, f = r >= 0 ? 1 - zr(r) : work ? 0 : eio3(pr(e, 0.02, 0.42));
  for (let k = 0; k < 3; k++) {
    const h = mix(mix(A[k], B[k], w), FIN[k], f);
    if (k === 1) {
      for (let j = 0; j < 2; j++) {
        const a = clamp(h - 1 - j);
        if (a > 0.03) disc(c, X[k], S - j * S, 2.5 * sst(a), col);
      }
      dot(c, X[k], S - (h - 1) * S, DR * KK(work, r, e, 0.46));
    } else for (let j = 0; j < 3; j++) {
      const a = clamp(h - j);
      if (a > 0.03) disc(c, X[k], S - j * S, 2.5 * sst(a), col);
    }
  }
} };
export const budgeting = { beat: 1.2, a: "Budgeting", b: "Budgeted", keep: 6, w: 0.44, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 14, GP = 0.54, T = -PI / 2, B0 = [T, T + 2 * PI / 3, T + 4 * PI / 3], B1 = [T, T + PI, T + 1.6 * PI], work = e < 0, u = ph(e, 1.2), f = r >= 0 ? 1 - zr(r) : work ? 0 : eio3(pr(e, 0.02, 0.42)), col = G(c, clamp(DQ(this, e, 0.44, 0.22)));
  const b = B0.map((b0, k) => mix(b0, B1[k], f) + (work ? 0.42 * sin2((u - 0.05 - k * 0.2) / 0.5) * (k % 2 ? 1 : -1) : 0));
  for (let k = 0; k < 3; k++) Rng(c, 0, 0, R, col, LW, b[k] + GP / 2, (k === 2 ? b[0] + 2 * PI : b[k + 1]) - GP / 2);
  dot(c, 0, 0, DR * KK(work, r, e, 0.44));
} };
export const assigning = { beat: 1.2, a: "Assigning", b: "Assigned", keep: 6, w: 0.3, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const CH = [[-13, 9], [0, 9], [13, 9]], MY = -9, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.28, 0.22)));
  CH.forEach(([x, y], k) => {
    const p = u * 3 - k;
    let s = 1;
    if (work) {
      if (p >= 0 && p < 1) {
        const g = eio3(clamp(p / 0.62)), a = sst(clamp(p / 0.14)) * (1 - sst(clamp((p - 0.5) / 0.12)));
        if (a > 0.03) disc(c, mix(0, x, g), mix(MY, y, g), 1.9 * a, col);
      }
      s = 1 + 0.3 * pulse(((p + 3) % 3 - 0.58) * 0.4);
    } else if (r < 0) s = 1 + 0.3 * pulse(e - 0.02 - k * 0.07);
    disc(c, x, y, 2.6 * s, col);
  });
  dot(c, 0, MY, DR * KK(work, r, e, 0.3));
} };
export const calculating = { beat: 1.2, a: "Calculating", b: "Calculated", keep: 8, w: 0.44, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const YS = [1.5, -6.5, -14.5], MY = 12, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.44, 0.22)));
  let pz = 0;
  YS.forEach((y, j) => {
    const t0 = work ? 0.05 + j * 0.2 : 0.02 + j * 0.11, p = work ? clamp((u - t0) / 0.2) : r >= 0 ? 1 : pr(e, t0, 0.22), a = r >= 0 ? 1 - zr(r) : work ? sst(p) * (1 - sst(clamp((u - 0.8) / 0.16))) : sst(p);
    pz = Math.max(pz, work ? pulse((u - t0 - 0.2) * 1.2) : r >= 0 ? 0 : pulse(e - t0 - 0.22));
    if (a > 0.03) disc(c, 0, y - 6 * (1 - outE(p)), 2.4 * a, col);
  });
  dot(c, 0, MY, DR * (1 + 0.13 * pz));
} };
export const scoping = { beat: 1.2, a: "Scoping", b: "Scoped", keep: 4, w: 0.4, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R0 = 1.7, R1 = 3.2, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.4, 0.22)));
  for (const i of [-2, -1, 1, 2]) {
    const far = Math.abs(i) === 2, k = r >= 0 ? far ? 0 : 1 - zr(r) : work ? sin2((u - (far ? 0.3 : 0.06)) / 0.52) : far ? 0 : outE(pr(e, 0.02, 0.3));
    disc(c, i * 11, 0, mix(R0, R1, k) - (far && !work ? 0.35 * (r >= 0 ? 1 - zr(r) : sst(pr(e, 0.02, 0.3))) : 0), col);
  }
  dot(c, 0, 0, DR * KK(work, r, e, 0.4));
} };

export default { mapping, ranking, budgeting, assigning, calculating, scoping };
