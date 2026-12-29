// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
import { add } from '../../core.js';
import { splitting } from '../../states/paying.js';
add('paying', 'splitting', splitting);
export { draw, Player, AgentState } from '../../core.js';
