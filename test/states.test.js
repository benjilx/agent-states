import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';
import { states, sets, draw } from '../src/index.js';

globalThis.Path2D ||= class {};
// a stand-in canvas that refuses anything that isn't a real number
const fake = () => { const at = { globalAlpha: 1 }, grad = { addColorStop() {} }; let depth = 0; return new Proxy({}, {
  get: (_, k) => k === 'depth' ? depth : k in at ? at[k] : k === 'measureText' ? s => ({ width: s.length * 12 }) : /Gradient/.test(String(k)) ? () => grad
    : (...a) => { if (k === 'save') depth++; if (k === 'restore') depth--; for (const v of a) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${String(k)} got ${v}`); },
  set: (_, k, v) => { if (typeof v === 'number') assert.ok(Number.isFinite(v)); at[k] = v; return true; } }); };

test('156 states, every id once', () => {
  assert.equal(states.length, 156);
  assert.equal(new Set(states.map(s => s.id)).size, 156);
  assert.equal(Object.keys(sets).length, 22);
});
for (const s of states) test(s.id, () => {
  for (const mode of ['working', 'done', 'cycle']) for (let t = 0; t < 7; t += .04) {
    const c = fake(); draw(c, s.id, t, { mode, color: [255, 255, 255], background: [27, 27, 30] }); assert.equal(c.depth, 0, 'save and restore match');
  }
});
test('a short name picks one with an ending', () => {
  const twice = states.filter((s, i) => states.findIndex(q => q.name === s.name) !== i).map(s => s.name);
  for (const n of twice) { const c = fake(); assert.equal(draw(c, n, 5, { mode: 'done', color: [255, 255, 255], background: [27, 27, 30] }).done, true, n); }
});
test('an unknown name says so', () => assert.throws(() => draw(fake(), 'nope', 0), /no state called "nope"/));
for (const s of states) test(`${s.id} by itself`, async () => {
  const has = f => access(new URL(`../${f}`, import.meta.url));
  await Promise.all([has(`dist/loaders/${s.id}.js`), has(`previews/${s.id}.webp`), has(`transparent/${s.id}-white.webp`), has(`transparent/${s.id}-black.webp`)]);
  const one = await import(`agent-states/${s.id}`); one.draw(fake(), s.id, 1, { color: [255, 255, 255], background: [27, 27, 30] });
  const code = await readFile(new URL(`../dist/loaders/${s.id}.js`, import.meta.url), 'utf8'), box = createContext({}); runInContext(code, box);
  assert.deepEqual([...runInContext(`[...globalThis[Symbol.for('agent-states')].all.keys()]`, box)], [s.id, s.name], 'only this one is inside');
});
test('nothing extra in the folders', async () => {
  for (const [f, n] of [['dist/loaders', 1], ['src/loaders', 1], ['transparent', 2]]) assert.equal((await readdir(new URL(`../${f}`, import.meta.url), { recursive: true })).filter(x => /\.\w+$/.test(x)).length, 156 * n, f);
});
