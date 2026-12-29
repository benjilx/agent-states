// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { asking } from '../../states/delegating.js';
add('delegating', 'asking', asking);
export { draw, Player, AgentState } from '../../core.js';
