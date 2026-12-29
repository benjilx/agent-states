// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { landing } from '../../states/arriving.js';
add('arriving', 'landing', landing);
export { draw, Player, AgentState } from '../../core.js';
