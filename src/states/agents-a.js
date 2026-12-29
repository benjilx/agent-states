// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { INKC, INK3, rgb } from "../pen.js";
let x;
const A = (a) => rgb(INK3, Math.min(1, Math.max(0, a)));
const PI = Math.PI;
const TAU = PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const mod = (a, n) => (a % n + n) % n;
const eo = (p) => 1 - Math.pow(1 - clamp(p), 3);
const eio = (p) => {
  p = clamp(p);
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
};
const sio = (p) => {
  p = clamp(p);
  return 0.5 - 0.5 * Math.cos(PI * p);
};
const spr = (p, f = 12, d = 6) => {
  p = clamp(p);
  return p >= 1 ? 1 : 1 - Math.exp(-d * p) * Math.cos(f * p);
};
const LW = 4;
const DOT = 6.5;
const circ = (a, b, r) => {
  x.beginPath();
  x.arc(a, b, Math.max(1e-3, r), 0, TAU);
};
const fillC = (c) => {
  x.fillStyle = c;
  x.fill();
};
const strokeC = (c, w) => {
  x.strokeStyle = c;
  x.lineWidth = w;
  x.stroke();
};
const ring = (a, b, r, w = LW, c = INKC) => {
  circ(a, b, r);
  strokeC(c, w);
};
const dot = (a, b, r, c = INKC) => {
  if (r <= 0.05) return;
  circ(a, b, r);
  fillC(c);
};
const seg = (a, b, c, d, w, col) => {
  x.beginPath();
  x.moveTo(a, b);
  x.lineTo(c, d);
  strokeC(col, w);
};
const hseg = (x0, x1, y, w, col) => {
  if (x1 - x0 < 0.01) return;
  seg(x0, y, x1, y, w, col);
};
const PR = [48, 52, 46, 49, 44, 47, 43, 45, 41, 39];
const PK = 9;
const PLH = 25;
function cPrice(u) {
  let pos;
  if (u < 0.15) pos = 0;
  else if (u < 1.15) {
    const p = prog(u, 0.15, 1.15);
    pos = PK * (1 - Math.pow(1 - p, 2.6));
  } else if (u < 3.55) pos = PK;
  else pos = PK + eio(prog(u, 3.55, 3.95));
  const lock = eo(prog(u, 1.12, 1.38)) * (1 - eio(prog(u, 3.38, 3.58)));
  const bump = Math.sin(PI * prog(u, 1.14, 1.42)) * (1 - prog(u, 1.14, 1.42)) * 1.6;
  x.save();
  x.beginPath();
  x.rect(-54, -40, 108, 74);
  x.clip();
  x.textAlign = "center";
  x.textBaseline = "middle";
  const b = Math.floor(pos);
  for (let k = b - 2; k <= b + 2; k++) {
    const d = pos - k, ad = Math.abs(d), y = 4 + d * PLH;
    let a = clamp(1 - ad * 0.6), sz = lerp(27, 16, clamp(ad));
    const v = PR[mod(k, PR.length)];
    const landed = mod(k, PR.length) === PK && ad < 0.5, above = mod(k, PR.length) === 0 && d < 0 && ad < 1.5;
    if (!landed && !above) a *= 1 - lock;
    if (above) a = lerp(a, 0.55, lock);
    if (a <= 0.01) continue;
    let sc = 1;
    if (landed) sc = 1 + 0.12 * bump;
    x.save();
    x.translate(0, y);
    x.scale(sc, sc);
    x.font = `${ad < 0.5 ? 700 : 600} ${sz.toFixed(2)}px -apple-system,system-ui,sans-serif`;
    x.fillStyle = A(a);
    x.fillText("$" + v, 0, 0);
    if (above && lock > 0.01) {
      const w = x.measureText("$" + v).width;
      hseg(-w / 2 - 2, -w / 2 - 2 + (w + 4) * eo(clamp(lock * 1.3)), 0, 1.6, A(0.75 * lock));
    }
    x.restore();
  }
  x.restore();
}
const VALS = [27, 64, 93];
const VT = [0.25, 1.55, 2.85];
const VD = 0.8;
function cCalc(u) {
  ring(0, 0, 25, LW);
  let seg_ = -1;
  VT.forEach((v, i) => {
    if (u >= v) seg_ = i;
  });
  const from = seg_ < 0 ? VALS[0] : VALS[seg_], to = seg_ < 0 ? VALS[0] : VALS[(seg_ + 1) % 3];
  const st = seg_ < 0 ? -9 : VT[seg_];
  const a = seg_ < 0 ? VALS[0] : from;
  x.save();
  circ(0, 0, 20.5);
  x.clip();
  x.font = "700 23px -apple-system,system-ui,sans-serif";
  x.textAlign = "center";
  x.textBaseline = "alphabetic";
  x.fillStyle = INKC;
  const LH = 25;
  [[Math.floor(a / 10), Math.floor(to / 10), -7.6, 0.1], [a % 10, to % 10, 7.6, 0]].forEach(([d0, d1, dx, dl]) => {
    const n = (d1 - d0 + 10) % 10;
    const pos = d0 + n * eio(prog(u, st + dl, st + dl + VD - 0.1));
    const k = Math.floor(pos), f = pos - k;
    x.fillText(String(mod(k, 10)), dx, 8.2 - f * LH);
    if (f > 1e-3) x.fillText(String(mod(k + 1, 10)), dx, 8.2 + (1 - f) * LH);
  });
  x.restore();
}
const bez = (p0, c, p1, t) => [(1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p1[1]];
const LB = { R: 21, n: 5, bx: [-18, -9, 0, 9, 18], w: 0.72 };
const LMAP = (() => {
  const th = [...Array(5)].map((_, i) => -PI / 2 + i * TAU / 5);
  const order = th.map((t, i) => [Math.cos(t), i]).sort((a, b) => a[0] - b[0]).map((a) => a[1]);
  const bar = [];
  order.forEach((arc, b) => bar[arc] = b);
  return { th, bar };
})();
function cListening(u) {
  const m = eio(prog(u, 0.4, 0.8)) * (1 - eio(prog(u, 3.2, 3.6)));
  const env = sio(prog(u, 0.75, 1.05)) * (1 - sio(prog(u, 2.9, 3.2)));
  const half = PI / 5 * lerp(1, LB.w, m), base = 2 * PI / 5 * LB.w * LB.R;
  for (let i = 0; i < 5; i++) {
    const b = LMAP.bar[i], t0 = LMAP.th[i];
    const n = clamp(0.5 + 0.3 * Math.sin(TAU * 1.5 * u + i * 1.7) + 0.22 * Math.sin(TAU * 2.25 * u + i * 2.9) + 0.15 * Math.sin(TAU * 3.5 * u + i * 0.8));
    const hb = lerp(base, (8 + 34 * n) * [0.72, 0.9, 1, 0.9, 0.72][b], env);
    const dir = Math.cos(t0) >= 0 ? 1 : -1;
    x.beginPath();
    for (let k = 0; k <= 16; k++) {
      const s = k / 16, a = t0 - half + 2 * half * s;
      const ax = LB.R * Math.cos(a), ay = LB.R * Math.sin(a);
      const bxv = LB.bx[b], byv = dir * (-hb / 2 + hb * s);
      const px = lerp(ax, bxv, m), py = lerp(ay, byv, m);
      k ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    strokeC(INKC, LW + 0.6 * m);
  }
  dot(0, 0, DOT * (1 - m));
}
const NAV = (() => {
  const P = [[-34, 27], [-34, 7], [4, 7], [4, -17], [26, -17]], r = 9, pts = [P[0]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], nrm = (v) => {
    const l = Math.hypot(v[0], v[1]);
    return [v[0] / l, v[1] / l];
  };
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1], d1 = nrm(sub(a, b)), d2 = nrm(sub(c, b));
    const p1 = [b[0] + d1[0] * r, b[1] + d1[1] * r], p2 = [b[0] + d2[0] * r, b[1] + d2[1] * r];
    for (let k = 0; k <= 12; k++) {
      const t = k / 12;
      pts.push(bez(p1, b, p2, t));
    }
  }
  pts.push(P[P.length - 1]);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, cum, L: cum[cum.length - 1], end: P[P.length - 1] };
})();
function navAt(s) {
  const { pts, cum } = NAV;
  s = clamp(s, 0, NAV.L);
  let i = 1;
  while (i < cum.length - 1 && cum[i] < s) i++;
  const f = (s - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
  return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)];
}
function strokeRoute(s1, col) {
  const { pts, cum } = NAV;
  if (s1 <= 0.1) return;
  x.beginPath();
  x.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && cum[i] < s1; i++) x.lineTo(pts[i][0], pts[i][1]);
  const e = navAt(s1);
  x.lineTo(e[0], e[1]);
  strokeC(col, 4);
}
function cNav(u) {
  const RR = 10, Lr = NAV.L - RR - 2.5;
  strokeRoute(Lr, A(0.24));
  const tp = eio(prog(u, 0.15, 2.5)), s = tp * NAV.L;
  const fade = eio(prog(u, 3.3, 3.6));
  strokeRoute(Math.min(s, Lr), A(0.95 * (1 - fade) + 0.24 * fade * (1 - prog(u, 3.6, 3.95))));
  const arr = u >= 2.5 ? 1 : 0, pulse = spr(prog(u, 2.45, 2.85), 12, 5);
  const R = RR + (u >= 2.45 && u < 3.2 ? 3 * (1 - pulse) * prog(u, 2.45, 2.5) : 0);
  ring(NAV.end[0], NAV.end[1], R, 3.4, A(0.55 + 0.45 * (u >= 2.45 ? 1 : 0) * (1 - fade)));
  let q = navAt(s), r = 4.8, a = 1;
  if (u >= 3.3 && u < 3.55) {
    r = 4.8 * (1 - eio(prog(u, 3.3, 3.5)));
  }
  if (u >= 3.55) {
    q = navAt(0);
    a = eo(prog(u, 3.55, 3.85));
  }
  if (u < 0.15) q = navAt(0);
  dot(q[0], q[1], r, A(a));
}
export default {
  "price-checking": { a: "Price checking", loop: 4, box: 88, draw(c, u) {
    x = c;
    cPrice(u);
  } },
  "calculating": { a: "Calculating", loop: 4, box: 88, draw(c, u) {
    x = c;
    cCalc(u);
  } },
  "listening": { a: "Listening", loop: 4, box: 88, draw(c, u) {
    x = c;
    cListening(u);
  } },
  "navigating": { a: "Navigating", loop: 4, box: 88, draw(c, u) {
    x = c;
    cNav(u);
  } }
};
