// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { bookmarking } from '../../states/saving.js';
add('saving', 'bookmarking', bookmarking);
export { draw, Player, AgentState } from '../../core.js';
