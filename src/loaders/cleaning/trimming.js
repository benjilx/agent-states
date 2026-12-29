// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { trimming } from '../../states/cleaning.js';
add('cleaning', 'trimming', trimming);
export { draw, Player, AgentState } from '../../core.js';
