// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { escalating } from '../../states/agents-b.js';
add('agents', 'escalating', escalating);
export { draw, Player, AgentState } from '../../core.js';
