// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { installing } from '../../states/building.js';
add('building', 'installing', installing);
export { draw, Player, AgentState } from '../../core.js';
