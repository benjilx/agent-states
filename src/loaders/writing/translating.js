// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { translating } from '../../states/writing.js';
add('writing', 'translating', translating);
export { draw, Player, AgentState } from '../../core.js';
