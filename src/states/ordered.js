// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { OMG, PI, RT5, clamp, disc, eio3, mix, nC, nF, nM, nW, nd, pr, sst, zr } from "../shared.js";
const RO = (e, r) => {
  const K = 4 * PI / 4.1, U = 0.6, t = r >= 0 ? r : e + 3.6 + RT5;
  if (r < 0 && e >= 0) {
    const z = Math.min(e, U);
    return K * (3.8 + z - z * z / (2 * U));
  }
  if (t >= U) return K * (t - U / 2);
  const p = Math.max(0, t) / U;
  return K * U * (p * p * p - p * p * p * p / 2);
};
export default {
  "packing": { beat: 1.2, a: "Packing", b: "Packed", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const S = 9, f = r >= 0 ? 1 - clamp(r / RT5) : e < 0 ? 0 : pr(e, 0.02, 0.52), w = nW(e), col = nC(this, c, e, 0.5);
    const inn = eio3(clamp(f / 0.62)), shut = eio3(clamp((f - 0.42) / 0.58)), oy = 4 * (1 - sst(f));
    [[-S, S], [0, S], [S, S], [-S, 0], [S, 0], [-S, -S], [S, -S]].forEach(([x, y]) => nd(c, x, y + oy, 2.4, col));
    const a = mix(0.87 + 0.16 * w, PI, shut);
    for (const s of [-1, 1]) nd(c, s * (S + S * Math.cos(a)), -S - S * Math.sin(a) + oy, 2.4, col);
    nM(this, c, e, r, 0, mix(-18 + 6.5 * w, 0, inn) + oy, 0.52);
  } },
  "shipping": { beat: 1.2, a: "Shipping", b: "Shipped", keep: 5, w: 0.48, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const T = 0.9, d1 = OMG * T / 2, A = 2 * PI - d1, col = nC(this, c, e, 0.48);
    let q;
    if (r >= 0) {
      const p = clamp(r / RT5);
      q = d1 + A * (3 * p * p - 2 * p * p * p) + OMG * RT5 * (p * p * p - p * p);
    } else if (e < 0) q = OMG * (e + 3.6);
    else {
      const z = Math.min(e, T);
      q = OMG * (z - z * z / (2 * T));
    }
    const sea = (x2) => 7 + 3 * Math.sin(2 * PI * x2 / 32 + q), x = e < 0 ? -11 + 5 * nW(e) : mix(-11, 12, nF(e, r, 0.5));
    for (let k = 0; k < 6; k++) {
      const xk = -20 + 8 * k;
      nd(c, xk, sea(xk), 2.4, col);
    }
    nM(this, c, e, r, x, sea(x) - 8.6, 0.5, 0.1);
  } },
  "returning": { beat: 1.2, a: "Returning", b: "Returned", keep: 6, w: 0.56, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const L1 = 18, RA = 8, LA = PI * RA, L = 2 * L1 + LA, at = (h2) => h2 <= L1 ? [-11 + h2, -RA] : h2 <= L1 + LA ? [7 + RA * Math.sin((h2 - L1) / RA), -RA * Math.cos((h2 - L1) / RA)] : [7 - (h2 - L1 - LA), RA];
    const h = r >= 0 ? L * (1 - zr(r)) : e < 0 ? L * 0.44 * nW(e) : L * eio3(pr(e, 0.02, 0.54)), col = nC(this, c, e, 0.56);
    for (let s = 0; s < L - 5; s += 8.51) {
      const a = sst(clamp((h - s - 5.5) / 3));
      if (a > 0.03) {
        const [x2, y2] = at(s);
        disc(c, x2, y2, 2.3 * a, col);
      }
    }
    const [x, y] = at(h);
    nM(this, c, e, r, x, y, 0.58);
  } },
  "reordering": { span: [-2.05, 0], a: "Reordering", b: "Reordered", keep: 7, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const q = RO(e, r) - PI / 2, col = nC(this, c, e, 0.5), R = 12.5;
    for (let k = 1; k < 6; k++) nd(c, R * Math.cos(q + k * PI / 3), R * Math.sin(q + k * PI / 3), 2.4, col);
    nM(this, c, e, r, R * Math.cos(q), R * Math.sin(q), 0.56, 0.1);
  } }
};
