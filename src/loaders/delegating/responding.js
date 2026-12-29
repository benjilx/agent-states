// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { responding } from '../../states/delegating.js';
add('delegating', 'responding', responding);
export { draw, Player, AgentState } from '../../core.js';
