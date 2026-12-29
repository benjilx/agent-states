// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { guarding } from '../../states/securing.js';
add('securing', 'guarding', guarding);
export { draw, AgentState } from '../../core.js';
