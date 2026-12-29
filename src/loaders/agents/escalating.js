// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { escalating } from '../../states/agents-b.js';
add('agents', 'escalating', escalating);
export { draw, Player, AgentState } from '../../core.js';
