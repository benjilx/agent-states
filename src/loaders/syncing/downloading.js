// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { downloading } from '../../states/syncing.js';
add('syncing', 'downloading', downloading);
export { draw, Player, AgentState } from '../../core.js';
