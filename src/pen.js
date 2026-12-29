// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
// The two colors every icon is drawn with. Everything in between is a step from the background to the ink,
// so one pair recolors a whole icon. Call use() right before you draw.
export let INKC = '#fff';              // the ink: the dot, and anything finished
export let INK3 = [255, 255, 255];
export let BGC = 'rgb(27,27,30)';      // the background: used where one shape cuts into another
export let CARD3 = [27, 27, 30];
let mid = 128;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, p) => a + (b - a) * p;
export const rgb = (a, o = 1) => `rgba(${a.map(v => Math.round(v)).join(',')},${o})`;
// a step from the background (27) to the ink (255)
const step = v => CARD3.map((q, k) => mix(q, INK3[k], clamp((v - 27) / 228)));
export const C = v => rgb(step(v));
// a line: 0 while it works, 1 when it's done
export const G = (c, k) => C(mix(mid, 255, k));

const lum = c => c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
let last = ''; const mids = new Map();
export function use(ink, background) {
  const key = ink + '|' + background; if (key === last) return; last = key;
  INK3 = ink; CARD3 = background; INKC = rgb(ink); BGC = rgb(background);
  // working lines are as quiet as they can be and still read: at least 3 to 1 on any background
  if (!mids.has(key)) { let v = 128; while (v < 235 && contrast(step(v), CARD3) < 3) v += 4; mids.set(key, v); }
  mid = mids.get(key);
}
