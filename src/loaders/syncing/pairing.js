// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { pairing } from '../../states/syncing.js';
add('syncing', 'pairing', pairing);
export { draw, Player, AgentState } from '../../core.js';
