// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { tuning } from '../../states/connecting.js';
add('connecting', 'tuning', tuning);
export { draw, Player, AgentState } from '../../core.js';
