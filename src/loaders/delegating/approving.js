// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { approving } from '../../states/delegating.js';
add('delegating', 'approving', approving);
export { draw, AgentState } from '../../core.js';
