// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { DQ, DR, LW, Lseg, PI, RT5, Rng, alpha, clamp, disc, dot, eio3, kick, line, md, mix, outE, ph, pr, pulse, sin2, sst, zr } from "../shared.js";
export const compiling = { box: 74, redo: 0.6, a: "Compiling", b: "Compiled", keep: 6, w: 0.32, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const XD = -6, V = 20, LEN = [7, 4, 6, 3, 7, 5, 4], FULL = 26, work = e < 0, over = work && r >= 0, t = over ? 3.6 + r : r >= 0 ? r - RT5 : e + 3.6, sa = over ? 1 : r >= 0 ? zr(r) : work ? 1 : 1 - sst(pr(e, 0, 0.22)), q = clamp(DQ(this, e, 0.3, 0.22));
  let L = 0, pz = 0;
  for (let k = 1; k <= 6; k++) {
    const a = t - 0.6 * k;
    L += k < 6 ? eio3(clamp(a / 0.3)) : work || r >= 0 ? 0 : eio3(pr(e, 0, 0.3));
    pz += pulse(a * 1.6);
  }
  L = over ? FULL * 5 / 6 * (1 - eio3(clamp(r / 0.6))) : r >= 0 ? FULL * (1 - zr(r)) : FULL * L / 6;
  if (sa > 0.02) {
    c.save();
    c.beginPath();
    c.rect(-40, -10, 40 + XD - DR - 1.4, 20);
    c.clip();
    for (let k = 1; k <= 10; k++) {
      const xh = XD - DR - V * (0.6 * k - t), len = LEN[(k - 1) % 7];
      if (xh < -34 || xh > XD) continue;
      alpha(c, sa * sst(clamp((xh + 30) / 7)), () => Lseg(c, xh - len, 0, xh, 0, G(c, 0)));
    }
    c.restore();
  }
  if (L > 0.2) Lseg(c, XD, 0, XD + L, 0, G(c, Math.max(q, 0.62)));
  dot(c, XD, 0, DR * (1 + (work ? 0.1 * clamp(pz) : r >= 0 ? 0 : 0.16 * kick(e - 0.32))));
} };
export const bundling = { beat: 1.2, a: "Bundling", b: "Bundled", keep: 5, w: 0.4, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R0 = 17, R1 = 10, work = e < 0, u = ph(e, 1.2), z = zr(r), f = eio3(pr(e, 0.02, 0.36)), q = clamp(DQ(this, e, 0.34, 0.22));
  for (let k = 0; k < 3; k++) {
    const a = -PI / 2 + k * 2 * PI / 3, R = r >= 0 ? mix(R1, R0, z) : work ? R0 - 5 * sin2(u * 3 - k) : mix(R0, R1, f) + 1.2 * kick(e - 0.36);
    disc(c, R * Math.cos(a), R * Math.sin(a), 2.7 + 0.7 * q, G(c, q));
  }
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.36))));
} };
export const testing = { beat: 1.2, a: "Testing", b: "Tested", keep: 4, w: 0.64, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const XS = [-17, 0, 17], HW = 5.5, YL = 9, YD = YL - LW / 2 - DR, per = 1.2, work = e < 0, u = ph(e, per), LAND = [0.927, 0.26, 0.593], q = clamp(DQ(this, e, 0.64, 0.2)), fall = 1 - sst(pr(e, this.D, 0.26));
  const hopAt = (a, b, p, H) => [mix(XS[a], XS[b], p), YD - H * 4 * p * (1 - p)], gl = (ts) => ts < 0 ? 0 : sst(clamp(ts / 0.05)) * Math.exp(-ts * 7), RL = RT5 - 0.0877;
  let P, G0, G1 = 0, G2 = 0, D0 = 0, D1 = 0, D2 = 0;
  if (r >= 0) {
    P = hopAt(2, 0, clamp(r / RL), 14);
    G0 = gl(r - RL);
    D0 = pulse((r - RL) * 1.6);
  } else if (work) {
    const t3 = u * 3, i = Math.floor(t3), p = clamp((t3 - i) / 0.78);
    P = hopAt(i, (i + 1) % 3, p, i === 2 ? 14 : 9);
    const ts = (k) => md(u - LAND[k], 1) * per;
    G0 = gl(ts(0));
    G1 = gl(ts(1));
    G2 = gl(ts(2));
    D0 = pulse(ts(0) * 1.6);
    D1 = pulse(ts(1) * 1.6);
    D2 = pulse(ts(2) * 1.6);
  } else {
    P = e < 0.32 ? hopAt(0, 1, clamp(e / 0.3), 9) : hopAt(1, 2, clamp((e - 0.34) / 0.3), 9);
    G0 = gl(e + 0.0877);
    G1 = e >= 0.3 ? fall : 0;
    D1 = pulse((e - 0.3) * 1.6);
    D2 = pulse((e - 0.64) * 1.6);
  }
  [[G0, D0], [G1, D1], [G2, D2]].forEach(([g, d], k) => Lseg(c, XS[k] - HW, YL + 1.5 * d, XS[k] + HW, YL + 1.5 * d, G(c, Math.max(q, clamp(g)))));
  dot(c, P[0], P[1] + (r < 0 && !work && e > 0.64 ? 1.5 * pulse((e - 0.64) * 1.6) : 0));
} };
export const deploying = { a: "Deploying", b: "Deployed", keep: 6, w: 0.46, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const R = 14, N = 8, P = 2 * PI * R / N, om = 2 * PI / N / 0.6, T = 0.7, work = e < 0, z = zr(r), f = r >= 0 ? 1 - z : work ? 0 : eio3(pr(e, 0.05, 0.45)), q = clamp(DQ(this, e, 0.42, 0.22)), p = clamp(e / T);
  const th = r >= 0 ? om * T / 2 + om * r * r / (2 * RT5) : work ? om * e : om * T * (p - p * p / 2);
  if (f >= 0.995) Rng(c, 0, 0, R, G(c, q));
  else {
    c.save();
    c.rotate(th);
    c.setLineDash([mix(3.4, P, f), mix(P - 3.4, 0, f)]);
    c.beginPath();
    c.arc(0, 0, R, 0, 2 * PI);
    line(c, G(c, q));
    c.restore();
  }
  dot(c, 0, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.46))));
} };
export const installing = { back: 0.6, a: "Installing", b: "Installed", keep: 7, w: 0.32, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const X0 = -20, X1 = 20, N = 6, work = e < 0, t = e + 3.6, q = clamp(DQ(this, e, 0.3, 0.22));
  const g = r >= 0 ? 1 - zr(r) : work ? 0.26 * eio3(clamp((t - 0.15) / 0.6)) + 0.22 * eio3(clamp((t - 1.05) / 0.5)) + 0.18 * eio3(clamp((t - 1.75) / 0.5)) + 0.16 * eio3(clamp((t - 2.85) / 0.5)) : mix(0.82, 1, eio3(pr(e, 0.02, 0.3))), x = mix(X0, X1, g);
  for (let i = 0; i < N; i++) {
    const xi = mix(X0, X1, i / (N - 1)), f = sst(clamp((x - xi - 1) / 5)), far = sst(clamp((Math.abs(x - xi) - 3.5) / 3));
    if (far > 0.03) disc(c, xi, 0, mix(1.9, 2.8, f) * far, G(c, Math.max(q, 0.75 * f)));
  }
  dot(c, x, 0, DR * (1 + (work || r >= 0 ? 0 : 0.16 * kick(e - 0.32))));
} };
export const publishing = { beat: 1.2, a: "Publishing", b: "Published", keep: 7, w: 0.42, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const P = [[-3, 0, 0], [7, -5.2, 1], [7, 5.2, 1], [17, -10.4, 2], [17, 0, 2], [17, 10.4, 2]], work = e < 0, u = ph(e, 1.2), q = clamp(DQ(this, e, 0.42, 0.22));
  P.forEach(([x, y, j]) => {
    const s = r >= 0 ? 1 - zr(r) : work ? outE(clamp((u - 0.06 - j * 0.22) / 0.15)) * (1 - sst(clamp((u - 0.8) / 0.17))) : outE(pr(e, 0.02 + j * 0.13, 0.18));
    if (s > 0.03) disc(c, x, y, 2.7 * s, G(c, q));
  });
  dot(c, -15, 0, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.42))));
} };

export default { compiling, bundling, testing, deploying, installing, publishing };
