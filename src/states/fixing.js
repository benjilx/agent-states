// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, KK, Lseg, PI, bnc, clamp, disc, dot, eio3, kick, mix, ph, pr, sin2, sst, zr } from "../shared.js";
export const diagnosing = { beat: 1.2, a: "Diagnosing", b: "Diagnosed", keep: 7, w: 0.42, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const PK = [0, 0, 3.5, -11, 3.5, 0, 0], work = e < 0, u = ph(e, 1.2), f = r >= 0 ? 1 - zr(r) : work ? 0 : eio3(pr(e, 0.02, 0.38)), col = G(c, clamp(DQ(this, e, 0.4, 0.22)));
  PK.forEach((pk, i) => {
    const x = (i - 3) * 8, d = (u * 96 - 24 - i * 8) / 7, y = (work ? -9 * Math.exp(-d * d) : 0) + f * pk;
    if (i === 3) dot(c, x, y, DR * KK(work, r, e, 0.4));
    else disc(c, x, y, 2.4, col);
  });
} };
export const debugging = { redo: 0.5, a: "Debugging", b: "Debugged", keep: 6, w: 0.1, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const XS = [-13.5, -4.5, 4.5, 13.5], YS = [-9, 0, 9], work = e < 0, col = G(c, clamp(DQ(this, e, 0.08, 0.22)));
  let x = 13.5, y = 9;
  if (r >= 0) {
    const z = zr(r);
    x = mix(13.5, -13.5, z);
    y = mix(9, -9, z);
  } else if (work) {
    const t = Math.max(0, (e + 3.6) / 1.2), n = Math.min(2, Math.floor(t)), u = t - n, back = n < 2 ? eio3(clamp((u - 0.62) / 0.36)) : 0;
    x = mix(-13.5, 13.5, eio3(clamp(u / 0.55))) - 27 * back;
    y = YS[n] + 9 * back;
  }
  for (const xx of XS) for (const yy of YS) {
    const a = sst(clamp((Math.hypot(xx - x, yy - y) - 5) / 4));
    if (a > 0.03) disc(c, xx, yy, 2.4 * a, col);
  }
  dot(c, x, y, DR * KK(work, r, e, 0.02, 0.16));
} };
export const repairing = { beat: 1.2, a: "Repairing", b: "Repaired", keep: 6, w: 0.38, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const A0 = 0.95, work = e < 0, a = r >= 0 ? A0 * zr(r) : work ? A0 * (1 - 0.6 * sin2(ph(e, 1.2))) : A0 * (1 - eio3(pr(e, 0.02, 0.34))) - 0.07 * kick(e - 0.36), col = G(c, clamp(DQ(this, e, 0.36, 0.22)));
  Lseg(c, -23, 0, -9.5, 0, col);
  Lseg(c, 9.5 * Math.cos(a), 9.5 * Math.sin(a), 23 * Math.cos(a), 23 * Math.sin(a), col);
  dot(c, 0, 0, DR * KK(work, r, e, 0.36));
} };
export const restarting = { beat: 1.2, a: "Restarting", b: "Restarted", keep: 7, w: 0.22, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const N = 8, R = 15, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.2, 0.22)));
  for (let k = 0; k < N; k++) {
    const an = -PI / 2 + k * 2 * PI / N, s = r >= 0 ? 1 : work ? 1 - sin2((u - 0.04 - k * 0.07) / 0.42) : 1 + 0.22 * kick(e - 0.02 - k * 0.025);
    if (s > 0.03) disc(c, R * Math.cos(an), R * Math.sin(an), 2.4 * s, col);
  }
  dot(c, 0, 0, DR * (work ? 1 - 0.5 * sin2((u - 0.2) / 0.6) : KK(work, r, e, 0.24, 0.16)));
} };
export const retrying = { a: "Retrying", b: "Retried", keep: 4, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const YS = [13.5, 4.5, -4.5, -13.5], H = [9, 18, 22.5], work = e < 0, col = G(c, clamp(DQ(this, e, 0.46, 0.22)));
  let y;
  if (r >= 0) y = mix(-13.5, 13.5, zr(r));
  else if (work) {
    const t = Math.max(0, (e + 3.6) / 1.2), n = Math.min(2, Math.floor(t)), u = t - n, q = clamp((u - 0.54) / 0.34);
    y = 13.5 - H[n] * eio3(clamp(u / 0.52)) * (1 - q * q) - bnc(u - 0.88, 0.9, 0.07, 18);
  } else y = mix(13.5, -13.5, eio3(pr(e, 0.02, 0.42)));
  YS.forEach((yy) => {
    const a = sst(clamp((Math.abs(yy - y) - 5) / 3.5));
    if (a > 0.03) disc(c, 0, yy, 2.4 * a, col);
  });
  dot(c, 0, y, DR * KK(work, r, e, 0.46));
} };
export const restoring = { beat: 1.2, a: "Restoring", b: "Restored", keep: 6, w: 0.26, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.24, 0.22))), s = (j) => r >= 0 ? 1 : work ? 1 - 0.75 * sin2((u - 0.04 - j * 0.2) / 0.5) : 1 + 0.2 * kick(e - 0.02 - j * 0.05);
  for (const d of [-1, 1]) {
    disc(c, 5, d * 15, 2.5 * s(0), col);
    disc(c, -4, d * 7.5, 2.5 * s(1), col);
  }
  dot(c, -13 - (work ? 2.5 * sin2((u - 0.5) / 0.45) : r >= 0 ? 0 : 2.2 * kick(e - 0.14)), 0, DR);
} };

export default { diagnosing, debugging, repairing, restarting, retrying, restoring };
