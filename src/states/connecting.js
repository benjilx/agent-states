// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, LW, Lseg, PI, Rng, alpha, amt, clamp, disc, dot, eio3, kick, md, mix, ph, pr, pulse, sin2, sst, swing, zr } from "../shared.js";
export const dialing = { beat: 1.2, a: "Dialing", b: "Dialed", keep: 4, w: 0.38, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const K = [[-11, -11], [11, 0], [0, 11]], work = e < 0, u = ph(e, 1.2), z = zr(r), col = G(c, clamp(DQ(this, e, 0.36, 0.22)));
  let x, y, pz = 0;
  if (r >= 0) {
    x = mix(0, K[0][0], z);
    y = mix(0, K[0][1], z);
  } else if (work) {
    const t3 = u * 3, i = Math.floor(t3) % 3, p = eio3(clamp((t3 - Math.floor(t3)) / 0.6)), A = K[i], B = K[(i + 1) % 3];
    x = mix(A[0], B[0], p);
    y = mix(A[1], B[1], p);
    pz = pulse((t3 - Math.floor(t3) - 0.6) * 0.4 * 1.6);
  } else {
    const f = eio3(pr(e, 0.02, 0.36));
    x = mix(K[0][0], 0, f);
    y = mix(K[0][1], 0, f);
    pz = pulse((e - 0.36) * 1.6);
  }
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const a = sst(clamp((Math.hypot(i * 11 - x, j * 11 - y) - 5) / 4));
    if (a > 0.02) alpha(c, a, () => disc(c, i * 11, j * 11, 2.4, col));
  }
  dot(c, x, y, DR * (1 - 0.16 * pz));
} };
export const joining = { beat: 1.2, a: "Joining", b: "Joined", keep: 4, w: 0.42, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const RI = 10.5, RO = 19.5, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.42, 0.22))), bump = work || r >= 0 ? 0 : kick(e - 0.42);
  const a = PI + (work ? 2 * PI * eio3(clamp((u - 0.04) / 0.9)) : 0), R = r >= 0 ? mix(RI, RO, zr(r)) : work ? RO : mix(RO, RI, eio3(pr(e, 0.02, 0.4)));
  for (let i = 1; i < 6; i++) {
    const b = PI + i * PI / 3, rr = RI + 0.9 * bump;
    disc(c, rr * Math.cos(b), rr * Math.sin(b), 2.5, col);
  }
  dot(c, R * Math.cos(a), R * Math.sin(a), DR * (1 + 0.14 * bump));
} };
export const docking = { beat: 1.2, a: "Docking", b: "Docked", keep: 4, w: 0.36, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const work = e < 0, s = r >= 0 ? mix(6.7, 0, zr(r)) : work ? 3.6 * sin2(ph(e, 1.2)) : mix(0, 6.7, eio3(pr(e, 0.02, 0.34))), col = G(c, clamp(DQ(this, e, 0.34, 0.22)));
  for (const d of [-1, 1]) Lseg(c, d * (23 - s), 0, d * (11 - s), 0, col);
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.36))));
} };
export const signingIn = { beat: 1.8, a: "Signing in", b: "Signed in", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const XS = [-18, -9, 0, 9], work = e < 0, v = md(e, 1.8), q = clamp(DQ(this, e, 0.5, 0.22));
  let x, vis;
  if (r >= 0) {
    x = mix(18, -18, zr(r));
    const a = 1 - sst(pr(r, 0, 0.25));
    vis = () => a;
  } else if (work) {
    x = -18 - 36 * eio3(clamp((v - 1.25) / 0.5));
    for (let i = 0; i < 4; i++) x += 9 * eio3(clamp((v - i * 0.3) / 0.22));
    vis = (i) => sst(clamp((v - i * 0.3 - 0.08) / 0.12)) * (1 - sst(clamp((v - 1.2) / 0.3)));
  } else {
    x = mix(-18, 18, eio3(pr(e, 0.02, 0.5)));
    vis = (i) => sst(clamp((x - XS[i] - 3) / 4));
  }
  XS.forEach((xx, i) => {
    const a = vis(i);
    if (a > 0.02) disc(c, xx, 0, 2.7 * a, G(c, q));
  });
  dot(c, x, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.5))));
} };
export const tuning = { beat: 1.2, a: "Tuning", b: "Tuned", keep: 3, w: 0.7, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const XT = 9, a = amt(e, r), x = XT * (1 - a) + a * 15 * Math.sin(swing(e, r)), col = G(c, clamp(DQ(this, e, 0.7, 0.25)));
  Lseg(c, -21, 0, 21, 0, col);
  Lseg(c, XT, -15, XT, -9, col);
  dot(c, x, 0);
} };
export const bridging = { beat: 1.2, a: "Bridging", b: "Bridged", keep: 5, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 16, Y = 6, work = e < 0, g = r >= 0 ? 1 - zr(r) : work ? sin2(ph(e, 1.2)) : eio3(pr(e, 0.02, 0.5)), q = clamp(DQ(this, e, 0.48, 0.22)), a = -PI + PI * g;
  if (g > 0.01) Rng(c, 0, Y, R, G(c, q), LW, -PI, a);
  disc(c, -R, Y, 3, G(c, q));
  disc(c, R, Y, 3, G(c, q));
  dot(c, R * Math.cos(a), Y + R * Math.sin(a), DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.5))));
} };

export default { dialing, joining, docking, 'signing-in': signingIn, tuning, bridging };
