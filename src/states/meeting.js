// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { DR, KK, LW, PI, Rng, clamp, dot, md, mix, nC, nF, nM, nW, nd, outE, ph, pr, sin2, sst, zr } from "../shared.js";
export const admitting = { beat: 1.2, a: "Admitting", b: "Admitted", keep: 6, w: 0.48, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), f = nF(e, r, 0.46), col = nC(this, c, e, 0.48), ox = 3 * f, kn = e < 0 ? 5 * (sin2(u / 0.36) + sin2((u - 0.36) / 0.36)) : 0;
  nd(c, 2 + ox, -5, 2.5, col);
  nd(c, -8 + ox, 5, 2.5, col);
  nd(c, mix(20, 2 + ox, f) - kn, 5, 2.5, col);
  nM(this, c, e, r, -8 + ox, -5, 0.5);
} };
export const muting = { beat: 1.2, a: "Muting", b: "Muted", keep: 3, w: 0.4, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), f = nF(e, r, 0.36), col = nC(this, c, e, 0.4), L = e < 0 ? 1 + 2 * sin2(u / 0.5) + 1.2 * sin2((u - 0.5) / 0.42) : 1 - f;
  for (let j = 0; j < 3; j++) nd(c, 9, 9 - 9 * j, mix(1.3, 2.6, sst(clamp(L - j))), col);
  nM(this, c, e, r, -8, 0, 0.4);
} };
export const presenting = { beat: 1.2, a: "Presenting", b: "Presented", keep: 7, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const g = e < 0 ? 0.55 * nW(e) : nF(e, r, 0.44), hx = mix(9.5, 18, g), hy = mix(7.5, 12.5, g), col = nC(this, c, e, 0.46);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) nd(c, sx * hx, sy * hy, 2.5, col);
  nM(this, c, e, r, 0, 0, 0.48);
} };
export const recording = { beat: 1.2, a: "Recording", b: "Recorded", keep: 6, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), g = e < 0 ? 0.64 * nW(e) : nF(e, r, 0.48), col = nC(this, c, e, 0.5), bl = e < 0 ? 1 - 0.14 * sin2(md(u * 2, 1)) : 1;
  if (g > 0.012) Rng(c, 0, 0, 13, col, LW, -PI / 2, -PI / 2 + 2 * PI * Math.min(g, 1) + (g > 0.999 ? 0.01 : 0));
  dot(c, 0, 0, DR * bl * KK(e < 0, r, e, 0.52));
} };
export const transcribing = { beat: 1.2, a: "Transcribing", b: "Transcribed", keep: 9, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), col = nC(this, c, e, 0.5), sp = e < 0 ? 1 + 0.1 * sin2(md(u * 3, 1)) * (1 - sst(clamp((u - 0.7) / 0.2))) : 1;
  for (let k = 0; k < 4; k++) {
    const a = r >= 0 ? 1 - zr(r) : e < 0 ? sst(clamp((u - 0.06 - 0.15 * k) / 0.15)) * (1 - sst(clamp((u - 0.78) / 0.2))) : outE(pr(e, 0.02 + 0.08 * k, 0.24));
    nd(c, -8.5 + 9 * k, 0, 2.5 * a, col);
  }
  dot(c, -18.5, 0, DR * sp * KK(e < 0, r, e, 0.5));
} };
export const raising = { beat: 1.2, a: "Raising", b: "Raised", keep: 4, w: 0.44, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const g = e < 0 ? 0.38 * nW(e) : nF(e, r, 0.4), col = nC(this, c, e, 0.44), t = e - 0.4, wv = r < 0 && t > 0 ? 2 * Math.sin(2 * PI * 3.2 * t) * Math.exp(-t * 4.5) : 0;
  [-13.5, -4.5, 13.5].forEach((x) => nd(c, x, 7, 2.5, col));
  nM(this, c, e, r, 4.5 + wv, 7 - 15.5 * g, 0.42);
} };

export default { admitting, muting, presenting, recording, transcribing, raising };
