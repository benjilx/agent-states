// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { locking } from '../../states/securing.js';
add('securing', 'locking', locking);
export { draw, Player, AgentState } from '../../core.js';
