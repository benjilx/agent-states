// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { translating } from '../../states/writing.js';
add('writing', 'translating', translating);
export { draw, Player, AgentState } from '../../core.js';
