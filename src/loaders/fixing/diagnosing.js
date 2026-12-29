// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { diagnosing } from '../../states/fixing.js';
add('fixing', 'diagnosing', diagnosing);
export { draw, Player, AgentState } from '../../core.js';
