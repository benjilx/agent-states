// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { queueing } from '../../states/waiting.js';
add('waiting', 'queueing', queueing);
export { draw, Player, AgentState } from '../../core.js';
