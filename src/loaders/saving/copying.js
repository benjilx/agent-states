// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { copying } from '../../states/saving.js';
add('saving', 'copying', copying);
export { draw, AgentState } from '../../core.js';
