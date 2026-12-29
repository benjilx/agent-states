// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { sending } from '../../states/agents-a.js';
add('agents', 'sending', sending);
export { draw, AgentState } from '../../core.js';
