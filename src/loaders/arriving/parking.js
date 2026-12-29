// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { parking } from '../../states/arriving.js';
add('arriving', 'parking', parking);
export { draw, Player, AgentState } from '../../core.js';
