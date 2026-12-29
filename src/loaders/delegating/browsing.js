// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { browsing } from '../../states/delegating.js';
add('delegating', 'browsing', browsing);
export { draw, Player, AgentState } from '../../core.js';
