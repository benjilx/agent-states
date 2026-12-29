// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { downloading } from '../../states/syncing.js';
add('syncing', 'downloading', downloading);
export { draw, AgentState } from '../../core.js';
