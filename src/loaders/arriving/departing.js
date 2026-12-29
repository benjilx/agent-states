// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { departing } from '../../states/arriving.js';
add('arriving', 'departing', departing);
export { draw, Player, AgentState } from '../../core.js';
