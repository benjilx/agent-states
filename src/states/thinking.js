// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, Lseg, PI, alpha, clamp, disc, dot, eio3, kick, mix, outE, ph, pr, sin2, sst, zr } from "../shared.js";
export default {
  "deciding": { beat: 1.2, a: "Deciding", b: "Decided", keep: 5, w: 0.44, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const J = [-5, 0], U = [15, -12], Lo = [15, 12], work = e < 0, u = ph(e, 1.2), z = zr(r), f = eio3(pr(e, 0.02, 0.44)), col = G(c, clamp(DQ(this, e, 0.44, 0.22)));
    const s = Math.pow(Math.sin(2 * PI * u), 3), T = s >= 0 ? U : Lo, k = r >= 0 ? 1 - z : work ? 0.5 * Math.abs(s) : f, B = r >= 0 || !work ? U : T, x = mix(J[0], B[0], k), y = mix(J[1], B[1], k);
    const lo = r >= 0 ? z : work ? 1 : 1 - sst(pr(e, 0.05, 0.3));
    Lseg(c, -19, 0, J[0], 0, col);
    Lseg(c, J[0], J[1], U[0], U[1], col);
    disc(c, U[0], U[1], 2.7, col);
    if (lo > 0.02) alpha(c, lo, () => {
      Lseg(c, J[0], J[1], Lo[0], Lo[1], G(c, 0));
      disc(c, Lo[0], Lo[1], 2.7, G(c, 0));
    });
    dot(c, x, y, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.44))));
  } },
  "brainstorming": { beat: 1.2, a: "Brainstorming", b: "Brainstormed", keep: 10, w: 0.36, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const P = [[-17, -7], [-5, -17], [11, -14], [18, 2], [8, 16], [-11, 13]], ORD = [0, 3, 1, 4, 2, 5], work = e < 0, u = ph(e, 1.2), z = zr(r), q = clamp(DQ(this, e, 0.34, 0.22));
    P.forEach(([x, y], k) => {
      const s = r >= 0 ? 1 - z : work ? sin2((u - 0.05 - ORD[k] * 0.14) / 0.25) : outE(pr(e, 0.03 * ORD[k], 0.26));
      if (s > 0.03) disc(c, x, y, 2.9 * s, G(c, q));
    });
    dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.3))));
  } }
};
