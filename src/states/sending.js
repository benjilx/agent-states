// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { CYC, DQ, DR, LW, Lseg, PI, Rng, alpha, bnc, clamp, disc, dot, eio3, hm, hop, kick, line, md, mix, outE, ph, pr, pulse, seg2, sst } from "../shared.js";
export default {
  "texting": { span: [-2.7, -0.3], a: "Texting", b: "Texted", keep: 4, w: 0.78, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const X0 = -18, V = 36, per = 1.2, OFF = [[0, 1], [0.57, 0], [0.96, 0]], DL = 11, RD = 2.7, XD = 15.5, XH = 5, T = 0.9, work = e < 0, q = clamp(DQ(this, e, 0.84, 0.22));
    const press = (a, dash) => a <= 0 ? 0 : dash ? sst(clamp(a / 0.05)) * (1 - sst(clamp((a - 0.2) / 0.1))) : pulse(a * 1.6), hm2 = (p2, v) => 3 * p2 * p2 - 2 * p2 * p2 * p2 + v * (p2 * p2 * p2 - 2 * p2 * p2 + p2);
    let dip = 0;
    c.save();
    c.beginPath();
    c.rect(X0 + DR + 1.6, -20, 80, 40);
    c.clip();
    if (r < 0) for (let k = -3; k <= -1; k++) OFF.forEach(([o, dash], i) => {
      const a = e - (k * per + o);
      if (a <= 0) return;
      dip += press(a, dash);
      if (k === -1 && i === 2) return;
      const x = X0 + V * a, al = 1 - sst(clamp((x - 12) / 12));
      if (al <= 0.01) return;
      alpha(c, al, () => dash ? Lseg(c, Math.max(x - DL, X0), 0, x, 0, G(c, 0)) : disc(c, x, 0, RD, G(c, 0)));
    });
    const fade = r >= 0 ? 1 - sst(pr(r, 0, 0.25)) : 1, p = clamp(e / T), x0 = X0 + V * 0.24;
    if (fade > 0.01 && e > -0.24) alpha(c, fade, () => {
      const xd = r >= 0 ? XD : work ? X0 + V * (e + 0.24) : x0 + (XD - x0) * hm2(p, V * T / (XD - x0));
      disc(c, xd, 0, RD, G(c, q));
      if (!work) {
        const xh = r >= 0 ? XH : X0 + (XH - X0) * hm2(p, V * T / (XH - X0));
        Lseg(c, Math.max(xh - DL, X0), 0, xh, 0, G(c, q));
      }
    });
    c.restore();
    if (!work && r < 0) dip += press(e, 1);
    dot(c, X0, 0, DR * (1 - 0.16 * clamp(dip)) * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - T, 9, 22))));
  } },
  "sharing": { span: [-3.2, -0.2], a: "Sharing", b: "Shared", keep: 4, w: 0.64, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const per = 0.6, L = [-13, 0], N = [[12.5, -11], [12.5, 11]], LAND = [0.6, 0.3], work = e < 0, q = clamp(DQ(this, e, 0.62, 0.22)), col = G(c, q);
    N.forEach((n, i) => {
      Lseg(c, L[0], L[1], n[0], n[1], col);
      const off = i ? 0.5 : 0, a = work ? md(e / per + off, 1) : e / per + off, live = r < 0 && a < 1 && (work ? e - a * per >= -this.W - 1e-3 : true), p = mix(a, sst(a), 0.4);
      const hit = work ? md(e + off * per, per) : e - LAND[i], lit = r >= 0 ? 1 - sst(pr(r, 0, 0.24)) : work ? 0 : sst(pr(e, LAND[i], 0.12));
      disc(c, n[0], n[1], 3.2 * (1 + (r >= 0 || work && e - hit < -this.W + 0.05 ? 0 : 0.26 * kick(hit, 9, 22))), G(c, lit));
      if (live && a > 0.16 && a < 0.97) disc(c, mix(L[0], n[0], p), mix(L[1], n[1], p), 2.6 * sst((a - 0.16) / 0.12), G(c, work ? 0.55 : 1));
    });
    dot(c, L[0], L[1], DR);
  } },
  "forwarding": { beat: 0.6, a: "Forwarding", b: "Forwarded", keep: 7, w: 0.4, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const TX = 12, AW = 9, AH = 10.5, ST = 11.5, per = 0.6, work = e < 0, ph2 = work ? md(e, per) / per : 0, q = clamp(DQ(this, e, 0.38, 0.22)), nud = work ? 0.9 * kick(md(e, per), 9, 22) : r >= 0 ? 0 : 1.3 * kick(e - 0.06, 9, 22);
    const chev = (x, col) => {
      c.beginPath();
      c.moveTo(x - AW, -AH);
      c.lineTo(x, 0);
      c.lineTo(x - AW, AH);
      c.lineJoin = "round";
      line(c, col);
    };
    if (work && ph2 > 0.03) alpha(c, clamp(ph2 * 1.2), () => chev(TX - ST * (2 - ph2), G(c, 0)));
    const o1 = work ? ST * (1 - ph2) : ST;
    if (o1 > 2.2) alpha(c, clamp((o1 - 2.2) / 3), () => chev(TX - o1 + (work ? 0 : nud), G(c, q)));
    chev(TX + nud, G(c, work ? 0.45 : mix(0.45, 1, q)));
  } },
  "submitting": { beat: 1.2, a: "Submitting", b: "Submitted", keep: 7, w: 0.58, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const per = 1.2, YL = 3, HW = 18, LOW = YL + 12, UND = YL + LW / 2 + DR + 0.9, TOP = YL - LW / 2 - DR, GM = DR + 2.6, BW = 5.2, work = e < 0, q = clamp(DQ(this, e, 0.56, 0.22)), col = G(c, q), bump = (1 - Math.cos(2 * PI * e / per)) / 2;
    const b = r >= 0 ? 0 : work ? 3.4 * bump * bump * bump : BW * sst(pr(e, 0.02, 0.12)) * (1 - sst(pr(e, 0.16, 0.08))) - 1.5 * kick(e - 0.22, 10, 26);
    const y = r >= 0 ? mix(TOP, LOW, eio3(pr(r, 0.08, 0.3))) : work ? mix(LOW, UND, bump) - b : e < 0.14 ? mix(LOW, UND - BW, sst(pr(e, 0, 0.14))) : mix(UND - BW, TOP, eio3(pr(e, 0.14, 0.22))) - bnc(e - 0.36, 3.4, 0.2, 7);
    const g = r >= 0 ? GM * sst(pr(r, 0, 0.12)) * (1 - sst(pr(r, 0.32, 0.14))) : work ? 0 : GM * sst(pr(e, 0.13, 0.06)) * (1 - sst(pr(e, 0.34, 0.12)));
    c.beginPath();
    if (g < 0.3) {
      c.moveTo(-HW, YL);
      c.quadraticCurveTo(0, YL - 2 * b, HW, YL);
    } else {
      c.moveTo(-HW, YL);
      c.quadraticCurveTo(-HW / 2, YL - b * 0.7, -g, YL - b);
      c.moveTo(g, YL - b);
      c.quadraticCurveTo(HW / 2, YL - b * 0.7, HW, YL);
    }
    line(c, col);
    dot(c, 0, y, DR);
  } },
  "posting": { beat: 1.2, a: "Posting", b: "Posted", keep: 4, w: 0.66, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const per = 1.2, X0 = -15, X1 = 15, YS = [-10, 0, 10], work = e < 0, v = work ? md(e, per) : e, q = clamp(DQ(this, e, 0.64, 0.22));
    const wr = r >= 0 ? 1 : work ? seg2(pr(v, 0.06, 0.5)) : mix(pr(e, 0.06, 0.5), outE(pr(e, 0.06, 0.5)), 0.5), sh = r >= 0 ? eio3(pr(r, 0.04, 0.42)) : work ? eio3(pr(v, 0.66, 0.44)) : 0, bk = r >= 0 ? pr(r, 0.04, 0.42) : work ? pr(v, 0.66, 0.44) : 0;
    const gcol = G(c, q);
    Lseg(c, X0, YS[1] + 10 * sh, X1, YS[1] + 10 * sh, gcol);
    if (sh < 0.98) alpha(c, 1 - sh, () => Lseg(c, X0, YS[2] + 8 * sh, X1, YS[2] + 8 * sh, gcol));
    const xw = mix(X0, X1, wr);
    if (xw - X0 > 0.4) Lseg(c, X0, YS[0] + 10 * sh, xw, YS[0] + 10 * sh, G(c, mix(0.6 * (1 - sh), 1, q)));
    dot(c, bk > 0 ? mix(X1, X0, sst(bk)) : xw, YS[0] - (bk > 0 ? 6 * hop(bk) : 0), DR);
  } },
  "broadcasting": { beat: 1.2, a: "Broadcasting", b: "Broadcast", keep: 9, w: 0.5, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const per = 1.2, XD = -10, RS = [8.5, 15.5, 22.5], SP = 0.66, RT = CYC - this.W - this.D, work = e < 0, st = r >= 0 ? 1 - eio3(pr(r, 0, RT)) : work ? 0 : eio3(pr(e, 0.04, 0.44)), q = clamp(DQ(this, e, 0.46, 0.22));
    for (let k = 0; k < 3; k++) {
      const u = md((work ? e : 0) / per + k / 3, 1), R = mix(6 + 19 * u, RS[k], st), a = mix(Math.sin(PI * u), 1, st);
      if (a > 0.02) alpha(c, clamp(a), () => Rng(c, XD, 0, R, G(c, q), LW, -SP, SP));
    }
    dot(c, XD, 0, DR * (1 + (work ? 0.08 * pulse(md(e, per / 3)) : 0)));
  } }
};
