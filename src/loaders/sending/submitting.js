// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { submitting } from '../../states/sending.js';
add('sending', 'submitting', submitting);
export { draw, Player, AgentState } from '../../core.js';
