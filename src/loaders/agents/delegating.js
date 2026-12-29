// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { delegating } from '../../states/agents-b.js';
add('agents', 'delegating', delegating);
export { draw, Player, AgentState } from '../../core.js';
