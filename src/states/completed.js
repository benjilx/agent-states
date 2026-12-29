// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { INKC, BGC, C, G } from "../pen.js";
import { CYC, DR, PI, alpha, clamp, disc, dot, eio3, hop, kick, line, md, mix, outE, pr, pulse, sst, swell } from "../shared.js";
const rr = (c, x, y, w, h, r) => {
  c.beginPath();
  c.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2)));
};
const U = 1.5;
const glide = (t, T) => {
  const x = 1 - Math.pow(1 - clamp(t / T), 1.3);
  return x * x * x * (10 - 15 * x + 6 * x * x);
};
export const sending = { beat: 1.2, a: "Sending", w: 0.64, b: "Sent", keep: 3, W: 3.6, D: 1.9, draw(c, e, r = -1) {
  const per = 1.2, T0 = 0.02, ST = 0.155, LAND = T0 + 4 * ST, P_ = [[-24, 8.5], [-18.2, 0.4], [-10.4, -5.6], [-1.2, -8.6]], C0 = [14, 2.6], R0 = 10.4, v = e < 0 ? md(e, per) : e, work = r < 0 && e < 0, z = v - LAND, done = r >= 0 ? 1 - sst(pr(r, 0, 0.28)) : sst(pr(e, LAND + 0.02, 0.16));
  P_.forEach(([x, y], i) => {
    const a = v - T0 - i * ST, L = r >= 0 || a <= 0 ? 0 : sst(a / 0.13) * Math.exp(-Math.max(0, a - 0.13) / 0.13);
    disc(c, x, y, 2.1 + 2 * L, C(mix(mix(132, 156, done), 255, clamp(L * 1.15))));
  });
  c.beginPath();
  c.arc(C0[0], C0[1], R0 * (1 + (r >= 0 ? 0 : (work ? 0.035 : 0.07) * kick(z - 0.06, 9, 20))), 0, 7);
  line(c, G(c, done));
  const s = r >= 0 ? 1 - sst(pr(r, 0.04, 0.22)) : outE(pr(z, 0, 0.2)) * (work ? 1 - sst(pr(v, 1, 0.19)) : 1), k = r >= 0 ? 1 : outE(pr(z, 0, 0.3));
  if (s > 0.02) dot(c, mix(C0[0] - 5.6, C0[0], k), mix(C0[1] - 5, C0[1], k), DR * clamp(s));
} };
export const paying = { beat: 0.9, a: "Paying", w: 0.72, b: "Paid", keep: 2, W: 2.7, D: 2.65, draw(c, e, r = -1) {
  const per = 0.9, F0 = 0.1, F1 = 0.78, Y0 = 14.8, H = 6.7, R = 11.6, RY = 4.1, TOP = -19.6, th0 = Math.asin(RY / R), lv = (k) => Y0 - H * k;
  const front = (y, col, back = 0) => {
    c.beginPath();
    c.ellipse(0, y, R, RY, 0, 0, PI);
    line(c, col, 3.1);
    if (back > 0.01) alpha(c, back, () => {
      c.beginPath();
      c.ellipse(0, y, R, RY, 0, PI, 2 * PI);
      line(c, col, 3.1);
    });
  };
  const coin = (y, s, size, col, d, rot = 0) => {
    c.save();
    c.translate(0, y);
    c.rotate(rot);
    c.translate(0, -y);
    const rx = R * size, ry = Math.max(0.05, R * Math.abs(s) * size);
    if (size > 0.99 && ry < 1.5) {
      const w = 3.1 + 2 * ry, h = rx + 1.55 - w / 2;
      c.beginPath();
      c.moveTo(-h, y);
      c.lineTo(h, y);
      line(c, col, w);
    } else if (rx > 1) {
      c.beginPath();
      c.ellipse(0, y, rx, ry, 0, 0, 7);
      c.fillStyle = BGC;
      c.fill();
      line(c, col, 3.1 * clamp(size * 1.6));
    }
    if (d > 0.02) {
      c.beginPath();
      c.ellipse(0, y, DR * d, Math.max(0.05, DR * d * Math.abs(s)), 0, 0, 7);
      c.fillStyle = INKC;
      c.fill();
    }
    c.restore();
  };
  if (r >= 0) {
    const f = eio3(pr(r, 0.02, 0.3)), g = 1 - sst(pr(r, 0, 0.22));
    if (r < 0.32) {
      for (let k = 0; k < 4; k++) front(mix(lv(k), lv(0), f), G(c, k === 3 ? 1 : g), k === 3 ? 1 : 0);
      return;
    }
    const u = eio3(pr(r, 0.32, 0.32)), s = Math.sin(mix(th0, PI / 2, u));
    return coin(mix(lv(0), TOP, u), s, 1, INKC, sst((s - 0.5) / 0.4));
  }
  const uu = e + this.W, pile = r < -1 && e < 0, j = pile ? 2 : e < 0 ? clamp(Math.floor(uu / per + 1e-6), 0, 2) : 3, v = pile ? md(uu, per) : e < 0 ? uu - j * per : e, q = pr(v, F0, F1 - F0), landed = v >= F1, z = landed ? v - F1 : j ? v + per - F1 : -1, n = pile ? 3 : j + (landed ? 1 : 0), sink = pile && !landed ? H * sst(pr(v, 0.08, 0.6)) : 0, push = (k) => 1.5 * kick(z, 11, 23) * (k + 1) / 4;
  for (let k = 0; k < n; k++) {
    const top = k === n - 1;
    if (k || !sink) front(lv(k) + sink + push(k), G(c, e >= 0 && landed ? Math.max(top ? 1 : 0, sst(pr(z, 0.055 * (n - 1 - k), 0.15))) : top ? 1 - sst(pr(z, 0.06, 0.34)) : 0), top ? landed ? 1 : 1 - sst(pr(q, 0.8, 0.19)) : 0);
  }
  if (sink) alpha(c, 1 - sst(pr(v, 0.08, 0.4)), () => front(lv(0) + sink, G(c, 0)));
  if (!landed) {
    const f = mix(q * q * q, q * q, 0.25), th = PI / 2 + (1.5 * PI - th0) * Math.pow(q, 1.25), s = Math.sin(th);
    coin(mix(TOP, lv(j), f), s, 1, INKC, sst((Math.abs(s) - 0.42) / 0.4), 0.34 * Math.sin(2 * PI * q) * sst(q / 0.2) * sst((1 - q) / 0.2));
  } else if (e < 0) {
    const b = pr(v, F1 + 0.01, per - F1 + 0.02 - 0.02), sz = b * (2 - b);
    coin(TOP, 1, clamp((sz - 0.25) / 0.75), INKC, sst(b / 0.18));
  }
} };
export const booking = { box: 78, a: "Booking", w: 0.1, b: "Booked", keep: 4, W: 3.6, D: 2, draw(c, e, r = -1) {
  const Q = 8.2, cx = (q) => (q - 3) * Q - 2.2, cy = (q) => (q - 1.5) * Q * 1.04, path = [[2, 4], [2, 1], [1, 0], [0, 1], [1, 1], [1, 4], [0, 3], [1, 2], [2, 1], [2, 4]], st = 0.4, hp = 0.36, n = path.length - 1, u = e / st + n, j = clamp(Math.floor(u), 0, n), A = path[j], B = path[Math.min(n, j + 1)], f = j >= n ? 0 : clamp(((u - j) * st - (st - hp)) / hp), lead = sst(f / 0.74), lag = sst((f - 0.26) / 0.74), right = B[1] >= A[1], off = r < 0 ? 0 : sst(pr(r, 0, 0.3)), k = r >= 0 ? 1 - off : e < 0 ? 0 : sst(pr(e, 0, 0.14)), pop = r < 0 && e > 0 ? 1.5 * Math.exp(-e * 8) * Math.sin(e * 23) : 0;
  const xl = mix(cx(A[1]), cx(B[1]), right ? lag : lead), xr = mix(cx(A[1] + 2), cx(B[1] + 2), right ? lead : lag), y = mix(cy(A[0]), cy(B[0]), sst(f)), R = 6.1 + pop, KEEP = 10.5 + pop;
  for (let a = 0; a < 4; a++) for (let d = 0; d < 7; d++) {
    if (a === 0 && d < 1 || a === 3 && d > 5) continue;
    let px = cx(d), py = cy(a);
    const nx = clamp(px, xl, xr), vx = px - nx, vy = py - y, L = Math.hypot(vx, vy), inn = 1 - sst((L - 1.5) / 4.5);
    let m = L;
    if (L > 3 && L < KEEP) {
      m = mix(L, KEEP, sst((L - 3) / 5));
      px = nx + vx / L * m;
      py = y + vy / L * m;
    }
    const z = sst((Math.abs(m - R) - 0.4) / 2.8);
    if (z > 0.02) disc(c, px, py, mix(1.95, 2.75, inn) * z, inn > 0.98 ? INKC : C(mix(mix(120, 152, k), 255, inn)));
  }
  rr(c, xl - R, y - R, xr - xl + 2 * R, 2 * R, R);
  line(c, G(c, k), 2.9);
} };
export const signing = { beat: 1.7, a: "Signing", w: 0.9, b: "Signed", keep: 4, W: 3.4, D: 2.15, path: null, draw(c, e, r = -1) {
  const per = 1.7, WR = 1.2, YB = 9.6, YL = 18.2, LX = 23, LW_ = 3;
  if (!this.path) {
    const TAU = 2 * PI, a = 11.4 / TAU, P0 = 0.02 * TAU, PE = 3.05 * TAU, PZ = 3.28 * TAU, raw = [];
    for (let i = 0; i <= 520; i++) {
      const p = mix(P0, PZ, i / 520), m = 1 - sst((p - 1.2 * TAU) / (PE - 1.2 * TAU)), h = 9.7 * Math.pow(m, 0.85) * (1 - Math.cos(p));
      raw.push([a * p + 5.7 * Math.pow(m, 1.5) * Math.sin(p) + 0.26 * h, YB - h]);
    }
    const x0 = Math.min(...raw.map((p) => p[0])), x1 = raw[520][0], k = (2 * LX - 3.4) / (x1 - x0);
    let s2 = 0;
    this.path = raw.map(([x, y], i) => {
      const X_ = -LX + 1.2 + (x - x0) * k, q2 = [X_, y];
      if (i) s2 += Math.hypot(X_ - (-LX + 1.2 + (raw[i - 1][0] - x0) * k), y - raw[i - 1][1]);
      q2.push(s2);
      return q2;
    });
  }
  const P_ = this.path, N = P_.length, SUM = P_[N - 1][2], idx = (s2) => {
    let i = 0;
    while (i < N - 1 && P_[i + 1][2] <= s2) i++;
    return i;
  }, pt = (s2) => {
    const i = idx(s2), A2 = P_[i], Z2 = P_[Math.min(N - 1, i + 1)], f = Z2 === A2 ? 0 : clamp((s2 - A2[2]) / Math.max(1e-6, Z2[2] - A2[2]));
    return [mix(A2[0], Z2[0], f), mix(A2[1], Z2[1], f)];
  };
  const ink = (s0, s1, col) => {
    if (s1 - s0 < 0.05) return;
    c.beginPath();
    const q0 = pt(s0), q1 = pt(s1);
    c.moveTo(q0[0], q0[1]);
    for (let i = idx(s0) + 1; i <= idx(s1); i++) c.lineTo(P_[i][0], P_[i][1]);
    c.lineTo(q1[0], q1[1]);
    line(c, col, LW_);
  }, base = (x0, x1, col) => {
    if (x1 - x0 < 0.1) return;
    c.beginPath();
    c.moveTo(x0, YL);
    c.lineTo(x1, YL);
    line(c, col, LW_);
  }, pen = (t) => SUM * mix(clamp(t), sst(t), 0.55);
  const A = P_[0], Z = P_[N - 1];
  base(-LX, LX, G(c, 0));
  if (r >= 0) {
    const g = sst(pr(r, 0.02, 0.34)), col = G(c, 1 - sst(pr(r, 0, 0.22)));
    base(mix(-LX, LX, g), LX, col);
    ink(SUM * g, SUM, col);
    dot(c, Z[0], Z[1], DR * clamp(1 - sst(pr(r, 0.2, 0.15))));
    return dot(c, A[0], A[1], DR * clamp(sst(pr(r, 0.32, 0.12))));
  }
  if (e < 0) {
    const v = md(e, per), s2 = pen(v / WR), t = SUM * sst(pr(v, 1.04, 0.48));
    ink(t, s2, G(c, 0));
    const q2 = pt(s2);
    dot(c, q2[0], q2[1], DR * clamp(1 - sst(pr(v, 1.36, 0.15))));
    if (v > 1.45) dot(c, A[0], A[1], DR * clamp(sst(pr(v, 1.48, 0.2))));
    return;
  }
  const s = pen(e / WR), q = pt(s);
  base(-LX, mix(-LX, LX, clamp(s / SUM)), INKC);
  ink(0, s, INKC);
  dot(c, q[0], q[1], DR);
} };
export const saving = { span: [-1.5, 0], a: "Saving", w: 0.56, b: "Saved", keep: 3, W: 3, D: 2.4, draw(c, e, r = -1) {
  const per = 1.5, YB = 15, B = 14.6, HB = 26.4, CR = 6.4, YT = YB - HB, MID = YB - HB / 2, AP = -22.5, OPEN = 0.04, HOLD = 0.62, IN = 0.04, OUT = 0.8, TI = 0.72, TO = 0.72, W = this.W, OUTR = this.D + 0.06;
  let u = 0, dip = 0, lid = OPEN;
  const inn = (t) => {
    u += glide(e - t, TI) + 0.06 * swell(e - t - 0.34, 0.16);
    dip += 1.8 * swell(e - t - 0.28, 0.17);
  }, out = (t) => {
    u -= glide(e - t, TO);
    dip -= 0.6 * swell(e - t - 0.1, 0.17);
  };
  inn(IN - CYC);
  out(OUTR - CYC);
  for (let k = 0; k < 2; k++) {
    inn(-W + k * per + IN);
    out(-W + k * per + OUT);
  }
  inn(IN);
  out(OUTR);
  for (let k = -2; k < 0; k++) lid += (HOLD - OPEN) * (sst(pr(e, k * per + 0.34, 0.44)) - sst(pr(e, k * per + 0.72, 0.38)));
  lid += (1 - OPEN) * (sst(pr(e, 0.34, 0.5)) - sst(pr(e, this.D, 0.36)));
  const q = sst(pr(e, 0.6, 0.24)) - sst(pr(e, this.D, 0.28)), pulse2 = 0.03 * swell(e - 0.74, 0.11), y = AP + (MID - AP) * u;
  c.translate(0, dip + MID);
  c.scale(1 + pulse2, 1 + pulse2);
  c.translate(0, -MID);
  c.lineCap = c.lineJoin = "round";
  for (const s of [-1, 1]) {
    c.beginPath();
    c.moveTo(0, YB);
    c.arcTo(s * B, YB, s * B, YT, CR);
    c.arcTo(s * B, YT, 0, YT, CR);
    c.lineTo(s * (B - CR) * (1 - clamp(lid)), YT);
    line(c, G(c, clamp(q)));
  }
  dot(c, 0, y, DR);
} };
export const delivering = { box: 74, span: [-1.2, -0.7], a: "Delivering", w: 0.56, b: "Delivered", keep: 7, W: 3.5, D: 2, draw(c, e, r = -1) {
  const v = r < -1 ? 44 : 46, T = 0.72, hw = 16.5, g = 17, HX = 8, z = clamp(r / 0.5), x_ = clamp(e / T), END = v * T / 2, road = r >= 0 ? END + (26 - END) * (3 * z * z - 2 * z * z * z) + 23 * (z * z * z - z * z) : e < 0 ? e * v : v * T * (x_ - x_ * x_ * x_ + x_ * x_ * x_ * x_ / 2), k = r >= 0 ? 1 - sst(pr(r, 0, 0.26)) : sst(pr(e, 0.5, 0.24)), hx = r >= 0 ? HX - 60 * Math.pow(z, 1.8) : HX + END - road, house = hx < 54;
  const soft = (col) => {
    if (hx + hw < 26.6) return col;
    const m = c.createLinearGradient(27 - hx, 0, 36 - hx, 0);
    m.addColorStop(0, col);
    m.addColorStop(1, col.replace(/,1\)$/, ",0)"));
    return m;
  };
  c.save();
  c.beginPath();
  c.rect(-27, -40, 64, 80);
  c.clip();
  c.beginPath();
  for (let x = -40 - md(road + 9.66 - END, 11); x < 40; x += 11) {
    const a = Math.max(-25, x), b = Math.min(25, x + 5.5), put = (a2, b2) => {
      if (b2 - a2 > 0.4) {
        c.moveTo(a2, g + 4);
        c.lineTo(b2, g + 4);
      }
    };
    if (!house) put(a, b);
    else {
      put(a, Math.min(b, hx - hw - 4));
      put(Math.max(a, hx + hw + 4), b);
    }
  }
  line(c, G(c, 0), 2.9);
  if (house) alpha(c, r >= 0 ? 1 - sst(pr(r, 0.1, 0.26)) : 1, () => {
    const col = soft(G(c, k));
    c.save();
    c.translate(hx, 0);
    c.beginPath();
    c.moveTo(-hw, -3);
    c.lineTo(0, -18.5);
    c.lineTo(hw, -3);
    line(c, col);
    c.beginPath();
    c.moveTo(-hw + 3.6, -5.5);
    c.lineTo(-hw + 3.6, g + 1);
    c.quadraticCurveTo(-hw + 3.6, g + 4, -hw + 6.6, g + 4);
    c.lineTo(hw - 6.6, g + 4);
    c.quadraticCurveTo(hw - 3.6, g + 4, hw - 3.6, g + 1);
    c.lineTo(hw - 3.6, -5.5);
    line(c, col);
    c.restore();
  });
  c.restore();
  if (r >= 0) {
    const j2 = pr(r, 0.02, 0.48);
    return dot(c, mix(HX, -19, sst(j2)), mix(6.2, g - 2.3, sst(j2)) - 8 * hop(j2), DR);
  }
  if (e < 0) return dot(c, -19, g - 2.3 - 5.5 * hop(md(e, 0.5) / 0.5), DR);
  const j = pr(e, 0, 0.84), n = 1 - Math.pow(1 - j, 3) * (1 + 1.6 * j);
  dot(c, mix(-19, HX, sst(pr(e, 0, 0.74))), mix(g - 2.3, 6.2, n) - 8 * hop(n), DR * (1 + 0.08 * swell(e - 0.52, 0.11)));
} };

export default { sending, paying, booking, signing, saving, delivering };
