// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { ringing } from '../../states/waiting.js';
add('waiting', 'ringing', ringing);
export { draw, Player, AgentState } from '../../core.js';
