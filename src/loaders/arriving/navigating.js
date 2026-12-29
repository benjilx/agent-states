// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { navigating } from '../../states/arriving.js';
add('arriving', 'navigating', navigating);
export { draw, Player, AgentState } from '../../core.js';
