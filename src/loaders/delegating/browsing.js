// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { browsing } from '../../states/delegating.js';
add('delegating', 'browsing', browsing);
export { draw, Player, AgentState } from '../../core.js';
