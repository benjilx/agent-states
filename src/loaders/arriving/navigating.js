// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { navigating } from '../../states/arriving.js';
add('arriving', 'navigating', navigating);
export { draw, AgentState } from '../../core.js';
