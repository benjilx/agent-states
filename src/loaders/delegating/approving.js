// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { approving } from '../../states/delegating.js';
add('delegating', 'approving', approving);
export { draw, Player, AgentState } from '../../core.js';
