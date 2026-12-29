// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { Rng, clamp, disc, eio3, mix, nC, nF, nM, nW, nd, outE, ph, polyAt, polyLen, pr, sin2, sst, zr } from "../shared.js";
export const researching = { beat: 1.2, a: "Researching", b: "Researched", keep: 8, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const M = [-14, 0], T1 = [[-1, -5.5], [-1, 5.5]], T2 = [[12, -11], [12, 0], [12, 11]], u = ph(e, 1.2), col = nC(this, c, e, 0.5);
  const g1 = r >= 0 ? 1 - zr(r) : e < 0 ? eio3(clamp((u - 0.03) / 0.28)) * (1 - eio3(clamp((u - 0.66) / 0.28))) : eio3(pr(e, 0.02, 0.28));
  const g2 = r >= 0 ? 1 - zr(r) : e < 0 ? 0 + eio3(clamp((u - 0.22) / 0.26)) * (1 - eio3(clamp((u - 0.52) / 0.26))) : eio3(pr(e, 0.18, 0.3));
  const m = T1.map((q) => [mix(M[0], q[0], g1), mix(M[1], q[1], g1)]), par = [m[0], [(m[0][0] + m[1][0]) / 2, 0], m[1]];
  T2.forEach((q, k) => nd(c, mix(par[k][0], q[0], g2), mix(par[k][1], q[1], g2), 2.4 * sst(g2), col));
  m.forEach((q) => nd(c, q[0], q[1], 2.5 * sst(clamp(g1 * 1.6)), col));
  nM(this, c, e, r, M[0], M[1], 0.5);
} };
export const browsing = { beat: 1.2, a: "Browsing", b: "Browsed", keep: 5, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const f = nF(e, r), s = e < 0 ? eio3(clamp(ph(e, 1.2) / 0.6)) : 0, col = nC(this, c, e, 0.46), sh = 13.5 * f, top = mix(20, 29.5, f);
  for (let j = -4; j <= 4; j++) {
    const y = (j - s) * 9, d = Math.abs(y), a = clamp(((y < 0 ? top : 20) - d) / 5) * clamp((d - 5) / 4) * (y > 0 ? 1 - f : 1);
    nd(c, 0, y + sh, 2.4 * sst(a), col);
  }
  nM(this, c, e, r, 0, sh, 0.48);
} };
export const asking = { beat: 1.2, a: "Asking", b: "Asked", keep: 3, w: 0.48, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), col = nC(this, c, e, 0.48), MX = -15, RX = 13, RR = 7.5, cf = r >= 0 ? 1 - zr(r) : e < 0 ? 0 : outE(pr(e, 0.24, 0.26));
  Rng(c, RX, 0, RR, col);
  if (e < 0) {
    const p = clamp((u - 0.06) / 0.62);
    nd(c, mix(MX + 8, RX - RR - 4, eio3(p)), 0, 2.3 * sin2(p), col);
  } else if (r < 0) {
    const p = pr(e, 0.02, 0.3);
    nd(c, mix(RX - RR - 4, MX + 8, eio3(p)), 0, 2.3 * sin2(p), col);
  }
  nd(c, RX, 0, 2.6 * cf, col);
  nM(this, c, e, r, MX, 0, 0.32);
} };
export const approving = { beat: 1.2, a: "Approving", b: "Approved", keep: 6, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const P = [[-15, 1], [-6, 10], [15, -11]], L = polyLen(P), col = nC(this, c, e, 0.5), h = r >= 0 ? L * (1 - zr(r)) : e < 0 ? L * 0.52 * nW(e) : L * eio3(pr(e, 0.02, 0.46));
  for (let s = 0; s < L - 3; s += 7.05) {
    const a = sst(clamp((h - s - 5.5) / 3));
    if (a > 0.03) {
      const [x2, y2] = polyAt(P, s);
      disc(c, x2, y2, 2.3 * a, col);
    }
  }
  const [x, y] = polyAt(P, h);
  nM(this, c, e, r, x, y, 0.52);
} };
export const reporting = { beat: 1.2, a: "Reporting", b: "Reported", keep: 6, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const Y = [-9, 0, 9], LEN = [2, 4, 3], u = ph(e, 1.2), col = nC(this, c, e, 0.5);
  for (let k = 0; k < 3; k++) {
    const g = r >= 0 ? 1 - zr(r) : e < 0 ? 0.78 * sin2((u - 0.07 * k) / 0.82) : eio3(pr(e, 0.02 + 0.06 * k, 0.38)), h = mix(1, LEN[k], g), n = k === 1 ? h - 1 : h;
    for (let i = 0; i < 4; i++) nd(c, -13.5 + 9 * i, Y[k], 2.5 * sst(clamp(n - i)), col);
    if (k === 1) nM(this, c, e, r, -13.5 + 9 * (h - 1), 0, 0.5);
  }
} };
export const responding = { beat: 1.2, a: "Responding", b: "Responded", keep: 7, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), col = nC(this, c, e, 0.46);
  nd(c, -13.5, -6, 2.5, col);
  nd(c, -4.5, -6, 2.5, col);
  for (let k = 0; k < 2; k++) {
    const a = r >= 0 ? 1 - zr(r) : e < 0 ? sst(clamp((u - 0.08 - 0.2 * k) / 0.16)) * (1 - sst(clamp((u - 0.72) / 0.2))) : outE(pr(e, 0.02 + 0.12 * k, 0.24));
    nd(c, 4.5 - 9 * k, 6, 2.5 * a, col);
  }
  nM(this, c, e, r, 13.5, 6, 0.44);
} };

export default { researching, browsing, asking, approving, reporting, responding };
