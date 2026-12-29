// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { use } from './pen.js';
import { SETS } from './sets.js';
export { SETS as sets };

const CYC = 6, BOX = 68, mod = (a, n) => ((a % n) + n) % n;

// ---- every state, by id ("searching/matching") and by its own name ("matching")
export const states = [];
const ALL = new Map();
for (const [set, { states: list }] of Object.entries(SETS)) for (const [name, o] of Object.entries(list)) {
  const id = `${set}/${name}`; ALL.set(id, o); if (!ALL.has(name)) ALL.set(name, o);
  states.push({ id, set, name, working: o.a, done: o.b || null });
}
const find = id => { const o = ALL.get(String(id)); if (!o) throw new Error(`agent-states: there is no state called "${id}"`); return o; };

// ---- any CSS color to [r, g, b]
const seen = new Map(); let px;
function color(c) {
  if (Array.isArray(c)) return c;
  if (!seen.has(c)) {
    px ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    px.clearRect(0, 0, 1, 1); px.fillStyle = '#000'; px.fillStyle = c; px.fillRect(0, 0, 1, 1);
    seen.set(c, [...px.getImageData(0, 0, 1, 1).data].slice(0, 3));
  }
  return seen.get(c);
}

/** Draws one frame, centered on 0,0 in a box `size` wide. e: seconds since it finished (below 0, still working). r: seconds since it started over, or -1. */
function paint(ctx, o, e, r, size, ink, background) {
  use(color(ink), color(background));
  const k = size / (o.box || BOX);
  ctx.save(); ctx.scale(k, k); ctx.lineCap = ctx.lineJoin = 'round';
  o.draw(ctx, o.loop ? mod(e, o.loop) : e, r);
  ctx.restore();
}

// where the working loop is, t seconds in. Always below 0, so it can finish from anywhere
const eio = p => p < .5 ? 4 * p * p * p : 1 - (2 - 2 * p) ** 3 / 2, NEAR = -1e-6;
function work(o, t) {
  if (o.span) { const [a, b] = o.span, e = t - o.W; return [Math.min(NEAR, e < b ? e : a + mod(e - a, b - a)), -2]; }
  const q = mod(t, o.W + (o.back || o.redo || o.fade || 0));
  if (q < o.W) return [Math.min(NEAR, q - o.W), -2];
  if (o.fade) { const p = (q - o.W) / o.fade * 2 - 1; return [p < 0 ? NEAR : -o.W, -2, Math.abs(p)]; }
  return o.back ? [Math.min(NEAR, -o.W * eio((q - o.W) / o.back)), -2] : [NEAR, q - o.W];
}

/** One frame on a canvas of your own, with your own clock.
 *  mode: 'working' loops, 'done' is `time` seconds after it finished, 'cycle' works, finishes, and starts over every 6 seconds. */
export function draw(ctx, id, time, { mode = 'working', size = 48, x = size / 2, y = size / 2, color: ink = '#fff', background = '#1b1b1e' } = {}) {
  const o = find(id); let e = time, r = -1, a = 1;
  if (!o.loop && mode === 'working') [e, r, a = 1] = work(o, time);
  if (!o.loop && mode === 'cycle') { e = mod(time, CYC) - o.W; if (e >= o.D) r = e - o.D; }
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); paint(ctx, o, e, r, size, ink, background); ctx.restore();
  return { done: !o.loop && e >= o.w && r < .2 };
}

// ---- <agent-state name="matching" size="32" label done cycle>
const inBrowser = typeof HTMLElement !== 'undefined';
const live = new Set(); let raf = 0;
const still = inBrowser && matchMedia('(prefers-reduced-motion: reduce)');
const watch = inBrowser && new IntersectionObserver(list => { for (const x of list) x.target._seen = x.isIntersecting; wake(); }, { rootMargin: '60px' });
function wake() { if (!raf && live.size) raf = requestAnimationFrame(tick); }
function tick(ms) { raf = 0; let more = false; for (const el of live) if (el._seen && el._frame(ms / 1000)) more = true; if (more) wake(); }
if (inBrowser) { still.addEventListener('change', wake); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { for (const el of live) el.refresh(); }); }

const CSS = `agent-state{display:inline-flex;align-items:center;gap:.5em;vertical-align:middle}
agent-state>canvas{display:block;flex:none}
agent-state .as-word{display:inline-flex;white-space:pre}
agent-state .as-end{display:inline-grid}
agent-state .as-end>span{grid-area:1/1;transition:opacity .2s,transform .34s cubic-bezier(.16,1,.3,1)}
agent-state .as-end>span+span,agent-state .as-done .as-end>span{opacity:0;transform:translateY(.3em)}
agent-state .as-done .as-end>span{transform:translateY(-.3em)}
agent-state .as-done .as-end>span+span{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){agent-state .as-end>span{transition:none}}`;

