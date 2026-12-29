// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { G } from "../pen.js";
import { CYC, DQ, DR, LW, Lseg, PI, alpha, clamp, dot, eio3, kick, line, md, mix, outE, pr, seg2, sst } from "../shared.js";
const ngonR = (th, n, a, cr, n0) => {
  const f = md(th - n0 + PI / n, 2 * PI / n) - PI / n;
  if (Math.abs(a * Math.tan(f)) <= (a - cr) * Math.tan(PI / n)) return a / Math.cos(f);
  const d = (a - cr) / Math.cos(PI / n), dl = PI / n - Math.abs(f), sn = d * Math.sin(dl);
  return d * Math.cos(dl) + Math.sqrt(Math.max(0, cr * cr - sn * sn));
};
export default {
  "depositing": { beat: 1.2, a: "Depositing", b: "Deposited", keep: 7, w: 0.78, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const per = 1.2, HW = 11, Y0 = 15.5, ST = 6.5, work = e < 0, v = work ? md(e, per) : e, q = clamp(DQ(this, e, 0.76, 0.22)), col = G(c, q);
    let sum = 0;
    for (let k = 0; k < 4; k++) {
      const s = k === 0 ? 1 : r >= 0 ? 1 - sst(pr(r, 0.05 * (3 - k), 0.26)) : work ? k === 3 ? 0 : outE(pr(v, 0.12 + 0.34 * (k - 1), 0.22)) * (1 - sst(pr(v, 0.92 + 0.06 * (2 - k), 0.18))) : outE(pr(e, 0.06 + 0.24 * (k - 1), 0.22));
      if (k) sum += s;
      if (s > 0.03) alpha(c, clamp(s), () => Lseg(c, -HW - 12 * (1 - s), Y0 - ST * k, HW - 12 * (1 - s), Y0 - ST * k, col));
    }
    dot(c, 0, Y0 - ST * sum - LW / 2 - DR, DR);
  } },
  "withdrawing": { beat: 1.2, a: "Withdrawing", b: "Withdrawn", keep: 8, w: 0.58, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const per = 1.2, YS = -11.5, BW = 25, BH = 19, work = e < 0, v = work ? md(e, per) : e, q = clamp(DQ(this, e, 0.56, 0.22)), col = G(c, q);
    const k = r >= 0 ? 1 : work ? seg2(pr(v, 0.05, 0.5)) : mix(pr(e, 0.04, 0.5), outE(pr(e, 0.04, 0.5)), 0.6), d = r >= 0 ? pr(r, 0, 0.4) : work ? pr(v, 0.74, 0.4) : 0, top = YS + 3.1 - (1 - k) * (BH + 4) + 13 * d * d;
    Lseg(c, -18, YS, 18, YS, col);
    if (k > 0.01 && d < 0.98) alpha(c, 1 - d, () => {
      c.save();
      c.beginPath();
      c.rect(-30, YS + LW / 2 + 0.9, 60, 60);
      c.clip();
      c.beginPath();
      c.roundRect(-BW / 2, top, BW, BH, 4.6);
      line(c, G(c, mix(0, 1, q)));
      dot(c, 0, top + BH / 2, DR * (1 + (work || r >= 0 ? 0 : 0.14 * kick(e - 0.52, 9, 22))));
      c.restore();
    });
  } },
  "verifying": { a: "Verifying", b: "Verified", keep: 5, w: 0.56, W: 3.6, D: 1.9, draw(c, e, r = -1) {
    const RC = 12.5, per = 1.2, RT = CYC - this.W - this.D, om = 2 * PI / 3 / per, WK = 0.36, TF = 0.62, DL = PI / 3, work = e < 0, q = clamp(DQ(this, e, 0.54, 0.22));
    const pd = clamp(e / TF), pr_ = r >= 0 ? clamp(r / RT) : 0, v1 = om * RT / DL, v0 = om * TF / DL;
    const wT = r >= 0 ? mix(1, WK, sst(pr_)) : work ? WK : mix(WK, 1, eio3(pd));
    const th = r >= 0 ? DL + DL * (3 * pr_ * pr_ - 2 * pr_ * pr_ * pr_ + v1 * (pr_ * pr_ * pr_ - pr_ * pr_)) : work ? om * (e + this.W) : DL * (3 * pd * pd - 2 * pd * pd * pd + v0 * (pd * pd * pd - 2 * pd * pd + pd)), nT = -PI / 2 - DL;
    c.save();
    c.translate(0, -1.7 * wT);
    c.rotate(th);
    c.beginPath();
    for (let k = 0; k <= 180; k++) {
      const t = k * PI / 90, rad = (1 - wT) * RC + wT * ngonR(t, 3, 8.6, 2.8, nT);
      k ? c.lineTo(rad * Math.cos(t), rad * Math.sin(t)) : c.moveTo(rad * Math.cos(t), rad * Math.sin(t));
    }
    c.closePath();
    c.lineJoin = "round";
    line(c, G(c, q));
    c.restore();
    dot(c, 0, -1.7 * wT, DR);
  } }
};
