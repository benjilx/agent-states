// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { restarting } from '../../states/fixing.js';
add('fixing', 'restarting', restarting);
export { draw, Player, AgentState } from '../../core.js';
