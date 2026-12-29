// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { adding } from '../../states/ordered.js';
add('ordered', 'adding', adding);
export { draw, Player, AgentState } from '../../core.js';
