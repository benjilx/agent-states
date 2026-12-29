// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
// Every set, in order, with the two colors it was first drawn in.
import a from './states/agents-a.js';
import b from './states/agents-b.js';
import completed from './states/completed.js';
import searching from './states/searching.js';
import thinking from './states/thinking.js';
import planning from './states/planning.js';
import writing from './states/writing.js';
import building from './states/building.js';
import fixing from './states/fixing.js';
import syncing from './states/syncing.js';
import saving from './states/saving.js';
import cleaning from './states/cleaning.js';
import connecting from './states/connecting.js';
import securing from './states/securing.js';
import sending from './states/sending.js';
import waiting from './states/waiting.js';
import delegating from './states/delegating.js';
import meeting from './states/meeting.js';
import booking from './states/booking.js';
import paying from './states/paying.js';
import ordered from './states/ordered.js';
import arriving from './states/arriving.js';
import photos from './states/photos.js';

export const SETS = {
  agents: { color: '#ffffff', background: '#1b1b1e', states: { ...a, ...b } },
  completed: { color: '#ffffff', background: '#0a5836', states: completed },
  searching: { color: '#17130a', background: '#fdc21a', states: searching },
  thinking: { color: '#1a1610', background: '#efe6d2', states: thinking },
  planning: { color: '#ffffff', background: '#b68421', states: planning },
  writing: { color: '#26150a', background: '#f8d4ba', states: writing },
  building: { color: '#ffffff', background: '#095962', states: building },
  fixing: { color: '#ffffff', background: '#11225f', states: fixing },
  syncing: { color: '#ffffff', background: '#381b82', states: syncing },
  saving: { color: '#ffffff', background: '#5a0f27', states: saving },
  cleaning: { color: '#0b1a13', background: '#b6ead1', states: cleaning },
  connecting: { color: '#0c1722', background: '#b0d9f8', states: connecting },
  securing: { color: '#ffffff', background: '#273343', states: securing },
  sending: { color: '#ffffff', background: '#9c1b2c', states: sending },
  waiting: { color: '#ffffff', background: '#cf4a0a', states: waiting },
  delegating: { color: '#ffffff', background: '#0a1034', states: delegating },
  meeting: { color: '#061a04', background: '#62df47', states: meeting },
  booking: { color: '#ffffff', background: '#603719', states: booking },
  paying: { color: '#111214', background: '#ffffff', states: paying },
  ordered: { color: '#ffffff', background: '#0f9fae', states: ordered },
  arriving: { color: '#141c06', background: '#d0e985', states: arriving },
  photos: { color: '#ffffff', background: '#e06c45', states: photos },
};
