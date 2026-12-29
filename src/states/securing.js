// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, LW, Lseg, OMG, PI, RT5, Rng, alpha, amt, clamp, disc, dot, eio3, hm, kick, line, md, mix, outE, ph, pr, pulse, sin2, sst, swing, zr } from "../shared.js";
export const locking = { beat: 1.8, a: "Locking", b: "Locked", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const work = e < 0, v = md(e, 1.8), A = [0, 2.2, -1.6, 0], n = Math.min(2, Math.floor(v / 0.6)), th = -PI / 2 + (r >= 0 ? 0 : work ? mix(A[n], A[n + 1], eio3(clamp((v - n * 0.6) / 0.5))) : 2 * PI * eio3(pr(e, 0.02, 0.5)));
  const col = G(c, clamp(DQ(this, e, 0.5, 0.22))), cs = Math.cos(th), sn = Math.sin(th);
  Rng(c, 0, 0, 16.5, col);
  Lseg(c, 8.6 * cs, 8.6 * sn, 11.6 * cs, 11.6 * sn, col);
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.52))));
} };
export const encrypting = { beat: 1.2, a: "Encrypting", b: "Encrypted", keep: 7, w: 0.6, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const a = amt(e, r, 2.6), p = swing(e, r), col = G(c, clamp(DQ(this, e, 0.6, 0.24)));
  [-18, -9, 9, 18].forEach((x, k) => {
    const h = 5 * a * (0.5 + 0.5 * Math.sin(p + k * 1.7));
    Lseg(c, x, -h, x, h, col, 4.8);
  });
  dot(c, 0, 0);
} };
export const blocking = { beat: 1.8, a: "Blocking", b: "Blocked", keep: 5, w: 0.34, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const XW = 3, HIT = XW - LW / 2 - 2.4, LANE = [-7, 6, 0], work = e < 0, on = work || r < 0 && e < 0.6, t = work ? md(e, 0.6) : e, n = work ? Math.floor((e + 3.6 + 1e-6) / 0.6) % 3 : 0, flinch = on ? 1.3 * pulse((t - 0.3) * 1.6) : 0;
  if (on) {
    const y = LANE[n];
    if (t < 0.3) {
      const p = t / 0.3;
      alpha(c, sst(clamp(p / 0.25)), () => disc(c, mix(-24, HIT, p), y, 2.4, G(c, 0)));
    } else {
      const p = (t - 0.3) / 0.3;
      if (p < 1) alpha(c, 1 - p, () => disc(c, mix(HIT, -9, outE(p)), y + 5 * p * (y < 0 ? -1 : 1), 2.4, G(c, 0)));
    }
  }
  Lseg(c, XW + flinch, -15, XW + flinch, 15, G(c, clamp(DQ(this, e, 0.34, 0.22))));
  dot(c, 15, 0, DR * (1 + (work || r >= 0 ? 0 : 0.12 * kick(e - 0.36))));
} };
export const patching = { beat: 1.2, a: "Patching", b: "Patched", keep: 5, w: 0.52, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 14, A = -PI / 4, GW = 0.46, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.52, 0.22)));
  for (const k of [0, 1]) {
    const a = A + k * PI, t0 = 0.02 + k * 0.16, d = r >= 0 ? 7 * zr(r) : work ? 7 - 3.5 * sin2(u * 2 - k) : 7 * (1 - eio3(pr(e, t0, 0.32))) - 1.1 * kick(e - t0 - 0.34);
    Rng(c, 0, 0, R, col, LW, a + GW, a + PI - GW);
    Rng(c, d * Math.cos(a), d * Math.sin(a), R, col, LW, a - GW + 0.14, a + GW - 0.14);
  }
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.52))));
} };
export const sealing = { beat: 1.2, a: "Sealing", b: "Sealed", keep: 4, w: 0.36, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const H = 12.5, CR = 5.5, work = e < 0, f = r >= 0 ? 1 - zr(r) : work ? 0 : eio3(pr(e, 0.02, 0.34)), s = work ? 6 - 3 * sin2(ph(e, 1.2)) : 6 * (1 - f), arm = mix(6, H, f), col = G(c, clamp(DQ(this, e, 0.36, 0.22)));
  for (const d of [-1, 1]) {
    const x = d * (H + s);
    c.beginPath();
    c.moveTo(x - d * arm, -H);
    c.arcTo(x, -H, x, 0, CR);
    c.arcTo(x, H, x - d * arm, H, CR);
    c.lineTo(x - d * arm, H);
    c.lineJoin = "round";
    line(c, col);
  }
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.36))));
} };
export const guarding = { a: "Guarding", b: "Guarded", keep: 5, w: 0.86, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 15, om = OMG / 4, T = 0.9, DL = om * 0.95, work = e < 0, q = clamp(DQ(this, e, 0.86, 0.22));
  const th = r >= 0 ? om * r * r / (2 * RT5) : work ? -DL + om * (e + 3.6) : -DL + DL * hm(clamp(e / T), om * T / DL);
  for (let k = 0; k < 4; k++) {
    const a = th + k * PI / 2;
    disc(c, R * Math.cos(a), R * Math.sin(a), 2.7 + 0.8 * q, G(c, q));
  }
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.9))));
} };

export default { locking, encrypting, blocking, patching, sealing, guarding };
