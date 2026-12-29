// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
// All 156. For one at a time, see src/loaders.
import { add, draw, Player, AgentState } from './core.js';
import { SETS } from './sets.js';

export const states = [];
for (const [set, { states: list }] of Object.entries(SETS)) for (const [name, o] of Object.entries(list)) {
  add(set, name, o); states.push({ id: `${set}/${name}`, set, name, working: o.a, done: o.b || null, keep: o.keep ?? o.a.length });
}
export { SETS as sets, draw, Player, AgentState };
