// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { presenting } from '../../states/meeting.js';
add('meeting', 'presenting', presenting);
export { draw, Player, AgentState } from '../../core.js';
