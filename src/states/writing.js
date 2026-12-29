// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, KK, PI, amt, clamp, disc, dot, eio3, mix, outE, ph, pr, sin2, sst, swing, zr } from "../shared.js";
export default {
  "reviewing": { beat: 1.2, a: "Reviewing", b: "Reviewed", keep: 6, w: 0.48, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const X0 = -13.5, Y = 7, TOP = -6, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.48, 0.22)));
    const p = r >= 0 ? 3 * (1 - zr(r)) : work ? 3 * sin2(u) : 3 * eio3(pr(e, 0.02, 0.46));
    for (let k = 0; k < 4; k++) {
      const seen = sst(clamp((p - k + 0.5) / 0.5)), fix = k === 2 ? sst(clamp((p - 1.45) / 0.5)) : 1;
      disc(c, X0 + 9 * k, Y + 6 * (1 - fix), 2.1 + 0.4 * seen, col);
    }
    dot(c, X0 + 9 * p, TOP - 3.4 * Math.abs(Math.sin(PI * p)), DR * KK(work, r, e, 0.5));
  } },
  "rewriting": { beat: 1.2, a: "Rewriting", b: "Rewritten", keep: 6, w: 0.42, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const X = [-9, 0, 9], XL = -18, XR = 18, HH = 9.5, work = e < 0, u = ph(e, 1.2), col = G(c, clamp(DQ(this, e, 0.42, 0.22)));
    let x, y = 0, run = true;
    if (r >= 0) {
      const z = zr(r);
      x = mix(XR, XL, z);
      y = -HH * Math.sin(PI * z);
      run = false;
    } else if (work) {
      const b = clamp((u - 0.6) / 0.36);
      if (b > 0) {
        const z = eio3(b);
        x = mix(XR, XL, z);
        y = -HH * Math.sin(PI * z);
        run = false;
      } else x = mix(XL, XR, eio3(clamp((u - 0.04) / 0.46)));
    } else x = mix(XL, XR, eio3(pr(e, 0.02, 0.42)));
    X.forEach((xx) => {
      const s = !run ? 1 : x < xx ? sst(clamp((xx - x - 4) / 3)) : sst(clamp((x - xx - 6) / 3));
      if (s > 0.03) disc(c, xx, 0, 2.5 * s, col);
    });
    dot(c, x, y, DR * KK(work, r, e, 0.44));
  } },
  "editing": { beat: 1.2, a: "Editing", b: "Edited", keep: 4, w: 0.3, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const S = 9, work = e < 0, u = ph(e, 1.2), st = (t0) => eio3(clamp((u - t0) / 0.17)), d = work ? st(0.05) + st(0.24) - st(0.56) - st(0.75) : 0, x = -S * d, off = S * d / 2, col = G(c, clamp(DQ(this, e, 0.3, 0.22)));
    for (const xx of [-2 * S, -S]) {
      const a = sst(clamp((x - xx - 4) / 3.5));
      if (a > 0.03) disc(c, xx + off, 0, 2.5 * a, col);
    }
    disc(c, x + S + off, 0, 2.5, col);
    disc(c, x + 2 * S + off, 0, 2.5, col);
    dot(c, x + off, 0, DR * KK(work, r, e, 0.3));
  } },
  "formatting": { beat: 1.2, a: "Formatting", b: "Formatted", keep: 7, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const OFF = [6, -5, 9], a = amt(e, r, 3), p = swing(e, r), col = G(c, clamp(DQ(this, e, 0.5, 0.22)));
    [-9, 0, 9].forEach((y, k) => {
      const dx = a * (OFF[k] + 2.5 * Math.sin(p + k * 2.1));
      for (let i = 0; i < 4; i++) {
        const x = -13.5 + i * 9 + dx;
        if (k === 1 && !i) dot(c, x, y, DR * KK(e < 0, r, e, 0.52));
        else disc(c, x, y, 2.4, col);
      }
    });
  } },
  "publishing": { beat: 1.2, a: "Publishing", b: "Published", keep: 7, w: 0.36, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const work = e < 0, u = ph(e, 1.2), g = clamp((u - 0.05) / 0.8), p = pr(e, 0.02, 0.34), col = G(c, clamp(DQ(this, e, 0.36, 0.22)));
    const R = r >= 0 ? 13.5 : work ? mix(6, 17, outE(g)) : mix(6, 13.5, outE(p)), s = r >= 0 ? 1 - zr(r) : work ? sst(clamp(g / 0.22)) * (1 - sst(clamp((g - 0.55) / 0.45))) : sst(clamp(p * 2));
    if (s > 0.03) for (let k = 0; k < 6; k++) {
      const a = -PI / 2 + k * PI / 3;
      disc(c, R * Math.cos(a), R * Math.sin(a), 2.5 * s, col);
    }
    dot(c, 0, 0, DR * KK(work, r, e, 0.36));
  } }
};
