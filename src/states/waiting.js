// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { INKC, C, G } from "../pen.js";
import { CYC, DQ, DR, LW, Lseg, PI, Rng, clamp, disc, dot, eio3, hop, kick, md, mix, outE, pr, pulse, sst } from "../shared.js";
export const ringing = { beat: 1.2, a: "Ringing", b: "Answered", keep: 0, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const per = 1.2, SP = 0.62, work = e < 0, v = work ? md(e, per) : -1, env = work ? sst(pr(v, 0, 0.06)) * (1 - sst(pr(v, 0.5, 0.12))) : 0;
  const close = r >= 0 ? 1 - eio3(pr(r, 0, 0.3)) : work ? 0 : eio3(pr(e, 0.05, 0.45)), outer = r >= 0 ? sst(pr(r, 0.14, 0.3)) : work ? 1 : 1 - sst(pr(e, 0, 0.26)), q = clamp(DQ(this, e, 0.4, 0.2));
  for (const a of [0, PI]) {
    const L = (j) => work ? Math.max(pulse(v - 0.05 - 0.13 * j), pulse(v - 0.29 - 0.13 * j)) : 0, s1 = mix(SP, PI / 2 + 0.01, close);
    Rng(c, 0, 0, 10, C(mix(mix(132, 255, q), 255, clamp(L(0)))), LW, a - s1, a + s1);
    if (outer > 0.04) Rng(c, 0, 0, 16.5, C(mix(132, 255, clamp(L(1)))), LW, a - SP * outer, a + SP * outer);
  }
  dot(c, 1.7 * Math.sin(2 * PI * 9 * Math.max(0, v)) * env, 0, DR);
} };
export const onHold = { a: "On hold", b: "Connected", keep: 0, w: 0.52, W: 3, D: 2.3, draw(c, e, r = -1) {
  const XD = -20, XR = 20, RR = 5.2, PD = 6, TAU_ = 0.2, XL0 = -13.2, XR0 = 11.6, XE = XR - RR, RT = CYC - this.W - this.D, V = 6 * PD / (TAU_ + RT / 2 + this.W), work = e < 0, q = clamp(DQ(this, e, 0.48, 0.2)), col = G(c, q);
  const s = r >= 0 ? V * TAU_ + V * r * r / (2 * RT) : work ? V * e : V * TAU_ * (1 - Math.exp(-e / TAU_)), f = work || r >= 0 ? 0 : eio3(pr(e, 0.04, 0.42)), xf = mix(XD + DR, XE, f), xs = r >= 0 ? mix(XD, XE, eio3(pr(r, 0, 0.46))) : XD;
  const d0 = r >= 0 ? XL0 : Math.max(XL0, xf), d1 = r >= 0 ? Math.min(XR0, xs - 2.6) : mix(XR0, XE, f);
  if (d1 - d0 > 0.4) {
    c.save();
    c.beginPath();
    c.rect(d0, -6, d1 - d0, 12);
    c.clip();
    for (let k = -8; k <= 8; k++) {
      const x = k * PD + md(s, PD);
      Lseg(c, x - 1.2, 0, x + 1.2, 0, G(c, 0));
    }
    c.restore();
  }
  if (r >= 0 ? xs < XE - 0.3 : f > 0.01) Lseg(c, r >= 0 ? xs : XD, 0, r >= 0 ? XE : xf, 0, col);
  Rng(c, XR, 0, RR * (1 + (work || r >= 0 ? 0 : 0.12 * kick(e - 0.44, 9, 22))), col);
  dot(c, XD, 0, DR);
} };
export const queueing = { fade: 0.4, a: "Queueing", b: "Your turn", keep: 0, w: 0.48, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  c.save();
  c.scale(-1, 1);
  this.draw0(c, e, r);
  c.restore();
}, draw0(c, e, r = -1) {
  const per = 1.2, RX = -17.5, RR = 9.5, SL = [-1, 6.5, 14, 21.5], GR = 2.5, work = e < 0, j = work ? clamp(Math.floor((e + this.W) / per + 1e-6), 0, 2) : 3, v = work ? e + this.W - j * per : e, gcol = C(146);
  const p = pr(v, 0.1, 0.3), go = sst(p), sh = sst(pr(v, 0.34, 0.3)), q = clamp(DQ(this, e, 0.44, 0.2));
  Rng(c, RX, 0, RR * (1 + (r >= 0 ? 0 : 0.05 * kick(v - 0.4, 9, 22))), G(c, q));
  if (r >= 0) {
    for (let k = 0; k < 3; k++) disc(c, SL[k], 0, GR, gcol);
    dot(c, RX, 0, DR * (1 - sst(pr(r, 0, 0.2))));
    return dot(c, SL[3], 0, DR * outE(pr(r, 0.24, 0.22)));
  }
  for (let k = 0; k < 4; k++) {
    const white = k === 3 - j;
    let x = SL[k], y = 0, s = 1;
    if (k === 0) {
      x = mix(SL[0], RX, go);
      y = -6.5 * hop(p);
      if (!white) s = 1 - sst(pr(v, 0.46, 0.16));
    } else x = mix(SL[k], SL[k - 1], sh);
    if (white) dot(c, x, y, DR);
    else if (s > 0.03) disc(c, x, y, GR * s, gcol);
  }
  if (work) {
    const s = outE(pr(v, 0.64, 0.2));
    if (s > 0.03) disc(c, SL[3], 0, GR * s, gcol);
  }
} };
export const typing = { beat: 1.2, a: "Typing", b: "Replied", keep: 0, w: 0.78, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const per = 1.2, XS = [-11, 0, 11], GR = 3.5, X0 = -17, X1 = 14, work = e < 0, v = work ? md(e, per) : 0, gs = r >= 0 ? sst(pr(r, 0.2, 0.24)) : work ? 1 : 1 - sst(pr(e, 0, 0.2)), gcol = C(152);
  for (let i = 0; i < 2; i++) if (gs > 0.03) disc(c, XS[i], work ? -6 * hop(pr(v, 0.1 + 0.13 * i, 0.34)) : 0, GR * gs, gcol);
  if (work) return dot(c, XS[2], -6 * hop(pr(v, 0.36, 0.34)), DR);
  if (r >= 0) {
    const g = sst(pr(r, 0, 0.26)), x = mix(X1, XS[2], sst(pr(r, 0.2, 0.26)));
    if (g < 0.98) Lseg(c, mix(X0, X1, g), 0, X1, 0, G(c, 1 - 0.5 * g));
    return dot(c, x, 0, DR);
  }
  const p = pr(e, 0.04, 0.3), w = pr(e, 0.36, 0.44), wl = mix(w, sst(w), 0.5);
  if (e < 0.36) return dot(c, mix(XS[2], X0, sst(p)), -9 * hop(p), DR);
  Lseg(c, X0, 0, mix(X0, X1, wl), 0, INKC);
  dot(c, mix(X0, X1, wl), 0, DR);
} };
export const pending = { span: [-1.925, 0], a: "Pending", b: "Approved", keep: 0, w: 0.86, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 15, N = 10, TF = 0.88, RT = CYC - this.W - this.D, om = 4 * PI / (RT / 2 + this.W), top = -PI / 2, work = e < 0, q = clamp(DQ(this, e, 0.84, 0.2)), p = clamp(e / TF), v = om * TF / (2 * PI);
  const g = work || r >= 0 ? 0 : 2 * PI * (3 * p * p - 2 * p * p * p + v * (p * p * p - 2 * p * p + p)), th = r >= 0 ? top + om * r * r / (2 * RT) : work ? top + om * RT / 2 + om * (e + this.W) : top + g;
  const open = r >= 0 ? 1 - eio3(pr(r, 0, 0.4)) : 0, pop = work || r >= 0 ? 1 : 1 + 0.06 * kick(e - TF + 0.02, 9, 22);
  for (let i = 0; i < N; i++) {
    const a = top + 2 * PI * (i + 0.5) / N;
    if (r >= 0) {
      const hw = mix(6e-3, PI / N + 0.01, open);
      Rng(c, 0, 0, R, G(c, q), mix(4.2, LW, open), a - hw, a + hw);
    } else if (g < a - top + 0.12) Rng(c, 0, 0, R, G(c, 0), 4.2, a - 6e-3, a + 6e-3);
  }
  if (g > 0.02) Rng(c, 0, 0, R * pop, G(c, mix(0.6, 1, q)), LW, top, top + Math.min(g, 2 * PI));
  dot(c, R * pop * Math.cos(th), R * pop * Math.sin(th), DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - TF + 0.02, 9, 22))));
} };
export const charging = { span: [-2.6, -0.2], a: "Charging", b: "Charged", keep: 5, w: 0.8, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const per = 1.2, XS = [-13.5, -4.5, 4.5, 13.5], H0 = 3.6, H1 = 8, work = e < 0, q = clamp(DQ(this, e, 0.8, 0.22));
  XS.forEach((x, i) => {
    const a = md(e - 0.3 * i, per), on = r >= 0 || e - a < -this.W || !work && a > e + 0.5 ? 0 : sst(a / 0.12) * (1 - sst((a - 0.24) / 0.16)), t0 = 0.06 + 0.17 * i;
    const s = r >= 0 ? 1 - sst(pr(r, 0.05 * (3 - i), 0.24)) : work ? on : Math.max(e - a < 0 ? on : 0, outE(pr(e, t0, 0.2)));
    const h = mix(H0, H1, s) * (1 + (work || r >= 0 ? 0 : 0.1 * kick(e - t0 - 0.16, 9, 22)));
    Lseg(c, x, -h, x, h, G(c, s * (work ? 0.85 : mix(0.85, 1, q))));
  });
} };

export default { ringing, 'on-hold': onHold, queueing, typing, pending, charging };
