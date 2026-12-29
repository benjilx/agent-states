// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { joining } from '../../states/connecting.js';
add('connecting', 'joining', joining);
export { draw, Player, AgentState } from '../../core.js';
