// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { landing } from '../../states/arriving.js';
add('arriving', 'landing', landing);
export { draw, Player, AgentState } from '../../core.js';
