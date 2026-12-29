<p align="center"><img src="previews/agent-states.webp" width="600" alt="Agent icons at work: searching, thinking, building, sending, and more, each one finishing and starting over"></p>

# Agent States

101 animated icons for what an AI agent is doing. Each one works, then finishes: Sending becomes Sent, Encrypting becomes Encrypted.

One dot does the work in all of them. No dependencies, no images, 26 KB zipped.

Open `index.html` to see all 101. Click one to copy it.

## Use it

```html
<script src="agent-states.js"></script>

<agent-state name="matching" label></agent-state>
```

Get `agent-states.js` from [`dist`](dist/agent-states.js), or install from GitHub:

```sh
npm install benjilx/agent-states
```

```js
import 'agent-states';
```

It takes its color from your text and its background from whatever is behind it, in light and dark.

| Attribute | What it does |
|---|---|
| `name` | Which one: `matching`, or `searching/matching` where two sets share a name |
| `label` | Shows the word next to it |
| `done` | Plays the ending. Remove it to go back to work |
| `size` | In pixels. 32 if you leave it out |
| `cycle` | Works, finishes, and starts over, for demos |
| `color`, `background` | Set them by hand |

When your agent finishes:

```js
document.querySelector('agent-state').finish();
```

`finish()` ends within a second and sends a `done` event. `restart()` goes back to work. If you change your theme by hand, call `refresh()`.

## On your own canvas

```js
import { draw } from 'agent-states';

draw(ctx, 'sending/sharing', seconds, { size: 64, color: '#fff', background: '#1b1b1e' });
```

`mode` can be `working`, `done`, or `cycle`. The background matters: some shapes cut into others with it.

## All 101

| Set | Icons |
|---|---|
| agents | `price-checking`, `calculating`, `listening`, `navigating`, `escalating`, `scheduled`, `creating-new-session`, `queued`, `pairing`, `offline` |
| completed | `sending`, `paying`, `signing`, `saving`, `delivering` |
| searching | `matching`, `locating`, `filtering` |
| thinking | `deciding`, `brainstorming` |
| planning | `ranking`, `budgeting`, `assigning`, `calculating`, `scoping` |
| writing | `reviewing`, `rewriting`, `editing`, `formatting`, `publishing` |
| building | `bundling`, `installing` |
| fixing | `diagnosing`, `debugging`, `restarting`, `retrying`, `restoring` |
| syncing | `pairing`, `merging`, `downloading`, `uploading`, `updating` |
| saving | `copying`, `pasting`, `capturing`, `bookmarking`, `archiving`, `syncing` |
| cleaning | `sorting`, `removing`, `deleting`, `trimming`, `emptying` |
| connecting | `dialing`, `joining`, `docking`, `signing-in`, `tuning`, `bridging` |
| securing | `locking`, `encrypting`, `blocking`, `patching`, `sealing`, `guarding` |
| sending | `texting`, `sharing`, `forwarding`, `submitting`, `posting`, `broadcasting` |
| waiting | `ringing`, `on-hold`, `queueing`, `typing`, `charging` |
| delegating | `browsing`, `asking`, `approving`, `reporting`, `responding` |
| booking | `holding`, `scheduling`, `confirming`, `upgrading` |
| paying | `depositing`, `withdrawing`, `verifying` |
| ordered | `packing`, `shipping`, `returning`, `reordering` |
| arriving | `navigating`, `rerouting`, `requesting`, `landing`, `parking` |
| photos | `focusing`, `cropping`, `exporting`, `enhancing` |

The ten in `agents` only loop. The rest have an ending.

They stop when they're off screen, and hold still for people who ask for less motion.

## License

[GPL-3.0](LICENSE). Copyright (c) 2026 Ben Gordon (Benji).

You can use it for anything, paid work included. If you ship it to people inside your product, that product has to be open source under GPL-3.0 too, with this copyright kept.

**Closed product?** [Message me on X](https://x.com/benjix) for a commercial license.

Made by [Benji](https://x.com/benjix).
