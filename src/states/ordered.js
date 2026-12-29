// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { LW, OMG, PI, RT5, Rng, clamp, disc, eio3, mix, nC, nF, nM, nW, nd, outE, ph, pr, sin2, sst, zr } from "../shared.js";
const TK = (() => {
  const X0 = -23, X1 = -0.5, X2 = 15, BACK = 0.35, N = 3250, T = 3.25, F = 0.62, S = [0];
  const v = (t) => sst(clamp(t / 0.45)) * (1 + 0.5 * Math.cos(2 * PI * (t - T + 0.6) / 1.2) * 1);
  for (let i = 1; i <= N; i++) S.push(S[i - 1] + v((i - 0.5) * T / N) * T / N);
  const K = (X1 - X0) / S[N], V1 = K * v(T);
  return (e, r) => {
    if (r >= 0 || e < -3.6 + BACK) {
      const p2 = clamp((r >= 0 ? r : e + 3.6 + RT5) / (RT5 + BACK));
      const over = r < -1 || (r >= 0 && e < 0);
      return mix(over ? X1 : X2, X0, p2 * p2 * p2 * (10 - 15 * p2 + 6 * p2 * p2)) + (over ? V1 * (RT5 + BACK) * (p2 - 6 * p2 ** 3 + 8 * p2 ** 4 - 3 * p2 ** 5) : 0);
    }
    if (e < 0) {
      const i = clamp((e + T) / T) * N, j = Math.min(N - 1, Math.floor(i));
      return X0 + K * mix(S[j], S[j + 1], i - j);
    }
    const p = clamp(e / F);
    return X1 + (X2 - X1) * (3 * p * p - 2 * p * p * p) + V1 * F * (p * p * p - 2 * p * p + p);
  };
})();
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
export const adding = { beat: 1.2, a: "Adding", b: "Added", keep: 3, w: 0.44, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), col = nC(this, c, e, 0.44);
  for (let k = 0; k < 4; k++) {
    const g = r >= 0 ? 1 - zr(r) : e < 0 ? 0.8 * sin2((u - 0.08 * k) / 0.7) : outE(pr(e, 0.02 + 0.06 * k, 0.3)), a = -PI / 2 + k * PI / 2, R = mix(20, 10.6, g);
    nd(c, R * Math.cos(a), R * Math.sin(a), mix(1.2, 2.5, g), col);
  }
  nM(this, c, e, r, 0, 0, 0.46);
} };
export const packing = { beat: 1.2, a: "Packing", b: "Packed", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const S = 9, f = r >= 0 ? 1 - clamp(r / RT5) : e < 0 ? 0 : pr(e, 0.02, 0.52), w = nW(e), col = nC(this, c, e, 0.5);
  const inn = eio3(clamp(f / 0.62)), shut = eio3(clamp((f - 0.42) / 0.58)), oy = 4 * (1 - sst(f));
  [[-S, S], [0, S], [S, S], [-S, 0], [S, 0], [-S, -S], [S, -S]].forEach(([x, y]) => nd(c, x, y + oy, 2.4, col));
  const a = mix(0.87 + 0.16 * w, PI, shut);
  for (const s of [-1, 1]) nd(c, s * (S + S * Math.cos(a)), -S - S * Math.sin(a) + oy, 2.4, col);
  nM(this, c, e, r, 0, mix(-18 + 6.5 * w, 0, inn) + oy, 0.52);
} };
export const shipping = { beat: 1.2, a: "Shipping", b: "Shipped", keep: 5, w: 0.48, W: 3.6, D: 1.9, draw(c, e, r = -1) {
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
} };
export const tracking = { redo: 0.5, a: "Tracking", b: "Tracked", keep: 5, w: 0.52, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const P = [-23, -15.5, -8, -0.5], x = TK(e, r), col = nC(this, c, e, 0.52);
  P.forEach((q) => nd(c, q, 0, mix(1.5, 2.5, sst(clamp((x - q + 5) / 10))) * sst(clamp((Math.abs(q - x) - 3.6) / 4.4)), col));
  const g = 0.98 * sst(clamp((x + 0.4) / 4)) * (1 - sst(clamp((x - 11) / 3.8)));
  if (g < 0.02) Rng(c, 15, 0, 7.4, col);
  else Rng(c, 15, 0, 7.4, col, LW, PI + g, 3 * PI - g);
  nM(this, c, e, r, x, 0, 0.6, 0.1);
} };
export const returning = { beat: 1.2, a: "Returning", b: "Returned", keep: 6, w: 0.56, W: 3.6, D: 1.9, draw(c, e, r = -1) {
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
} };
export const reordering = { span: [-2.05, 0], a: "Reordering", b: "Reordered", keep: 7, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const q = RO(e, r) - PI / 2, col = nC(this, c, e, 0.5), R = 12.5;
  for (let k = 1; k < 6; k++) nd(c, R * Math.cos(q + k * PI / 3), R * Math.sin(q + k * PI / 3), 2.4, col);
  nM(this, c, e, r, R * Math.cos(q), R * Math.sin(q), 0.56, 0.1);
} };

export default { adding, packing, shipping, tracking, returning, reordering };
