// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, PI, clamp, disc, dot, eio3, kick, mix, ph, pr, sin2, sst, zr } from "../shared.js";
export default {
  "bundling": { beat: 1.2, a: "Bundling", b: "Bundled", keep: 5, w: 0.4, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const R0 = 17, R1 = 10, work = e < 0, u = ph(e, 1.2), z = zr(r), f = eio3(pr(e, 0.02, 0.36)), q = clamp(DQ(this, e, 0.34, 0.22));
    for (let k = 0; k < 3; k++) {
      const a = -PI / 2 + k * 2 * PI / 3, R = r >= 0 ? mix(R1, R0, z) : work ? R0 - 5 * sin2(u * 3 - k) : mix(R0, R1, f) + 1.2 * kick(e - 0.36);
      disc(c, R * Math.cos(a), R * Math.sin(a), 2.7 + 0.7 * q, G(c, q));
    }
    dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.36))));
  } },
  "installing": { back: 0.6, a: "Installing", b: "Installed", keep: 7, w: 0.32, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const X0 = -20, X1 = 20, N = 6, work = e < 0, t = e + 3.6, q = clamp(DQ(this, e, 0.3, 0.22));
    const g = r >= 0 ? 1 - zr(r) : work ? 0.26 * eio3(clamp((t - 0.15) / 0.6)) + 0.22 * eio3(clamp((t - 1.05) / 0.5)) + 0.18 * eio3(clamp((t - 1.75) / 0.5)) + 0.16 * eio3(clamp((t - 2.85) / 0.5)) : mix(0.82, 1, eio3(pr(e, 0.02, 0.3))), x = mix(X0, X1, g);
    for (let i = 0; i < N; i++) {
      const xi = mix(X0, X1, i / (N - 1)), f = sst(clamp((x - xi - 1) / 5)), far = sst(clamp((Math.abs(x - xi) - 3.5) / 3));
      if (far > 0.03) disc(c, xi, 0, mix(1.9, 2.8, f) * far, G(c, Math.max(q, 0.75 * f)));
    }
    dot(c, x, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.32))));
  } }
};
