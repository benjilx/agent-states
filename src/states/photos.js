// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { clamp, mix, nC, nF, nM, nW, nd, ph, pr, sin2, sst, zr } from "../shared.js";
export const focusing = { beat: 1.2, a: "Focusing", b: "Focused", keep: 5, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), f = nF(e, r, 0.4), d = e < 0 ? 12 - 4.5 * sin2(u / 0.5) - 2.2 * sin2((u - 0.5) / 0.42) : mix(12, 6.9, f), col = nC(this, c, e, 0.46);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) nd(c, sx * d, sy * d, 2.4, col);
  nM(this, c, e, r, 0, 0, 0.46);
} };
export const cropping = { beat: 1.2, a: "Cropping", b: "Cropped", keep: 5, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const g = e < 0 ? 0.6 * nW(e) : nF(e, r, 0.42), col = nC(this, c, e, 0.46), X = [-14.25, -4.75, 4.75, 14.25];
  X.forEach((x, i) => {
    for (const y of [-4.75, 4.75]) {
      if (i === 1 && y < 0) continue;
      nd(c, x, y, 2.4 * (i === 0 || i === 3 ? 1 - g : 1), col);
    }
  });
  nM(this, c, e, r, -4.75, -4.75, 0.46);
} };
export const retouching = { beat: 1.2, a: "Retouching", b: "Retouched", keep: 7, w: 0.48, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const g = e < 0 ? 0.55 * nW(e) : nF(e, r, 0.46), col = nC(this, c, e, 0.48), yy = (k) => {
    const x = -18 + 9 * k;
    return mix(k % 2 ? -6 : 6, -5 + 8 * (x / 18) * (x / 18), g) + 1;
  };
  for (let k = 0; k < 5; k++) if (k !== 2) nd(c, -18 + 9 * k, yy(k), 2.5, col);
  nM(this, c, e, r, 0, yy(2), 0.5);
} };
export const exporting = { beat: 1.2, a: "Exporting", b: "Exported", keep: 6, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const y = e < 0 ? 3 - 7 * nW(e) : mix(3, -13, nF(e, r, 0.42)), col = nC(this, c, e, 0.46);
  [[-9.5, 3], [-9.5, 12], [0, 12], [9.5, 12], [9.5, 3]].forEach(([x, q]) => nd(c, x, q, 2.5, col));
  nM(this, c, e, r, 0, y, 0.46);
} };
export const developing = { beat: 1.2, a: "Developing", b: "Developed", keep: 7, w: 0.52, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const u = ph(e, 1.2), col = nC(this, c, e, 0.52);
  for (let k = 0; k < 9; k++) {
    if (k === 4) continue;
    const i = k % 3, j = Math.floor(k / 3), d = i + j, a = r >= 0 ? 1 - zr(r) : e < 0 ? sin2((u - 0.07 * d) / 0.68) : sst(pr(e, 0.02 + 0.06 * d, 0.26));
    nd(c, (i - 1) * 9.4, (j - 1) * 9.4, mix(1.1, 2.5, a), col);
  }
  nM(this, c, e, r, 0, 0, 0.54);
} };
export const enhancing = { beat: 1.2, a: "Enhancing", b: "Enhanced", keep: 6, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const x = e < 0 ? -9 + 14 * nW(e) : mix(-9, 9, nF(e, r, 0.44)), col = nC(this, c, e, 0.46);
  for (let k = 0; k < 5; k++) {
    const xk = -18 + 9 * k, m = clamp((Math.abs(xk - x) - 5) / 4);
    nd(c, xk, 0, mix(2.6, 1.5, sst(clamp((xk - x + 3) / 6))) * m, col);
  }
  nM(this, c, e, r, x, 0, 0.48);
} };

export default { focusing, cropping, retouching, exporting, developing, enhancing };
