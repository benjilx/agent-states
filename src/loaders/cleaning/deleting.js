// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { deleting } from '../../states/cleaning.js';
add('cleaning', 'deleting', deleting);
export { draw, Player, AgentState } from '../../core.js';
