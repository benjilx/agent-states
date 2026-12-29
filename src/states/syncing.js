// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { INKC, C, G } from "../pen.js";
import { CYC, DQ, DR, LW, Lseg, PI, Rng, bnc, clamp, disc, dot, eio3, hop, kick, line, md, mix, ph, pr, sst, swell } from "../shared.js";
export const pairing = { a: "Pairing", b: "Paired", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const FAR = 13.5, NEAR = 6.1, RR = 5.6, TAU_ = 0.35, RT = CYC - this.W - this.D, om = 2 * PI / (this.W + TAU_ + RT / 2), work = e < 0;
  const cl = r >= 0 ? 1 - sst(clamp(r / RT)) : work ? 0.62 * (1 - Math.cos(2 * PI * (e + this.W) / 1.8)) / 2 : eio3(pr(e, 0.04, 0.46));
  const ang = r >= 0 ? om * r * r / (2 * RT) : work ? r < -1 ? 2 * PI * e / 3.6 - om * TAU_ : om * (RT / 2 + e + this.W) : -om * TAU_ * Math.exp(-e / TAU_), s = mix(FAR, NEAR, cl), pop = work || r >= 0 ? 1 : 1 + 0.12 * kick(e - 0.46, 9, 22), ca = Math.cos(ang), sa = Math.sin(ang);
  c.beginPath();
  c.arc(s * ca, s * sa, RR * pop, 0, 7);
  line(c, G(c, clamp(DQ(this, e, 0.5, 0.22))));
  dot(c, -s * ca, -s * sa, DR * pop);
} };
export const merging = { beat: 1.2, a: "Merging", b: "Merged", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const per = 1.2, R1 = 9.6, R2 = 6.2, D0 = 21.5, D1 = 8.5, TH = -0.42, RT = CYC - this.W - this.D, work = e < 0, p = pr(e, 0.04, 0.56);
  const d = r >= 0 ? D0 * sst(clamp(r / RT)) : work ? mix(D0, D1, (1 - Math.cos(2 * PI * md(e, per) / per)) / 2) : D0 * (1 - mix(p, sst(p), 0.7)), col = G(c, clamp(DQ(this, e, 0.5, 0.22)));
  const ux = Math.cos(TH), uy = Math.sin(TH), x1 = -ux * d * 0.32, y1 = -uy * d * 0.32, x2 = ux * d * 0.68, y2 = uy * d * 0.68, ac = (v) => Math.acos(clamp(v, -1, 1) === v ? v : v < -1 ? -1 : 1);
  const a1 = d >= R1 + R2 ? 0 : d <= R1 - R2 ? 0 : ac((d * d + R1 * R1 - R2 * R2) / (2 * d * R1)), a2 = d >= R1 + R2 ? 0 : d <= R1 - R2 ? PI : ac((d * d + R2 * R2 - R1 * R1) / (2 * d * R2));
  c.beginPath();
  c.arc(x1, y1, R1, TH + a1, TH + 2 * PI - a1);
  line(c, col);
  if (a2 < PI - 0.02) {
    c.beginPath();
    c.arc(x2, y2, R2, TH + PI + a2, TH + 3 * PI - a2);
    line(c, col);
  }
  disc(c, x2, y2, 2.7 * sst(clamp((d - 3) / 5)), C(160));
  dot(c, x1, y1, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.56, 9, 22))));
} };
export const downloading = { beat: 0.8, a: "Downloading", b: "Downloaded", keep: 8, w: 0.92, W: 3.2, D: 2.2, draw(c, e, r = -1) {
  const per = 0.8, YT = 17, RS = YT - LW / 2 - DR, work = e < 0, y = RS - (work ? 24 * hop(md(e, per) / per) : r >= 0 ? 0 : bnc(e, 13, 0.36, 2.6)), hit = work ? md(e, per) : -1;
  Lseg(c, -13, YT + (work ? 0.9 * swell(hit, 0.05) : 0), 13, YT + (work ? 0.9 * swell(hit, 0.05) : 0), G(c, clamp(DQ(this, e, 0.92, 0.25))));
  dot(c, 0, y, DR);
} };
export const uploading = { back: 0.6, a: "Uploading", b: "Uploaded", keep: 6, w: 0.95, W: 3.2, D: 2.2, draw(c, e, r = -1) {
  const X0 = -19, X1 = 19, Y = 3, N = 6, RT = CYC - this.W - this.D, work = e < 0, s = (N - 2) * (e + this.W) / this.W, q = clamp(DQ(this, e, 0.85, 0.25)), back = r >= 0 ? sst(pr(r, 0.12, 0.42)) : 0;
  const p = r >= 0 ? (N - 1) * (1 - back) : work ? s - 0.8 * Math.sin(2 * PI * s) / (2 * PI) : N - 2 + sst(clamp(e / 0.55)), lit = r >= 0 ? 1 - sst(pr(r, 0, 0.22)) : 1;
  for (let i = 0; i < N; i++) disc(c, mix(X0, X1, i / (N - 1)), Y, 2.1, G(c, lit * clamp((p - i) * 3 + 0.5)));
  dot(c, mix(X0, X1, p / (N - 1)), Y - (r >= 0 ? 8 * hop(pr(r, 0.12, 0.42)) : 0), DR);
} };
export const updating = { beat: 0.9, a: "Updating", b: "Updated", keep: 5, w: 1.2, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const per = 0.9, R = 17, TL = 2.2, TF = 1.3, N = 10, RT = CYC - this.W - this.D, work = e < 0, top = -PI / 2;
  let th = top, a0 = 0, a1 = 0, wc = INKC;
  for (let i = 0; i < N; i++) {
    const a = top + 2 * PI * i / N;
    Rng(c, 0, 0, R, G(c, 0), LW, a + 0.16, a + 2 * PI / N - 0.16);
  }
  if (work) {
    th = top + 2 * PI * md(e, per) / per;
    Rng(c, 0, 0, R, C(180), LW, th - TL, th);
  } else if (r >= 0) {
    const p = sst(clamp(r / RT));
    Rng(c, 0, 0, R, G(c, 1 - sst(pr(r, 0, 0.3)) * 0.46), LW, top + (2 * PI - TL) * p, top + 2 * PI);
  } else {
    const p = clamp(e / TF), f = 3 * p * p - 2 * p * p * p + TF / per * (p * p * p - 2 * p * p + p);
    th = top + 2 * PI * f;
    if (th - TL < top) Rng(c, 0, 0, R, C(180), LW, th - TL, Math.min(th, top));
    Rng(c, 0, 0, R, INKC, LW, top, th);
  }
  dot(c, R * Math.cos(th), R * Math.sin(th), DR);
} };
export const syncing = { span: [-4.15 / 3, 0], a: "Syncing", b: "Synced", keep: 4, w: 0.85, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const HA = 13, R = 8, TAU_ = 0.3, RT = CYC - this.W - this.D, per = (TAU_ + this.W + RT / 2) / 3, PL = 4 * HA + 2 * PI * R, work = e < 0, q = clamp(DQ(this, e, 0.85, 0.25)), col = G(c, q);
  const ph2 = r >= 0 ? 0.25 + r * r / (2 * RT * per) : work ? 0.25 - TAU_ / per + e / per : 0.25 - TAU_ / per * Math.exp(-e / TAU_);
  const at = (f) => {
    const s = md(f, 1) * PL;
    if (s < 2 * HA) return [-HA + s, -R];
    if (s < 2 * HA + PI * R) {
      const a2 = -PI / 2 + (s - 2 * HA) / R;
      return [HA + R * Math.cos(a2), R * Math.sin(a2)];
    }
    if (s < 4 * HA + PI * R) return [HA - (s - 2 * HA - PI * R), R];
    const a = PI / 2 + (s - 4 * HA - PI * R) / R;
    return [-HA + R * Math.cos(a), R * Math.sin(a)];
  };
  Lseg(c, -HA, -R, HA, -R, col);
  Lseg(c, -HA, R, HA, R, col);
  const g = at(ph2 + 0.5), w = at(ph2);
  disc(c, g[0], g[1], DR, C(mix(150, 185, q)));
  dot(c, w[0], w[1], DR);
} };

export default { pairing, merging, downloading, uploading, updating, syncing };
