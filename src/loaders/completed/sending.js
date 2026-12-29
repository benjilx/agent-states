// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { sending } from '../../states/completed.js';
add('completed', 'sending', sending);
export { draw, Player, AgentState } from '../../core.js';
