// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { posting } from '../../states/sending.js';
add('sending', 'posting', posting);
export { draw, Player, AgentState } from '../../core.js';
