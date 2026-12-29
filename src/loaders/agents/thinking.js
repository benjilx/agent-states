// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { thinking } from '../../states/agents-a.js';
add('agents', 'thinking', thinking);
export { draw, Player, AgentState } from '../../core.js';
