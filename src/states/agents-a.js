// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { INKC, BGC, INK3, rgb } from "../pen.js";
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
const crit = (p) => {
  p = clamp(p);
  return p >= 1 ? 1 : 1 - (1 + 8 * p) * Math.exp(-8 * p);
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
const rr = (a, b, w, h, r) => {
  x.beginPath();
  x.roundRect(a, b, w, h, r);
};
const hseg = (x0, x1, y, w, col) => {
  if (x1 - x0 < 0.01) return;
  seg(x0, y, x1, y, w, col);
};
function cThinking(u) {
  const b = 0.5 - 0.5 * Math.cos(u / 2 * TAU);
  const R = 17 + 9 * b;
  const g = x.createRadialGradient(0, 0, R * 0.3, 0, 0, R + 18);
  g.addColorStop(0, A(0.16 * b));
  g.addColorStop(1, A(0));
  circ(0, 0, R + 18);
  fillC(g);
  ring(0, 0, R, LW + 0.6 * (1 - b));
  dot(0, 0, DOT + 0.9 * (1 - b) - 0.5);
}
const PL = { y: [-21, 0, 21], len: [44, 34, 50], xr: -29, xb: -15, tick: [1.2, 1.75, 2.3], TD: 0.35 };
function cPlanning(u) {
  const out = eio(prog(u, 3.5, 3.9));
  const actStart = [0.7, PL.tick[0] + 0.25, PL.tick[1] + 0.25];
  for (let i = 0; i < 3; i++) {
    const a = eo(prog(u, 0.05 + 0.2 * i, 0.45 + 0.2 * i)), al = a * (1 - out);
    if (al <= 2e-3) continue;
    x.save();
    x.globalAlpha = al;
    x.translate(9 * (1 - a), -7 * out);
    const y = PL.y[i], tp = prog(u, PL.tick[i], PL.tick[i] + PL.TD);
    const act = eo(prog(u, actStart[i], actStart[i] + 0.2)) * (1 - eo(tp));
    const bl = PL.len[i] * eo(prog(u, 0.12 + 0.2 * i, 0.6 + 0.2 * i));
    hseg(PL.xb, PL.xb + bl, y, 5, A(0.42 + 0.53 * act));
    if (tp < 0.5) ring(PL.xr, y, 7.5, 2.6, A(0.45 + 0.55 * Math.max(act, tp > 0 ? 1 : 0)));
    if (tp > 0) {
      const s = spr(tp, 13, 6);
      circ(PL.xr, y, Math.max(0.1, 8.8 * s));
      fillC(INKC);
      const cp = eo(prog(tp, 0.25, 1));
      if (cp > 0) {
        const pts = [[-3.7, 0.2], [-1.1, 2.8], [3.9, -2.7]], L1 = 3.65, L2 = 7.4, d = cp * (L1 + L2);
        x.beginPath();
        x.moveTo(PL.xr + pts[0][0], y + pts[0][1]);
        if (d <= L1) {
          const f = d / L1;
          x.lineTo(PL.xr + lerp(pts[0][0], pts[1][0], f), y + lerp(pts[0][1], pts[1][1], f));
        } else {
          const f = (d - L1) / L2;
          x.lineTo(PL.xr + pts[1][0], y + pts[1][1]);
          x.lineTo(PL.xr + lerp(pts[1][0], pts[2][0], f), y + lerp(pts[1][1], pts[2][1], f));
        }
        strokeC(BGC, 2.5);
      }
    }
    x.restore();
  }
  let dy = PL.y[0], dr = 2.9 * eo(prog(u, 0.55, 0.75));
  for (let i = 0; i < 2; i++) {
    const m = eio(prog(u, PL.tick[i] + 0.05, PL.tick[i] + 0.3));
    dy = lerp(dy, PL.y[i + 1], m);
  }
  dr *= 1 - eio(prog(u, PL.tick[2], PL.tick[2] + 0.12));
  dr *= 1 - out;
  dot(PL.xr, dy, dr);
}
const SG = (() => {
  const a = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) a.push([-32.5 + 13 * c, -19.5 + 13 * r]);
  return a;
})();
const SWP = [[-17, -8], [15, -10], [-13, 8], [6.5, 6.5]];
const STGT = 15;
function cr(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return [0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
}
function lensPos(u) {
  if (u < 2.1) {
    const s = eio(prog(u, 0, 2.1)) * 3, i = Math.min(2, Math.floor(s)), f = s - i;
    return cr(SWP[Math.max(0, i - 1)], SWP[i], SWP[i + 1], SWP[Math.min(3, i + 2)], f);
  }
  if (u < 3.3) return SWP[3];
  const e = eio(prog(u, 3.3, 4));
  return [lerp(SWP[3][0], SWP[0][0], e), lerp(SWP[3][1], SWP[0][1], e)];
}
function cSearching(u) {
  const [lx, ly] = lensPos(u), LR = 17;
  const lock = eo(prog(u, 2.05, 2.4)) * (1 - eio(prog(u, 3.25, 3.6)));
  const rs = spr(prog(u, 2.08, 2.5), 12, 6) * (1 - eio(prog(u, 3.25, 3.55)));
  SG.forEach(([px, py], k) => {
    const d = Math.hypot(px - lx, py - ly), m = sio(clamp(1 - (d - 2) / LR)) * (1 - lock);
    let r = 2.1 + 1.9 * m, a = 0.26 + 0.74 * m;
    if (k === STGT) {
      r = lerp(r, DOT - 1.3, lock);
      a = lerp(a, 1, lock);
    } else a *= 1 - 0.5 * lock;
    dot(px, py, r, A(a));
  });
  const T = SG[STGT];
  if (rs > 0.01) {
    circ(T[0], T[1], 11.5 * rs + 1.6);
    fillC(BGC);
    dot(T[0], T[1], DOT - 1.3);
    ring(T[0], T[1], 10.5 * rs, 3.2);
  }
}
function cBrowsing(u) {
  const k = Math.floor(u), f = u - k, SP = 22, RR = 14;
  const shift = k + bo(prog(f, 0, 0.42), 1.2);
  for (let j = Math.floor(shift) - 4; j <= Math.floor(shift) + 4; j++) {
    const px = (j - shift) * SP, dn = Math.abs(px) / SP;
    if (dn > 3.3) continue;
    const near = clamp(1 - dn), r = lerp(2.7, DOT - 0.5, near * near);
    const a = near > 0 ? lerp(0.42, 1, near) : clamp(0.42 - 0.12 * (dn - 1));
    dot(px, 0, r, A(a * (1 - prog(Math.abs(px), 27, 41))));   // gone before the edge
  }
  ring(0, 0, RR, LW);
}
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
function cComparing(u) {
  const sw = 8.4 * Math.sin(0.28 * Math.sin(PI * u)) / Math.sin(0.28);
  [[-21, -1], [21, 1]].forEach(([ex, sg]) => {
    const py = 3 + sg * sw;
    dot(ex, py - 3.2, 6);
    x.beginPath();
    x.moveTo(ex - 13.5, py);
    x.quadraticCurveTo(ex, py + 10.5, ex + 13.5, py);
    strokeC(INKC, 3.4);
  });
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
const RD = (() => {
  const ly = [-13, 4, 21], words = [[18, 12, 20, 11], [14, 22, 10, 15], [22, 14]], x0 = -38, gap = 5;
  const W = [], T = [0.1, 0.36, 0.62, 0.88, 1.24, 1.5, 1.76, 2.02, 2.38, 2.64];
  words.forEach((ws, l) => {
    let xx = x0;
    ws.forEach((w) => {
      W.push({ l, a: xx, b: xx + w, cx: xx + w / 2, y: ly[l] });
      xx += w + gap;
    });
  });
  W.forEach((w, k) => w.t = T[k]);
  return { W, ly };
})();
function cReading(u) {
  const fade = eio(prog(u, 3.3, 3.7));
  const W = RD.W;
  W.forEach((w) => {
    const lit = eo(prog(u, w.t - 0.03, w.t + 0.1)) * (1 - fade);
    hseg(w.a + 2, w.b - 2, w.y, 4, A(0.24 + 0.71 * lit));
  });
  const rest = (w) => [w.cx, w.y - 7.2];
  const uu = u < W[0].t ? u + 4 : u;
  let px, py;
  if (uu >= 3.55) {
    const p = prog(uu, 3.55, 4 + W[0].t);
    const A0 = rest(W[9]), B0 = rest(W[0]);
    px = lerp(A0[0], B0[0], p);
    py = lerp(A0[1], B0[1], p) - 15 * 4 * p * (1 - p);
  } else if (uu >= W[9].t) {
    [px, py] = rest(W[9]);
  } else {
    let k = 0;
    while (k < 9 && uu >= W[k + 1].t) k++;
    const p = prog(uu, W[k].t, W[k + 1].t), A0 = rest(W[k]), B0 = rest(W[k + 1]);
    const h = W[k].l === W[k + 1].l ? 7 : 9;
    px = lerp(A0[0], B0[0], p);
    py = lerp(A0[1], B0[1], p) - h * 4 * p * (1 - p);
  }
  dot(px, py, 3.8);
}
const WR = { y: [-15, 0, 15], words: [[20, 26, 16], [14, 30, 18], [24, 14]], x0: -38, gap: 6, run: [[0.1, 0.75], [0.85, 1.5], [1.6, 2.05]] };
const WRW = WR.words.map((ws) => ws.reduce((a, b) => a + b, 0) + WR.gap * (ws.length - 1));
function cWriting(u) {
  const clr = eio(prog(u, 3.5, 3.68));
  let cx = WR.x0, cy = WR.y[0], idle = false;
  for (let i = 0; i < 3; i++) {
    const [s, e] = WR.run[i], p = prog(u, s, e);
    const typed = Math.floor(p * WRW[i] / 4.2) * 4.2 * (p < 1 ? 1 : 0) + (p >= 1 ? WRW[i] : 0);
    let xx = WR.x0;
    for (const w of WR.words[i]) {
      const vis = clamp(typed - (xx - WR.x0), 0, w) * (1 - clr);
      if (vis > 0.5) {
        x.lineCap = "round";
        hseg(xx + 3, xx + 3 + Math.max(0, vis - 6), WR.y[i], 6, A(0.9));
      }
      xx += w + WR.gap;
    }
    if (u >= s && u < e) {
      cx = WR.x0 + typed;
      cy = WR.y[i];
    }
  }
  for (let i = 0; i < 2; i++) {
    const a = WR.run[i][1], b = WR.run[i + 1][0];
    if (u >= a && u < b) {
      const p = eio(prog(u, a, b));
      cx = lerp(WR.x0 + WRW[i], WR.x0, p);
      cy = lerp(WR.y[i], WR.y[i + 1], p);
    }
  }
  if (u >= 2.05 && u < 3.6) {
    cx = WR.x0 + WRW[2];
    cy = WR.y[2];
    idle = true;
  }
  if (u >= 3.6) {
    const p = eio(prog(u, 3.6, 3.85));
    cx = lerp(WR.x0 + WRW[2], WR.x0, p);
    cy = lerp(WR.y[2], WR.y[0], p);
    idle = u >= 3.85;
  }
  if (u < 0.1) {
    cx = WR.x0;
    cy = WR.y[0];
    idle = true;
  }
  let on = 1;
  if (idle) {
    const k = mod(u, 0.9);
    on = k < 0.5 ? 1 : k < 0.56 ? 1 - (k - 0.5) / 0.06 : k < 0.84 ? 0 : (k - 0.84) / 0.06;
  }
  if (on > 0) seg(cx + 4, cy - 8.5, cx + 4, cy + 8.5, 3.4, A(on));
}
const BK = /* @__PURE__ */ (() => {
  const cx = (c) => -31.5 + 10.5 * c, cy = (r) => -15 + 10 * r;
  return { cx, cy, path: [[0, 2], [1, 4], [3, 3], [2, 5]], hop: [[0.2, 0.5], [0.55, 0.85], [0.9, 1.25]] };
})();
function cBooking(u) {
  const flash = {};
  BK.hop.forEach(([a, b], i) => {
    const k = BK.path[i + 1].join(",");
    flash[k] = Math.max(flash[k] || 0, u >= b - 0.04 ? Math.exp(-Math.max(0, u - b) / 0.35) * prog(u, b - 0.04, b) : 0);
  });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
    if (r === 0 && c < 1) continue;
    if (r === 3 && c > 5) continue;
    const f = flash[r + "," + c] || 0;
    dot(BK.cx(c), BK.cy(r), 2.2 + 0.8 * f, A(0.3 + 0.7 * f));
  }
  let pr = BK.path[0], px = BK.cx(pr[1]), py = BK.cy(pr[0]);
  BK.hop.forEach(([a, b], i) => {
    if (u >= a) {
      const p = eio(prog(u, a, b)), A0 = BK.path[i], B0 = BK.path[i + 1];
      px = lerp(BK.cx(A0[1]), BK.cx(B0[1]), p);
      py = lerp(BK.cy(A0[0]), BK.cy(B0[0]), p) - 11 * Math.sin(PI * p);
    }
  });
  if (u >= 3.55) {
    const p = eio(prog(u, 3.55, 3.95)), A0 = BK.path[3], B0 = BK.path[0];
    px = lerp(BK.cx(A0[1]), BK.cx(B0[1]), p);
    py = lerp(BK.cy(A0[0]), BK.cy(B0[0]), p) - 14 * Math.sin(PI * p);
  }
  const D = BK.path[3], rs = spr(prog(u, 1.25, 1.6), 12, 6) * (1 - eio(prog(u, 3.45, 3.65)));
  if (rs > 0.01) {
    circ(BK.cx(D[1]), BK.cy(D[0]), 7.6 * rs + 1.4);
    fillC(BGC);
    ring(BK.cx(D[1]), BK.cy(D[0]), 7.4 * rs, 2.4);
  }
  dot(px, py, 3.9);
}
const BEATS = [0, 0.5, 1, 1.25, 2, 2.5, 3, 3.25];
function cOnHold(u) {
  const env = (d) => {
    d = mod(d, 4);
    return d < 0.04 ? d / 0.04 : Math.exp(-(d - 0.04) / 0.24);
  };
  const cx = -15, pulse = Math.max(...BEATS.map((b) => env(u - b)));
  for (let k = 0; k < 3; k++) {
    const e = Math.max(...BEATS.map((b) => env(u - b - 0.08 * (k + 1))));
    x.beginPath();
    x.arc(cx, 0, 25 + 8.5 * k + 1.5 * e, -0.62, 0.62);
    strokeC(A(0.16 + 0.84 * e * (1 - 0.12 * k)), 3.8);
  }
  ring(cx, 0, 15 + 1.6 * pulse, LW);
  dot(cx, 0, 5.2 + 0.9 * pulse);
}
const SD = { home: [-24, 4], tgt: [24, 4], c1: [0, -36], R: 12 };
const bez = (p0, c, p1, t) => [(1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p1[1]];
function sendPos(v) {
  v = mod(v, 2);
  if (v < 0.15) return SD.home;
  if (v < 0.8) return bez(SD.home, SD.c1, SD.tgt, eio(prog(v, 0.15, 0.8)));
  return SD.tgt;
}
function cSending(u) {
  const v = mod(u, 2);
  const lit = eo(prog(v, 0.78, 0.9)) * (1 - eio(prog(v, 1.5, 1.85)));
  const land = v >= 0.8 ? Math.exp(-(v - 0.8) / 0.2) * eo(prog(v, 0.8, 0.85)) : 0;
  const refill = eo(prog(v, 1.55, 1.9));
  ring(SD.home[0], SD.home[1], SD.R, 3.6, A(0.5 + 0.5 * (v < 0.15 ? 1 : refill)));
  ring(SD.tgt[0], SD.tgt[1], SD.R + 2 * land, 3.6, A(0.4 + 0.6 * lit));
  if (v > 0.15 && v < 0.82) for (let k = 4; k >= 1; k--) {
    const q2 = sendPos(v - 0.03 * k);
    dot(q2[0], q2[1], 4.6 * (1 - k / 6), A(0.3 * (1 - k / 5)));
  }
  const q = sendPos(v), out = v < 1.5 ? 1 : 1 - eio(prog(v, 1.5, 1.8));
  if (v < 1.8) dot(q[0], q[1], 4.8 * out, A(out));
  if (v >= 1.55 || v < 0.15) dot(SD.home[0], SD.home[1], 4.8 * (v < 0.15 ? 1 : refill));
}
function cWaiting(u) {
  const f = prog(u, 0.1, 2.6), rot = PI * eio(prog(u, 3.2, 3.85));
  x.save();
  x.rotate(rot);
  ring(0, 0, 12.5, 3.8);
  const Rt = 4.9 * Math.sqrt(1 - f), Rb = 4.9 * Math.sqrt(f);
  const yTop = -26, yBot = 26 - Rb;
  for (let j = 0; j < 60; j++) {
    const tau = 0.1 + j * 0.055;
    if (tau > 2.6) break;
    const s = u - tau;
    if (s < 0) break;
    const y = yTop + Rt * 0.6 + 55 * s + 70 * s * s;
    if (y >= yBot) continue;
    dot(0, y, 1.8, A(0.92));
  }
  dot(0, -26, Rt);
  dot(0, 26, Rb);
  x.restore();
}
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
const FF = { y: [-25, -7, 11], x0: -38, w: 76, h: 13, len: [40, 52, 30], run: [[0.4, 0.95], [1, 1.55], [1.6, 2.1]] };
function cForm(u) {
  const clr = eio(prog(u, 0, 0.3));
  for (let i = 0; i < 3; i++) {
    const [s, e] = FF.run[i], y = FF.y[i];
    const foc = eo(prog(u, s - 0.08, s + 0.05)) * (1 - eo(prog(u, e, e + 0.15)));
    rr(FF.x0, y - FF.h / 2, FF.w, FF.h, 4.5);
    strokeC(foc > 0.01 ? A(0.35 + 0.65 * foc) : A(0.35), 2 + 0.4 * foc);
    const p = u < s ? 1 - clr : prog(u, s, e);
    const typed = u < s ? FF.len[i] * (1 - clr) : p >= 1 ? FF.len[i] : Math.floor(p * FF.len[i] / 3.5) * 3.5;
    if (typed > 0.6) hseg(FF.x0 + 7, FF.x0 + 7 + typed - 2, y, 4.2, A(0.9));
    if (u >= s && u < e) seg(FF.x0 + 9 + typed, y - 4, FF.x0 + 9 + typed, y + 4, 2.2, INKC);
  }
  const en = u < 2.15 ? 1 - eo(prog(u, 0, 0.3)) : eo(prog(u, 2.15, 2.4));
  const press = Math.sin(PI * prog(u, 2.75, 2.95));
  x.save();
  x.translate(23, 28);
  x.scale(1 - 0.08 * press, 1 - 0.08 * press);
  rr(-15, -5.5, 30, 11, 5.5);
  fillC(A(0.2 + 0.75 * en));
  hseg(-6, 6, 0, 2.4, en > 0.5 ? BGC : A(0.4));
  x.restore();
}
const CD = { P: 4 / 3, lag: 0.17, gap: 15, lift: 7 };
function cCoding(u) {
  for (let k = 0; k < 3; k++) {
    const p = mod(u - k * CD.lag, CD.P) / CD.P, b = p < 0.5 ? Math.pow(Math.sin(PI * p / 0.5), 2) : 0;
    dot((k - 1) * CD.gap, 3 - CD.lift * b, 5.2 + 0.5 * b, A(0.36 + 0.64 * b));
  }
}
const UPL = [13, 4.5, -4.5, -13];
const UPH = [[0.35, 0.62], [0.85, 1.12], [1.35, 1.62]];
function cUpload(u) {
  const R = 21;
  let dy = UPL[0];
  UPH.forEach(([a, b], i) => {
    if (u >= a) dy = lerp(UPL[i], UPL[i + 1], bo(prog(u, a, b), 1.5));
  });
  const cl = eio(prog(u, 1.65, 1.95)), back = eio(prog(u, 3, 3.6));
  const lv = lerp(lerp(dy, -R, cl), UPL[0], back);
  const pulse = Math.sin(PI * prog(u, 1.85, 2.25)) * (1 - back);
  ring(0, 0, R, LW, A(0.2));
  const s0 = Math.asin(clamp(lv / R, -1, 1));
  x.beginPath();
  x.arc(0, 0, R + 1.6 * pulse, s0, PI - s0);
  strokeC(INKC, LW);
  dot(0, lerp(lerp(dy, 0, cl), UPL[0], back), 5.2);
}
const SM = { y: [-24, -12, 0, 12, 24], w: [74, 60, 78, 52, 66], x0: -38 };
function cSumm(u) {
  const p = crit(prog(u, 0.45, 1.5)) * (1 - eio(prog(u, 2.9, 3.6)));
  const tx = -32, tw = 44;
  for (let i = 0; i < 5; i++) {
    const y = lerp(SM.y[i], 0, p), x0 = lerp(SM.x0, tx, p), w = lerp(SM.w[i], tw, p);
    const al = i === 2 ? lerp(0.34, 0.95, eo(clamp(p * 1.3))) : lerp(0.34, 0.16, clamp(p));
    hseg(x0, x0 + w, y, 4 + (i === 2 ? 0.8 * clamp(p) : 0), A(al));
  }
  dot(tx + tw + 10, 0, 5.2 * eo(prog(p, 0.8, 1)));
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
const CK = { R: 20, P: [[-9, 0.5], [-3, 6.5], [9.5, -6.5]] };
CK.L1 = Math.hypot(CK.P[1][0] - CK.P[0][0], CK.P[1][1] - CK.P[0][1]);
CK.L2 = Math.hypot(CK.P[2][0] - CK.P[1][0], CK.P[2][1] - CK.P[1][1]);
function ckStroke(f, a) {
  const d = f * (CK.L1 + CK.L2), P = CK.P;
  if (d <= 0.05) return;
  x.beginPath();
  x.moveTo(P[0][0], P[0][1]);
  if (d <= CK.L1) {
    const q = d / CK.L1;
    x.lineTo(lerp(P[0][0], P[1][0], q), lerp(P[0][1], P[1][1], q));
  } else {
    const q = (d - CK.L1) / CK.L2;
    x.lineTo(P[1][0], P[1][1]);
    x.lineTo(lerp(P[1][0], P[2][0], q), lerp(P[1][1], P[2][1], q));
  }
  strokeC(A(a), LW + 0.4);
}
function cChecking(u) {
  const draw = eio(prog(u, 0, 1.1)), fade = eio(prog(u, 3.45, 3.9));
  const pop = Math.sin(PI * prog(u, 1.12, 1.5)) * (1 - prog(u, 1.12, 1.5) * 0.4);
  const R = CK.R * (1 + 0.07 * pop);
  ring(0, 0, CK.R, LW, A(0.18));
  if (u < 1.1) {
    if (draw > 0) {
      x.beginPath();
      x.arc(0, 0, R, -PI / 2, -PI / 2 + TAU * draw);
      strokeC(INKC, LW);
    }
  } else ring(0, 0, R, LW, A(1 - fade));
  const ck = eio(prog(u, 1.14, 1.52)) * (1 - eio(prog(u, 3.42, 3.72)));
  ckStroke(ck, 1);
  const dr = u < 1.1 ? DOT : u < 3.6 ? DOT * (1 - eo(prog(u, 1.1, 1.3))) : DOT * eo(prog(u, 3.6, 3.9));
  dot(0, 0, dr);
}
export const thinking = { a: "Thinking", loop: 4, box: 88, draw(c, u) {
  x = c;
  cThinking(u);
} };
export const planning = { a: "Planning", loop: 4, box: 88, draw(c, u) {
  x = c;
  cPlanning(u);
} };
export const searching = { a: "Searching", loop: 4, box: 88, draw(c, u) {
  x = c;
  cSearching(u);
} };
export const browsing = { a: "Browsing", loop: 4, box: 88, draw(c, u) {
  x = c;
  cBrowsing(u);
} };
export const priceChecking = { a: "Price checking", loop: 4, box: 88, draw(c, u) {
  x = c;
  cPrice(u);
} };
export const comparing = { a: "Comparing", loop: 4, box: 88, draw(c, u) {
  x = c;
  cComparing(u);
} };
export const calculating = { a: "Calculating", loop: 4, box: 88, draw(c, u) {
  x = c;
  cCalc(u);
} };
export const reading = { a: "Reading", loop: 4, box: 88, draw(c, u) {
  x = c;
  cReading(u);
} };
export const writing = { a: "Writing", loop: 4, box: 88, draw(c, u) {
  x = c;
  cWriting(u);
} };
export const booking = { a: "Booking", loop: 4, box: 88, draw(c, u) {
  x = c;
  cBooking(u);
} };
export const onHold = { a: "On hold", loop: 4, box: 88, draw(c, u) {
  x = c;
  cOnHold(u);
} };
export const sending = { a: "Sending", loop: 4, box: 88, draw(c, u) {
  x = c;
  cSending(u);
} };
export const waiting = { a: "Waiting", loop: 4, box: 88, draw(c, u) {
  x = c;
  cWaiting(u);
} };
export const listening = { a: "Listening", loop: 4, box: 88, draw(c, u) {
  x = c;
  cListening(u);
} };
export const fillingAForm = { a: "Filling a form", loop: 4, box: 88, draw(c, u) {
  x = c;
  cForm(u);
} };
export const coding = { a: "Coding", loop: 4, box: 88, draw(c, u) {
  x = c;
  cCoding(u);
} };
export const uploading = { a: "Uploading", loop: 4, box: 88, draw(c, u) {
  x = c;
  cUpload(u);
} };
export const summarizing = { a: "Summarizing", loop: 4, box: 88, draw(c, u) {
  x = c;
  cSumm(u);
} };
export const navigating = { a: "Navigating", loop: 4, box: 88, draw(c, u) {
  x = c;
  cNav(u);
} };
export const checking = { a: "Checking", loop: 4, box: 88, draw(c, u) {
  x = c;
  cChecking(u);
} };

export default { thinking, planning, searching, browsing, 'price-checking': priceChecking, comparing, calculating, reading, writing, booking, 'on-hold': onHold, sending, waiting, listening, 'filling-a-form': fillingAForm, coding, uploading, summarizing, navigating, checking };
