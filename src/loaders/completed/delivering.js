// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { delivering } from '../../states/completed.js';
add('completed', 'delivering', delivering);
export { draw, Player, AgentState } from '../../core.js';
