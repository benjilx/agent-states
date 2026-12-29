// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { dialing } from '../../states/connecting.js';
add('connecting', 'dialing', dialing);
export { draw, Player, AgentState } from '../../core.js';
