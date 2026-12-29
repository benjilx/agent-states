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
const bo = (p, s = 1.4) => {
  p = clamp(p) - 1;
  return 1 + p * p * ((s + 1) * p + s);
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
const bar = (cx, cy, w, h, col) => {
  if (w <= 0.05 || h <= 0.05) return;
  x.beginPath();
  x.roundRect(cx - w / 2, cy - h / 2, w, h, Math.min(w, h) / 2);
  fillC(col);
};
const bez = (p0, c, p1, t) => [(1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p1[1]];
const hsh = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function cDone(u) {
  const R = 21;
  const pre = false ? 0 : Math.sin(PI * prog(u, 0.08, 0.4));
  const c = false ? 1 : eio(prog(u, 0.34, 0.74)) * (1 - eio(prog(u, 3.35, 3.9)));
  const k = prog(u, 0.7, 1.25), pop = false ? 1 : 1 + 0.11 * Math.sin(PI * k) * (1 - k);
  const Ro = lerp(R + LW / 2 + 1.6 * pre, 13, c), th = lerp(LW, 13, c), Ri = Ro - th;
  if (Ri > 0.3) {
    ring(0, 0, (Ro + Ri) / 2, Ro - Ri);
    dot(0, 0, lerp(DOT, 13, c));
  } else dot(0, 0, Ro * pop);
  if (false) return;
  const p = prog(u, 0.72, 1.45);
  if (p > 0 && p < 1) {
    const e = eo(p);
    ring(0, 0, 15 + 12 * e, 1.8 * (1 - p), A(0.42 * (1 - p) * clamp(p * 6)));
    for (let j = 0; j < 8; j++) {
      const a = j * PI / 4 + PI / 8, r = 19 + 17 * e;
      dot(Math.cos(a) * r, Math.sin(a) * r, 2.3 * Math.sin(PI * p) * (1 - 0.35 * p), A(0.95 - 0.5 * p));
    }
  }
}
const SC = { R: 22, n: 12, to: 4 };
function cSched(u) {
  const R = SC.R, back = eio(prog(u, 3.3, 3.85));
  const up = eio(prog(u, 0.06, 0.3)) * (1 - back), sweep = eio(prog(u, 0.3, 1)) * (1 - back);
  const pin = spr(prog(u, 0.98, 1.38), 11, 6) * (1 - eio(prog(u, 3.2, 3.45)));
  const ang = -PI / 2 + sweep * TAU * SC.to / SC.n;
  for (let k = 0; k < SC.n; k++) {
    const a = -PI / 2 + k * TAU / SC.n;
    const lit = k > 0 && k <= SC.to ? clamp((sweep * SC.to - k + 0.35) / 0.35) : 0;
    const wave = k > 0 && k <= SC.to ? 0.22 * Math.max(0, Math.sin(TAU * (u - 1.4) / 1.3 - k * 0.75)) * clamp(pin) : 0;
    dot(Math.cos(a) * R, Math.sin(a) * R, (k === 0 ? 2.4 : 1.85) * (1 + 0.3 * lit), A(0.24 + 0.62 * lit + wave + (k === 0 ? 0.18 : 0)));
  }
  const rr = R * up, px = Math.cos(ang) * rr, py = Math.sin(ang) * rr;
  if (up > 0.02) seg(0, 0, px * 0.62, py * 0.62, 2.4, A(0.4 * up));
  dot(0, 0, 2.2 * up, A(0.5));
  if (pin > 0.01) ring(px, py, 6 + 2.8 * pin, 2.2, A(0.9 * clamp(pin)));
  dot(px, py, lerp(DOT, 4.4, up));
}
const QU = { W: [28, 0], R: 10.5, x0: 8.5, gap: 13, st: [0.3, 1.5, 2.7], dur: 0.55, dots: [0, 1, 2, 3, 4, 5, 6], me: 2 };
function quSlot(s0, u) {
  let s = s0;
  QU.st.forEach((t, j) => {
    const at = s0 - j, d = t + 0.06 * Math.max(0, at);
    s -= bo(prog(u, d, d + QU.dur), 1.12);
  });
  return s;
}
function quDraw(u, al) {
  if (al <= 2e-3) return;
  QU.dots.forEach((s0) => {
    const s = quSlot(s0, u), me = s0 === QU.me;
    if (s > 4.2) return;
    let px, a = 1, r = me ? 5.6 : 3.8;
    if (s >= 0) px = QU.x0 - QU.gap * s;
    else {
      const k = clamp(s + 1);
      px = lerp(QU.W[0], QU.x0, k);
      if (!me) {
        a = k;
        r *= lerp(0.5, 1, k);
      } else r = lerp(4.4, 5.6, k);
    }
    if (s > 3) a *= clamp(4 - s);
    dot(px, 0, r, A((me ? 1 : 0.38) * a * al));
  });
}
function cQueue(u) {
  const served = u < 3.55 ? eo(prog(u, QU.st[2] + 0.3, QU.st[2] + 0.6)) : 1;
  const pulse = QU.st.reduce((v, t, j) => v + Math.sin(PI * prog(u, t + 0.32 + 0.06 * j, t + 0.62 + 0.06 * j)), 0);
  const rs = eio(prog(u, 3.55, 3.95));
  ring(QU.W[0], QU.W[1], QU.R + 1.4 * pulse, 3.4, A(lerp(0.55, 1, served * (1 - rs))));
  quDraw(u, 1 - rs);
  if (rs > 0) quDraw(0, rs);
}
const OF = { R: 21, n: 22, ping: [1.15, 2.55] };
function cOffline(u) {
  const R = OF.R, m = eio(prog(u, 0.25, 0.85)) * (1 - spr(prog(u, 3.4, 3.9), 10, 6.5));
  if (m < 0.62) ring(0, 0, R, LW, A(1 - m / 0.62));
  for (let k = 0; k < OF.n; k++) {
    const h1 = hsh(k), h2 = hsh(k + 40), h3 = hsh(k + 80);
    const a = -PI / 2 + (k + 0.5) * TAU / OF.n + m * 0.07 * Math.sin(TAU * (u * 0.32 + h1));
    const r = R + m * (2.6 * Math.sin(TAU * (u * 0.5 + h2)) + (h3 - 0.5) * 3.2);
    const al = lerp(1, 0.24 + 0.4 * (0.5 + 0.5 * Math.sin(TAU * (u * 0.55 + h3))), clamp(m));
    dot(Math.cos(a) * r, Math.sin(a) * r, lerp(LW / 2 + 0.25, 1.9, clamp(m)), A(al * clamp(m * 2.5)));
  }
  const ri = lerp(0, DOT - 2.3, clamp(m));
  x.beginPath();
  x.arc(0, 0, DOT, 0, TAU);
  if (ri > 0.05) x.arc(0, 0, ri, 0, TAU, true);
  fillC(A(lerp(1, 0.55, clamp(m))));
  OF.ping.forEach((t0) => {
    const p = prog(u, t0, t0 + 0.95);
    if (p <= 0 || p >= 1 || m < 0.5) return;
    x.save();
    x.setLineDash([2.2, 3.6]);
    ring(0, 0, DOT + 3 + 9 * eo(p), 1.6, A(0.5 * (1 - p)));
    x.restore();
  });
}
const DG = { m: [0, -15], R: 12.5, s: [[-26, 21], [0, 21], [26, 21]], r: 7, go: [0.28, 0.4, 0.52], T: 0.46, back: [3, 3.1, 3.2], BT: 0.42 };
function cDeleg(u) {
  const M = DG.m;
  ring(M[0], M[1], DG.R, 3.6, INKC);
  DG.s.forEach(([sx, sy], i) => {
    const dx = sx - M[0], dy = sy - M[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    const go = eio(prog(u, DG.go[i], DG.go[i] + DG.T)), bk = eio(prog(u, DG.back[i], DG.back[i] + DG.BT));
    const d = l * go * (1 - bk), a0 = DG.R + 3.4, a1 = l - DG.r - 3.2;
    const lit = eo(prog(go, 0.86, 1)) * (1 - eo(prog(bk, 0, 0.3)));
    if (d > a0 + 0.3) seg(M[0] + ux * a0, M[1] + uy * a0, M[0] + ux * Math.min(d, a1), M[1] + uy * Math.min(d, a1), 2.2, A(0.5));
    const pulse = Math.sin(PI * prog(u, DG.go[i] + DG.T * 0.86, DG.go[i] + DG.T * 0.86 + 0.3));
    const grow = bo(prog(go, 0.78, 1), 1.6) * (1 - eio(prog(bk, 0, 0.35)));
    if (grow > 0.02) ring(sx, sy, DG.r * grow + 1.5 * pulse, 2.8, INKC);
    if (go > 0 && bk < 1) {
      const work = lit * (0.5 + 0.5 * Math.sin(TAU * (u - 0.25 * i))), bud = clamp((d - 7.6) / 3.4);
      dot(M[0] + ux * d, M[1] + uy * d, (3 + 0.6 * work) * bud);
    }
  });
  dot(M[0], M[1], 4.2);
}
const RV = { W: [42, 30, 38], x0: -21, h: 3.8, d: 4.2, pitch: 10, fade: [12, 24] };
const RVT = [
  ["r", 0.04, 0.88, 0, 0, 1],
  ["b", 0.88, 1.3, 0],
  ["r", 1.3, 1.92, 1, 0, 1],
  ["b", 1.92, 2.34, 1],
  ["r", 2.34, 2.76, 2, 0, 0.55],
  ["r", 3.2, 3.56, 2, 0.55, 1],
  ["b", 3.56, 3.98, 2]
];
const trap = (p, r = 0.3) => {
  p = clamp(p);
  const V = 1 / (1 - r), f = (q) => q < r ? V * (q / 2 - r / (2 * PI) * Math.sin(PI * q / r)) : V * (r / 2 + q - r);
  return p <= 0.5 ? f(p) : 1 - f(1 - p);
};
function rvState(u) {
  let sc = 0, cur = 0, frac = 0, hx = RV.x0;
  for (const s of RVT) {
    if (u < s[1]) break;
    if (s[0] === "r") {
      cur = s[3];
      frac = lerp(s[4], s[5], trap(prog(u, s[1], s[2])));
      hx = RV.x0 + RV.W[cur] * frac;
    } else {
      const l = s[3], e = sio(prog(u, s[1], s[2]));
      sc = l + e;
      cur = l;
      frac = 1;
      hx = lerp(RV.x0 + RV.W[l], RV.x0, e);
      if (u >= s[2]) {
        sc = l + 1;
        cur = l + 1;
        frac = 0;
        hx = RV.x0;
      }
    }
  }
  const look = sio(prog(u, 2.76, 2.95)) * (1 - sio(prog(u, 3.02, 3.26)));
  return { sc, cur, frac, hx, look };
}
function cReview(u) {
  const st = rvState(u), n0 = Math.floor(st.sc);
  for (let n = n0 - 3; n <= n0 + 3; n++) {
    const y = (n - st.sc) * RV.pitch, ay = Math.abs(y);
    if (ay >= RV.fade[1]) continue;
    const fa = sio(clamp((RV.fade[1] - ay) / (RV.fade[1] - RV.fade[0]))), w = RV.W[mod(n, 3)];
    bar(RV.x0 + w / 2, y, w, RV.h, A(0.24 * fa));
    const wl = w * (n < st.cur ? 1 : n > st.cur ? 0 : st.frac);
    if (wl > RV.h) bar(RV.x0 + wl / 2, y, wl, RV.h, A(0.92 * fa));
  }
  dot(st.hx, 0, RV.d * (1 + 0.36 * st.look));
}
const FL = { R: 21, n: 9, t0: 0.5, g: 320, floor: 28 };
function cFail(u) {
  const R = FL.R;
  if (u < FL.t0) {
    const strain = Math.sin(PI * prog(u, 0.06, 0.5)), tr = 0.9 * Math.sin(TAU * u * 15) * prog(u, 0.15, 0.5);
    ring(tr, 0, R, LW);
    dot(tr * 0.5, 0, DOT * (1 + 0.16 * strain));
    return;
  }
  if (u < 3.3) {
    const tau = u - FL.t0;
    for (let i = 0; i < FL.n; i++) {
      const a0 = -PI / 2 + i * TAU / FL.n + 0.05, a1 = a0 + TAU / FL.n - 0.1, am = (a0 + a1) / 2, h1 = hsh(i + 7), h2 = hsh(i + 19);
      const v = 16 + 16 * h1, dx = Math.cos(am) * v * tau, dy = Math.sin(am) * v * tau - 38 * tau + 0.5 * FL.g * tau * tau;
      const mx = Math.cos(am) * R, my = Math.sin(am) * R, al = 1 - clamp((my + dy - 20) / 16);
      if (al <= 0.01) continue;
      x.save();
      x.translate(mx + dx, my + dy);
      x.rotate((h2 - 0.5) * 8 * tau);
      x.translate(-mx, -my);
      x.beginPath();
      x.arc(0, 0, R, a0, a1);
      strokeC(A(al), LW);
      x.restore();
    }
    const fy2 = FL.floor - DOT, tl = Math.sqrt(2 * fy2 / FL.g), td = u - FL.t0 - 0.06;
    let y = 0, flat = 0;
    if (td > 0 && td < tl) y = 0.5 * FL.g * td * td;
    else if (td >= tl) {
      const b = td - tl;
      y = fy2 - (b < 0.24 ? 4.5 * Math.sin(PI * b / 0.24) : 0);
      flat = spr(prog(b, 0.2, 0.6), 9, 5.5);
    }
    const w2 = lerp(DOT * 2, 21, flat), hh2 = lerp(DOT * 2, 5, flat);
    bar(0, y + DOT - hh2 / 2, w2, hh2, INKC);
    return;
  }
  const p = eio(prog(u, 3.3, 3.85)), s = spr(prog(u, 3.4, 3.95), 10, 6);
  ring(0, 0, R * lerp(0.8, 1, s), LW, A(clamp((u - 3.35) / 0.3)));
  const fy = FL.floor - DOT, w = lerp(21, DOT * 2, p), hh = lerp(5, DOT * 2, p);
  bar(0, lerp(fy + DOT - 2.5, 0, p), w, hh, INKC);
}
const ES = { c: [[-26, 17], [-9, 7], [16, -7]], r: [5.5, 9, 14], w: [2.4, 3, LW], d: [3, 4.4, 6.5], hop: [[0.3, 0.72], [1, 1.45]], back: [3.1, 3.8] };
function cEscal(u) {
  const C = ES.c, [h1a, h1b] = ES.hop[0], [h2a, h2b] = ES.hop[1], [ba, bb] = ES.back;
  const jump = (a, b, p) => bez(a, [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 12], b, eio(p));
  let pos, rad;
  if (u < h1a) {
    pos = C[0];
    rad = ES.d[0];
  } else if (u < h1b) {
    const p = prog(u, h1a, h1b);
    pos = jump(C[0], C[1], p);
    rad = lerp(ES.d[0], ES.d[1], eio(p));
  } else if (u < h2a) {
    pos = C[1];
    rad = ES.d[1];
  } else if (u < h2b) {
    const p = prog(u, h2a, h2b);
    pos = jump(C[1], C[2], p);
    rad = lerp(ES.d[1], ES.d[2], eio(p));
  } else if (u < ba) {
    pos = C[2];
    rad = ES.d[2];
  } else {
    const p = eio(prog(u, ba, bb));
    pos = bez(C[2], [C[1][0] + 2, C[1][1] + 5], C[0], p);
    rad = lerp(ES.d[2], ES.d[0], p);
  }
  const land = [h1b, h2b].map((t) => Math.sin(PI * prog(u, t, t + 0.2)));
  const on = [
    1 - eio(prog(u, h1a, h1a + 0.18)) + eio(prog(u, bb - 0.15, bb)),
    eio(prog(u, h1b - 0.05, h1b + 0.12)) * (1 - eio(prog(u, h2a, h2a + 0.18))),
    eio(prog(u, h2b - 0.05, h2b + 0.12)) * (1 - eio(prog(u, ba, ba + 0.3)))
  ];
  C.forEach(([cx, cy], i) => ring(cx, cy, ES.r[i] + (i ? 1.4 * land[i - 1] : 0), ES.w[i], A(0.32 + 0.68 * clamp(on[i]))));
  const rp = prog(u, h2b, h2b + 0.8);
  if (rp > 0 && rp < 1) ring(C[2][0], C[2][1], ES.r[2] + 2 + 10 * eo(rp), 1.8 * (1 - rp), A(0.5 * (1 - rp)));
  dot(pos[0], pos[1], rad * (1 + 0.1 * (land[0] + land[1])));
}
const PR = { far: 12.5, near: 6.9, come: [0.3, 1.15], part: [2.85, 3.7], turn: [0.3, 3.7], hit: 1.1 };
const sstep = (p) => {
  p = clamp(p);
  return p * p * p * (p * (6 * p - 15) + 10);
};
function cPair(u) {
  const c = eio(prog(u, ...PR.come)) * (1 - eio(prog(u, ...PR.part)));
  const s = lerp(PR.far, PR.near, c), ang = PI / 4 + TAU * sstep(prog(u, ...PR.turn));
  const pop = 1 + 0.1 * Math.sin(PI * prog(u, PR.hit - 0.06, PR.hit + 0.24));
  const ca = Math.cos(ang), sa = Math.sin(ang);
  dot(-s * ca, -s * sa, DOT * pop);
  ring(s * ca, s * sa, 5.2 * pop, 2.8, INKC);
}
const NSF = { R0: 18, r1: 12, d1: 16, dot1: 4.6, sp: [0.3, 1.15], dim: [1, 1.35], pop: [1, 1.3], exit: [2.7, 3.15], home: [2.85, 3.65], th: 0.95 };
function nsfOutline(d, r) {
  const a = Math.acos(clamp(d / r, -1, 1));
  x.beginPath();
  x.arc(d, 0, r, -(PI - a), PI - a);
  strokeC(INKC, LW);
  x.beginPath();
  x.arc(-d, 0, r, a, TAU - a);
  strokeC(INKC, LW);
}
function cNewSess(u) {
  const N = NSF;
  const p = eio(prog(u, ...N.sp)), ex = eio(prog(u, ...N.exit)), hm = eio(prog(u, ...N.home));
  const pop = Math.sin(PI * prog(u, ...N.pop));
  if (hm > 0 || ex > 0) {
    const la2 = (1 - 0.55 * eio(prog(u, ...N.dim))) * (1 - ex);
    if (la2 > 0.01) {
      x.save();
      x.translate(-N.d1 - 6 * ex, 0);
      x.scale(1 - 0.3 * ex, 1 - 0.3 * ex);
      ring(0, 0, N.r1, LW, A(la2));
      dot(0, 0, N.dot1, A(la2));
      x.restore();
    }
    const nx = N.d1 * (1 - hm), nr = lerp(N.r1, N.R0, hm), nd = lerp(N.dot1, DOT, hm);
    ring(nx, 0, nr, LW);
    dot(nx, 0, nd);
    return;
  }
  if (p <= 0) {
    ring(0, 0, N.R0, LW);
    dot(0, 0, DOT);
    return;
  }
  const d = N.d1 * p, r = lerp(N.R0, N.r1, p);
  if (d < r) {
    nsfOutline(d, r);
  } else {
    const la2 = 1 - 0.55 * eio(prog(u, ...N.dim));
    ring(-d, 0, r, LW, A(la2));
    ring(d, 0, r + 1.4 * pop, LW);
  }
  const rd = lerp(DOT, N.dot1, p), dd = d, n = rd * Math.sin(N.th) * (1 - sio(clamp(p / 0.6)));
  if (dd > 0.05 && n > 0.15) {
    const c = Math.cos(N.th), sn = Math.sin(N.th);
    x.beginPath();
    x.moveTo(-dd + rd * c, -rd * sn);
    x.quadraticCurveTo(0, -n, dd - rd * c, -rd * sn);
    x.lineTo(dd - rd * c, rd * sn);
    x.quadraticCurveTo(0, n, -dd + rd * c, rd * sn);
    x.closePath();
    fillC(INKC);
  }
  const la = d < r ? 1 : 1 - 0.55 * eio(prog(u, ...N.dim));
  dot(-dd, 0, rd, A(la));
  dot(dd, 0, rd * (1 + 0.12 * pop));
}
export const escalating = { a: "Escalating", loop: 4, box: 88, draw(c, u) {
  x = c;
  cEscal(u);
} };
export const scheduled = { a: "Scheduled", loop: 4, box: 88, draw(c, u) {
  x = c;
  cSched(u);
} };
export const creatingNewSession = { a: "Creating new session", loop: 4, box: 88, draw(c, u) {
  x = c;
  cNewSess(u);
} };
export const reviewing = { a: "Reviewing", loop: 4, box: 88, draw(c, u) {
  x = c;
  cReview(u);
} };
export const delegating = { a: "Delegating", loop: 4, box: 88, draw(c, u) {
  x = c;
  cDeleg(u);
} };
export const queued = { a: "Queued", loop: 4, box: 88, draw(c, u) {
  x = c;
  cQueue(u);
} };
export const pairing = { a: "Pairing", loop: 4, box: 88, draw(c, u) {
  x = c;
  cPair(u);
} };
export const failed = { a: "Failed", loop: 4, box: 98, draw(c, u) {
  x = c;
  cFail(u);
} };
export const offline = { a: "Offline", loop: 4, box: 88, draw(c, u) {
  x = c;
  cOffline(u);
} };
export const done = { a: "Done", loop: 4, box: 88, draw(c, u) {
  x = c;
  cDone(u);
} };

export default { escalating, scheduled, 'creating-new-session': creatingNewSession, reviewing, delegating, queued, pairing, failed, offline, done };
