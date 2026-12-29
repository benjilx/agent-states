// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { researching } from '../../states/delegating.js';
add('delegating', 'researching', researching);
export { draw, Player, AgentState } from '../../core.js';
