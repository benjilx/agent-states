// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { priceChecking } from '../../states/agents-a.js';
add('agents', 'price-checking', priceChecking);
export { draw, Player, AgentState } from '../../core.js';
