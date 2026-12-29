// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { editing } from '../../states/writing.js';
add('writing', 'editing', editing);
export { draw, Player, AgentState } from '../../core.js';
