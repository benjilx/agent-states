// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { deciding } from '../../states/thinking.js';
add('thinking', 'deciding', deciding);
export { draw, Player, AgentState } from '../../core.js';
