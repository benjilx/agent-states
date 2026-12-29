// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { drafting } from '../../states/thinking.js';
add('thinking', 'drafting', drafting);
export { draw, Player, AgentState } from '../../core.js';