export const AgentState = inBrowser ? class AgentState extends HTMLElement {
  static observedAttributes = ['name', 'size', 'label', 'done', 'cycle', 'color', 'background'];
  connectedCallback() {
    if (!document.getElementById('agent-state-css')) document.head.append(Object.assign(document.createElement('style'), { id: 'agent-state-css', textContent: CSS }));
    this._cv ||= document.createElement('canvas'); this._cv.setAttribute('aria-hidden', 'true');
    this._t0 = performance.now() / 1000 - (+this.getAttribute('offset') || 0); this._end = this.hasAttribute('done') ? -1e9 : Infinity;
    this._build(); live.add(this); watch.observe(this); wake();
  }
  disconnectedCallback() { live.delete(this); watch.unobserve(this); }
  attributeChangedCallback(k, was, now) {
    if (!this._cv || was === now || !this.isConnected) return;
    if (k === 'done') { if (now === null) this._start(); else this._finish(); }
    else { if (k === 'name') { this._t0 = performance.now() / 1000; if (this._end !== Infinity) this._end = -1e9; } this._build(); }
    this._rest = false; wake();
  }
  /** Plays its ending, less than a second from now. The same as setting the `done` attribute. */
  finish() { this.setAttribute('done', ''); }
  /** Goes back to work. The same as removing `done`. */
  restart() { this.removeAttribute('done'); }
  /** Reads the text and background colors again. Call it after you change a theme by hand. */
  refresh() {
    const own = this.getAttribute('background'); this._ink = this.getAttribute('color') || getComputedStyle(this).color; this._bg = own;
    for (let n = this; n && !this._bg; n = n.parentElement || n.getRootNode().host) { const c = getComputedStyle(n).backgroundColor; if (c && !/^rgba\(.*, 0\)$|transparent/.test(c)) this._bg = c; }
    this._bg ||= '#fff'; this._rest = false; wake();
  }
  _start() { this._t0 = performance.now() / 1000; this._end = Infinity; }
  _finish() {
    const o = this._o, t = performance.now() / 1000; if (o.loop) { this._end = -1e9; return; }
    let e = work(o, t - this._t0)[0]; if (o.beat) e = -mod(-e, o.beat);
    const d = Math.min(-e, .8); this._from = { e, t, d }; this._end = t + d;   // whatever is left of the beat, in .8 seconds at most
  }
  _build() {
    const o = this._o = find(this.getAttribute('name') || states[0].id), s = this._size = +this.getAttribute('size') || 32, d = Math.min(3, devicePixelRatio || 1), cv = this._cv;
    cv.width = cv.height = Math.round(s * d); cv.style.width = cv.style.height = s + 'px'; this._x = cv.getContext('2d');
    this.setAttribute('role', 'img'); this.replaceChildren(cv); this._word = null; this._isDone = null;
    if (this.hasAttribute('label')) {
      const w = this._word = document.createElement('span'), span = t => Object.assign(document.createElement('span'), { textContent: t }), k = o.loop ? o.a.length : o.keep;
      w.className = 'as-word'; w.setAttribute('aria-hidden', 'true'); w.append(span(o.a.slice(0, k)));
      if (!o.loop) { const end = document.createElement('span'); end.className = 'as-end'; end.append(span(o.a.slice(k)), span(o.b.slice(k))); w.append(end); }
      this.append(w);
    }
    this.refresh();
  }
  _say(done) { if (done === this._isDone) return; this._isDone = done; const o = this._o; this.setAttribute('aria-label', done ? o.b : o.a); if (this._word) this._word.classList.toggle('as-done', done); this.dispatchEvent(new CustomEvent(done ? 'done' : 'working')); }
  _frame(t) {
    if (this._rest) return false;
    const o = this._o, x = this._x, cv = this._cv; let e, r = -1, a = 1, rest = false;
    if (o.loop) e = still.matches ? (rest = true, o.still || 1) : t - this._t0;
    else if (this.hasAttribute('cycle') && !still.matches) { e = mod(t - this._t0, CYC) - o.W; if (e >= o.D) r = e - o.D; }
    else if (t < this._end) { if (this._end === Infinity) [e, r, a = 1] = work(o, t - this._t0); else { const f = this._from; e = Math.min(NEAR, f.e * (1 - (t - f.t) / f.d)); r = -2; } if (still.matches) { rest = true; e = -o.W * .4; r = -1; } }
    else { e = Math.min(30, t - this._end); if (e > 5 || still.matches) { e = 30; rest = true; } }
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.globalAlpha = a; x.translate(cv.width / 2, cv.height / 2);
    paint(x, o, e, r, cv.width, this._ink, this._bg);
    this._say(!o.loop && e >= o.w && r < .2); this._rest = rest; return !rest;
  }
} : null;
if (inBrowser && !customElements.get('agent-state')) customElements.define('agent-state', AgentState);
