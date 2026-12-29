import test from 'node:test';
import assert from 'node:assert/strict';
import { states, sets, draw } from '../src/index.js';

globalThis.Path2D ||= class {};
// a stand-in canvas that refuses anything that isn't a real number
const fake = () => { const at = { globalAlpha: 1 }, grad = { addColorStop() {} }; let depth = 0; return new Proxy({}, {
  get: (_, k) => k === 'depth' ? depth : k in at ? at[k] : k === 'measureText' ? s => ({ width: s.length * 12 }) : /Gradient/.test(String(k)) ? () => grad
    : (...a) => { if (k === 'save') depth++; if (k === 'restore') depth--; for (const v of a) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${String(k)} got ${v}`); },
  set: (_, k, v) => { if (typeof v === 'number') assert.ok(Number.isFinite(v)); at[k] = v; return true; } }); };

test('101 states, every id once', () => {
  assert.equal(states.length, 101);
  assert.equal(new Set(states.map(s => s.id)).size, 101);
  assert.equal(Object.keys(sets).length, 21);
});
for (const s of states) test(s.id, () => {
  for (const mode of ['working', 'done', 'cycle']) for (let t = 0; t < 7; t += .04) {
    const c = fake(); draw(c, s.id, t, { mode, color: [255, 255, 255], background: [27, 27, 30] }); assert.equal(c.depth, 0, 'save and restore match');
  }
});
test('an unknown name says so', () => assert.throws(() => draw(fake(), 'nope', 0), /no state called "nope"/));
