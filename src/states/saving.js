// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { CYC, DQ, DR, LW, Lseg, PI, Rng, bnc, clamp, dot, eio3, kick, line, md, mix, pr, pulse, sq, sst } from "../shared.js";
const notUnder = (c, x, y, S, R, g, fn) => {
  c.save();
  c.beginPath();
  c.rect(-40, -40, 80, 80);
  c.roundRect(x - S / 2 - g, y - S / 2 - g, S + 2 * g, S + 2 * g, R + g);
  c.clip("evenodd");
  fn();
  c.restore();
};
export default {
  "copying": { beat: 1.2, a: "Copying", b: "Copied", keep: 3, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const S = 19, R = 5.2, O = 4.6, per = 1.2, RT = CYC - this.W - this.D, work = e < 0, col = G(c, clamp(DQ(this, e, 0.48, 0.22)));
    const k = r >= 0 ? 1 - sst(clamp(r / RT)) : work ? 0.62 * (1 - Math.cos(2 * PI * e / per)) / 2 : eio3(pr(e, 0.02, 0.44)) + 0.1 * kick(e - 0.44, 9, 22), fx = mix(-O, O, k), fy = mix(-O, O, k);
    if (k > 0.04) notUnder(c, fx, fy, S, R, 2.6, () => sq(c, -O, -O, S, R, col));
    sq(c, fx, fy, S, R, col);
    dot(c, fx, fy, DR);
  } },
  "pasting": { beat: 1.2, a: "Pasting", b: "Pasted", keep: 4, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const S = 19, R = 5.2, O = 4.6, per = 1.2, RT = CYC - this.W - this.D, work = e < 0, col = G(c, clamp(DQ(this, e, 0.48, 0.22)));
    const k = r >= 0 ? sst(clamp(r / RT)) : work ? mix(1, 0.42, (1 - Math.cos(2 * PI * e / per)) / 2) : 1 - eio3(pr(e, 0.02, 0.44)) - 0.1 * kick(e - 0.44, 9, 22), fx = mix(O, -O, k), fy = mix(O, -O, k);
    if (k > 0.04) notUnder(c, fx, fy, S, R, 2.6, () => sq(c, O, O, S, R, G(c, 0), [3.6, 5.2]));
    sq(c, fx, fy, S, R, col);
    dot(c, fx, fy, DR);
  } },
  "capturing": { beat: 1.2, a: "Capturing", b: "Captured", keep: 6, w: 0.44, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const S0 = 15.5, S1 = 12, SF = 10.5, A = 6.5, per = 1.2, RT = CYC - this.W - this.D, work = e < 0, q = clamp(DQ(this, e, 0.42, 0.22));
    const S = r >= 0 ? mix(SF, S0, sst(clamp(r / RT))) : work ? mix(S0, S1, (1 - Math.cos(2 * PI * e / per)) / 2) : mix(S0, SF, eio3(pr(e, 0.02, 0.34))) - 0.9 * kick(e - 0.34, 9, 22);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y]) => {
      c.beginPath();
      c.moveTo(x * S, y * (S - A));
      c.lineTo(x * S, y * S);
      c.lineTo(x * (S - A), y * S);
      c.lineJoin = "round";
      line(c, G(c, q));
    });
    dot(c, 0, 0, DR * (1 - (work || r >= 0 ? 0 : 0.22 * pulse((e - 0.3) * 1.6))));
  } },
  "bookmarking": { beat: 1.2, a: "Bookmarking", b: "Bookmarked", keep: 8, w: 0.52, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const YT = -14.5, HW = 8, per = 1.2, Y0 = 1.5, Y1 = 9.5, YF = 16, RT = CYC - this.W - this.D, work = e < 0, col = G(c, clamp(DQ(this, e, 0.5, 0.22)));
    const yb = r >= 0 ? mix(YF, Y0, sst(clamp(r / RT))) : work ? mix(Y0, Y1, (1 - Math.cos(2 * PI * e / per)) / 2) : mix(Y0, YF, eio3(pr(e, 0.02, 0.46))) + 1.4 * kick(e - 0.46, 9, 22);
    Lseg(c, -17, YT, 17, YT, col);
    c.beginPath();
    c.moveTo(-HW, YT);
    c.lineTo(-HW, yb);
    c.lineTo(0, yb - 7);
    c.lineTo(HW, yb);
    c.lineTo(HW, YT);
    c.lineJoin = "round";
    line(c, col);
    dot(c, 0, yb - 7, DR);
  } },
  "archiving": { beat: 1.2, a: "Archiving", b: "Archived", keep: 6, w: 0.78, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const per = 1.2, XB = 14, YT = -4, YB = 12, YL = -9, YR = YB - LW / 2 - DR, Y0 = -21, work = e < 0, v = work ? md(e, per) : e, col = G(c, clamp(DQ(this, e, 0.76, 0.22)));
    const fall = pr(v, 0.08, 0.34), y = r >= 0 ? YR : mix(Y0, YR, fall * fall) - (fall >= 1 ? bnc(v - 0.42, 4.5, 0.22, 6) : 0), sc = r >= 0 ? 1 - sst(pr(r, 0.1, 0.24)) : sst(pr(v, 0, 0.12)) * (work ? 1 - sst(pr(v, 0.92, 0.16)) : 1);
    const lid = r >= 0 ? 1 : work ? 0 : eio3(pr(e, 0.46, 0.34)), off = r >= 0 ? eio3(pr(r, 0, 0.34)) : 0;
    c.beginPath();
    c.moveTo(-XB, YT);
    c.arcTo(-XB, YB, 0, YB, 5);
    c.arcTo(XB, YB, XB, YT, 5);
    c.lineTo(XB, YT);
    line(c, col);
    if (lid > 0.02 && off < 0.98) Lseg(c, mix(-18, 18, off), YL, mix(-18, 18, lid), YL, col);
    if (sc > 0.03) dot(c, 0, y, DR * sc);
  } },
  "syncing": { beat: 1.2, a: "Syncing", b: "Synced", keep: 4, w: 0.74, W: 3.6, D: 1.9, arcs: null, draw(c, e, r = -1) {
    const CS = [[-9.5, 2.5, 7.5], [0, -4, 10], [10, 2, 8]], YB = 10, XA = -9.5, XC = 10;
    if (!this.arcs) {
      const A = [];
      CS.forEach(([cx, cy, R], i) => {
        let run = null;
        for (let k = 0; k <= 720; k++) {
          const a = -PI + 2 * PI * k / 720, x = cx + R * Math.cos(a), y2 = cy + R * Math.sin(a);
          const hid = CS.some(([ox, oy, oR], j) => j !== i && Math.hypot(x - ox, y2 - oy) < oR - 0.05) || x > XA + 0.05 && x < XC - 0.05 && y2 > -4 && y2 <= YB + 0.1 || y2 > YB + 0.05;
          if (!hid) {
            if (!run) run = [i, a, a];
            else run[2] = a;
          } else if (run) {
            A.push(run);
            run = null;
          }
        }
        if (run) A.push(run);
      });
      this.arcs = A;
    }
    const per = 1.2, YIN = 1.5, Y0 = 21, work = e < 0, v = work ? md(e, per) : e, col = G(c, clamp(DQ(this, e, 0.72, 0.22)));
    const cl = r >= 0 ? 1 - eio3(pr(r, 0, 0.34)) : work ? 0 : eio3(pr(e, 0.44, 0.3)), gap = 7 * (1 - cl), y = r >= 0 ? YIN : mix(Y0, YIN, eio3(pr(v, 0.06, 0.44))), sc = r >= 0 ? 1 - sst(pr(r, 0.08, 0.24)) : sst(pr(v, 0, 0.12)) * (work ? 1 - sst(pr(v, 0.9, 0.16)) : 1);
    for (const [i, a0, a1] of this.arcs) Rng(c, CS[i][0], CS[i][1], CS[i][2], col, LW, a0, a1);
    if (gap < 0.2) Lseg(c, XA, YB, XC, YB, col);
    else {
      Lseg(c, XA, YB, -gap, YB, col);
      Lseg(c, gap, YB, XC, YB, col);
    }
    if (sc > 0.03) dot(c, 0, y, DR * sc * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.5, 9, 22))));
  } }
};
