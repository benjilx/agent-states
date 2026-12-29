// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { texting } from '../../states/sending.js';
add('sending', 'texting', texting);
export { draw, Player, AgentState } from '../../core.js';
