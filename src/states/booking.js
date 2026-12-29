// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, LW, Lseg, OMG, PI, RT5, Rng, bnc, clamp, disc, dot, eio3, hm, kick, mix, ph, pr, sin2, sst, zr } from "../shared.js";
export const reserving = { beat: 1.2, a: "Reserving", b: "Reserved", keep: 6, w: 0.42, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const X0 = -19, work = e < 0, x = r >= 0 ? mix(19, -6, zr(r)) : work ? -6 + 12 * sin2(ph(e, 1.2)) : mix(-6, 19, eio3(pr(e, 0.02, 0.42))), col = G(c, clamp(DQ(this, e, 0.42, 0.22)));
  Lseg(c, X0, 0, x, 0, col);
  disc(c, X0, 0, 3, col);
  dot(c, x, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.42))));
} };
export const holding = { beat: 1.2, a: "Holding", b: "Held", keep: 1, w: 0.36, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 11.5, SP = 0.95, work = e < 0, s = r >= 0 ? 6.5 * zr(r) : work ? 6.5 - 3.2 * sin2(ph(e, 1.2)) : 6.5 * (1 - eio3(pr(e, 0.02, 0.32))) - 1 * kick(e - 0.34), col = G(c, clamp(DQ(this, e, 0.36, 0.22)));
  Rng(c, s, 0, R, col, LW, -SP, SP);
  Rng(c, -s, 0, R, col, LW, PI - SP, PI + SP);
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.36))));
} };
export const scheduling = { beat: 1.2, a: "Scheduling", b: "Scheduled", keep: 7, w: 0.92, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const END = -PI / 4, T = 0.95, work = e < 0, th0 = END + OMG * RT5 / 2, DL = 2 * PI - OMG * RT5 / 2, col = G(c, clamp(DQ(this, e, 0.92, 0.22)));
  const th = r >= 0 ? END + OMG * r * r / (2 * RT5) : work ? th0 + OMG * (e + 3.6) : th0 + DL * hm(clamp(e / T), OMG * T / DL), cs = Math.cos(th), sn = Math.sin(th);
  Rng(c, 0, 0, 17, col);
  Lseg(c, (DR + 2.5) * cs, (DR + 2.5) * sn, 11.5 * cs, 11.5 * sn, col);
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.95))));
} };
export const confirming = { a: "Confirming", b: "Confirmed", keep: 7, w: 0.52, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 13.5, TOP = -PI / 2, T = 0.6, work = e < 0, p = clamp(e / T), q = clamp(DQ(this, e, 0.52, 0.22));
  const a = r >= 0 ? TOP - OMG * RT5 / 2 + OMG * r * r / (2 * RT5) : work ? TOP + OMG * (e + 3.6) : TOP + OMG * T * (p - p * p / 2), len = r >= 0 ? mix(2 * PI, 1, zr(r)) : work ? 1 + 3.4 * sin2(ph(e, 1.2)) : mix(1, 2 * PI, eio3(pr(e, 0.05, 0.5)));
  if (len >= 2 * PI - 0.01) Rng(c, 0, 0, R, G(c, q));
  else Rng(c, 0, 0, R, G(c, q), LW, a, a + len);
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.54))));
} };
export const rebooking = { beat: 1.2, a: "Rebooking", b: "Rebooked", keep: 6, w: 0.52, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const XS = [-20, -10, 0, 10, 20], A = -10, B = 10, work = e < 0, col = G(c, clamp(DQ(this, e, 0.52, 0.22)));
  let x, y;
  if (r >= 0) {
    const p = zr(r);
    x = mix(B, A, p);
    y = -9 * Math.sin(PI * p);
  } else if (work) {
    const g = sin2(ph(e, 1.2));
    x = A + 4 * g;
    y = -8 * g;
  } else {
    const p = eio3(pr(e, 0.02, 0.46));
    x = mix(A, B, p);
    y = -10 * Math.sin(PI * p) - bnc(e - 0.48, 2.4, 0.2, 6);
  }
  XS.forEach((xx) => {
    const a = sst(clamp((Math.hypot(xx - x, y) - 5.5) / 3.5));
    if (a > 0.03) disc(c, xx, 0, 2.7 * a, col);
  });
  dot(c, x, y);
} };
export const upgrading = { beat: 1.2, a: "Upgrading", b: "Upgraded", keep: 6, w: 0.64, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const S = [[-16, 13], [0, 4], [16, -5]], HW = 6.2, OFF = LW / 2 + DR, work = e < 0, col = G(c, clamp(DQ(this, e, 0.64, 0.22)));
  const hopAt = (a, b, p, H) => [mix(S[a][0], S[b][0], p), mix(S[a][1], S[b][1], p) - OFF - H * 4 * p * (1 - p)];
  let P;
  if (r >= 0) P = hopAt(2, 0, sst(clamp(r / 0.46)), 7);
  else if (work) {
    const t2 = ph(e, 1.2) * 2, i = Math.floor(t2), p = clamp((t2 - i) / 0.8);
    P = i ? hopAt(1, 0, p, 6) : hopAt(0, 1, p, 8);
  } else P = e < 0.32 ? hopAt(0, 1, clamp(e / 0.3), 8) : hopAt(1, 2, clamp((e - 0.34) / 0.3), 8);
  S.forEach(([x, y]) => Lseg(c, x - HW, y, x + HW, y, col));
  dot(c, P[0], P[1]);
} };

export default { reserving, holding, scheduling, confirming, rebooking, upgrading };
