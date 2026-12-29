<p align="center"><img src="previews/agent-states.webp" width="600" alt="Agent icons at work: searching, thinking, building, sending, and more, each one finishing and starting over"></p>

# Agent States

156 animated icons for what an AI agent is doing. Each one works, then finishes: Sending becomes Sent, Encrypting becomes Encrypted.

Works on the web and in iPhone apps. No dependencies. 38 KB zipped for all of them, or about 4 KB for one.

[Web](#web) · [React and Vue](#react-and-vue) · [iPhone and iPad](#iphone-and-ipad) · [Android and other apps](#android-and-other-apps) · [Pictures](#pictures) · [All 156](#all-156)

## Web

Download [`agent-states.js`](dist/agent-states.js) and add two lines:

```html
<script src="agent-states.js"></script>

<agent-state name="searching/matching" label></agent-state>
```

Or install it from GitHub:

```sh
npm install benjilx/agent-states
```

```js
import 'agent-states';
```

**Only need one?** Every icon has its own file. Click it in [the list](#all-156), or import it by name. Add as many as you like.

```js
import 'agent-states/searching/matching';
```

When your agent finishes:

```js
document.querySelector('agent-state').finish();
```

It plays the ending and sends a `done` event, all in a second or two. `restart()` goes back to work.

| Attribute | What it does |
|---|---|
| `name` | Which one: `matching`, or `searching/matching` where two sets share a name |
| `label` | Shows the word next to it |
| `done` | Plays the ending. Remove it to go back to work |
| `size` | In pixels. 32 if you leave it out |
| `cycle` | Works, finishes, and starts over, for demos |
| `color`, `background` | Set them by hand |

It has no background of its own. It takes its color from your text and sits on whatever is behind it, in light and dark. If you change your theme by hand, call `refresh()`.

## React and Vue

```jsx
import 'agent-states/searching/matching';

export const Status = ({ done }) => <agent-state name="searching/matching" label done={done} />;
```

In Next.js, put `'use client'` at the top of that file. For TypeScript, add `import type {} from 'agent-states/react'` once.

In Vue, use the same tag with `:done="done"`, and tell Vue it isn't a Vue component: `isCustomElement: tag => tag === 'agent-state'`.

## iPhone and iPad

In Xcode, choose File > Add Package Dependencies and paste `https://github.com/benjilx/agent-states`. For iOS 15 and later.

```swift
import AgentStates

AgentState("searching/matching", label: true, done: finished)
```

It's drawn natively, with no web view.

## Android and other apps

In Android, React Native, or Flutter, put the two web lines in a web view, or use a picture.

## Pictures

For slides, docs, and anywhere code won't run, every icon also comes as a moving picture with a transparent background, in white and in black. They're WebP files, under each icon in [the list](#all-156).

## Your own canvas

```js
import { Player } from 'agent-states';

const icon = new Player('searching/matching', seconds);

icon.draw(ctx, seconds, { size: 64, color: '#fff', background: '#1b1b1e' });   // every frame
icon.finish(seconds);
```

The background matters here: some shapes cut into others with it.

## All 156

Click one to get its code. **White** and **black** are moving pictures of it with no background. Its full name is the set and the name, like `searching/matching`.

### Agents

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/agents/thinking.js"><img src="previews/agents/thinking.webp" width="50" height="50" alt="Thinking"><br><sub>thinking</sub></a><br><sub><a href="transparent/agents/thinking-white.webp">white</a> · <a href="transparent/agents/thinking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/planning.js"><img src="previews/agents/planning.webp" width="50" height="50" alt="Planning"><br><sub>planning</sub></a><br><sub><a href="transparent/agents/planning-white.webp">white</a> · <a href="transparent/agents/planning-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/searching.js"><img src="previews/agents/searching.webp" width="50" height="50" alt="Searching"><br><sub>searching</sub></a><br><sub><a href="transparent/agents/searching-white.webp">white</a> · <a href="transparent/agents/searching-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/browsing.js"><img src="previews/agents/browsing.webp" width="50" height="50" alt="Browsing"><br><sub>browsing</sub></a><br><sub><a href="transparent/agents/browsing-white.webp">white</a> · <a href="transparent/agents/browsing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/price-checking.js"><img src="previews/agents/price-checking.webp" width="50" height="50" alt="Price checking"><br><sub>price-checking</sub></a><br><sub><a href="transparent/agents/price-checking-white.webp">white</a> · <a href="transparent/agents/price-checking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/comparing.js"><img src="previews/agents/comparing.webp" width="50" height="50" alt="Comparing"><br><sub>comparing</sub></a><br><sub><a href="transparent/agents/comparing-white.webp">white</a> · <a href="transparent/agents/comparing-black.webp">black</a></sub></td>
</tr>
<tr>
<td align="center" width="140"><a href="dist/loaders/agents/calculating.js"><img src="previews/agents/calculating.webp" width="50" height="50" alt="Calculating"><br><sub>calculating</sub></a><br><sub><a href="transparent/agents/calculating-white.webp">white</a> · <a href="transparent/agents/calculating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/reading.js"><img src="previews/agents/reading.webp" width="50" height="50" alt="Reading"><br><sub>reading</sub></a><br><sub><a href="transparent/agents/reading-white.webp">white</a> · <a href="transparent/agents/reading-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/writing.js"><img src="previews/agents/writing.webp" width="50" height="50" alt="Writing"><br><sub>writing</sub></a><br><sub><a href="transparent/agents/writing-white.webp">white</a> · <a href="transparent/agents/writing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/booking.js"><img src="previews/agents/booking.webp" width="50" height="50" alt="Booking"><br><sub>booking</sub></a><br><sub><a href="transparent/agents/booking-white.webp">white</a> · <a href="transparent/agents/booking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/on-hold.js"><img src="previews/agents/on-hold.webp" width="50" height="50" alt="On hold"><br><sub>on-hold</sub></a><br><sub><a href="transparent/agents/on-hold-white.webp">white</a> · <a href="transparent/agents/on-hold-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/sending.js"><img src="previews/agents/sending.webp" width="50" height="50" alt="Sending"><br><sub>sending</sub></a><br><sub><a href="transparent/agents/sending-white.webp">white</a> · <a href="transparent/agents/sending-black.webp">black</a></sub></td>
</tr>
<tr>
<td align="center" width="140"><a href="dist/loaders/agents/waiting.js"><img src="previews/agents/waiting.webp" width="50" height="50" alt="Waiting"><br><sub>waiting</sub></a><br><sub><a href="transparent/agents/waiting-white.webp">white</a> · <a href="transparent/agents/waiting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/listening.js"><img src="previews/agents/listening.webp" width="50" height="50" alt="Listening"><br><sub>listening</sub></a><br><sub><a href="transparent/agents/listening-white.webp">white</a> · <a href="transparent/agents/listening-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/filling-a-form.js"><img src="previews/agents/filling-a-form.webp" width="50" height="50" alt="Filling a form"><br><sub>filling-a-form</sub></a><br><sub><a href="transparent/agents/filling-a-form-white.webp">white</a> · <a href="transparent/agents/filling-a-form-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/coding.js"><img src="previews/agents/coding.webp" width="50" height="50" alt="Coding"><br><sub>coding</sub></a><br><sub><a href="transparent/agents/coding-white.webp">white</a> · <a href="transparent/agents/coding-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/uploading.js"><img src="previews/agents/uploading.webp" width="50" height="50" alt="Uploading"><br><sub>uploading</sub></a><br><sub><a href="transparent/agents/uploading-white.webp">white</a> · <a href="transparent/agents/uploading-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/summarizing.js"><img src="previews/agents/summarizing.webp" width="50" height="50" alt="Summarizing"><br><sub>summarizing</sub></a><br><sub><a href="transparent/agents/summarizing-white.webp">white</a> · <a href="transparent/agents/summarizing-black.webp">black</a></sub></td>
</tr>
<tr>
<td align="center" width="140"><a href="dist/loaders/agents/navigating.js"><img src="previews/agents/navigating.webp" width="50" height="50" alt="Navigating"><br><sub>navigating</sub></a><br><sub><a href="transparent/agents/navigating-white.webp">white</a> · <a href="transparent/agents/navigating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/checking.js"><img src="previews/agents/checking.webp" width="50" height="50" alt="Checking"><br><sub>checking</sub></a><br><sub><a href="transparent/agents/checking-white.webp">white</a> · <a href="transparent/agents/checking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/escalating.js"><img src="previews/agents/escalating.webp" width="50" height="50" alt="Escalating"><br><sub>escalating</sub></a><br><sub><a href="transparent/agents/escalating-white.webp">white</a> · <a href="transparent/agents/escalating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/scheduled.js"><img src="previews/agents/scheduled.webp" width="50" height="50" alt="Scheduled"><br><sub>scheduled</sub></a><br><sub><a href="transparent/agents/scheduled-white.webp">white</a> · <a href="transparent/agents/scheduled-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/creating-new-session.js"><img src="previews/agents/creating-new-session.webp" width="50" height="50" alt="Creating new session"><br><sub>creating-new-session</sub></a><br><sub><a href="transparent/agents/creating-new-session-white.webp">white</a> · <a href="transparent/agents/creating-new-session-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/reviewing.js"><img src="previews/agents/reviewing.webp" width="50" height="50" alt="Reviewing"><br><sub>reviewing</sub></a><br><sub><a href="transparent/agents/reviewing-white.webp">white</a> · <a href="transparent/agents/reviewing-black.webp">black</a></sub></td>
</tr>
<tr>
<td align="center" width="140"><a href="dist/loaders/agents/delegating.js"><img src="previews/agents/delegating.webp" width="50" height="50" alt="Delegating"><br><sub>delegating</sub></a><br><sub><a href="transparent/agents/delegating-white.webp">white</a> · <a href="transparent/agents/delegating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/queued.js"><img src="previews/agents/queued.webp" width="50" height="50" alt="Queued"><br><sub>queued</sub></a><br><sub><a href="transparent/agents/queued-white.webp">white</a> · <a href="transparent/agents/queued-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/pairing.js"><img src="previews/agents/pairing.webp" width="50" height="50" alt="Pairing"><br><sub>pairing</sub></a><br><sub><a href="transparent/agents/pairing-white.webp">white</a> · <a href="transparent/agents/pairing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/failed.js"><img src="previews/agents/failed.webp" width="50" height="50" alt="Failed"><br><sub>failed</sub></a><br><sub><a href="transparent/agents/failed-white.webp">white</a> · <a href="transparent/agents/failed-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/offline.js"><img src="previews/agents/offline.webp" width="50" height="50" alt="Offline"><br><sub>offline</sub></a><br><sub><a href="transparent/agents/offline-white.webp">white</a> · <a href="transparent/agents/offline-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/agents/done.js"><img src="previews/agents/done.webp" width="50" height="50" alt="Done"><br><sub>done</sub></a><br><sub><a href="transparent/agents/done-white.webp">white</a> · <a href="transparent/agents/done-black.webp">black</a></sub></td>
</tr>
</table>

### Completed

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/completed/sending.js"><img src="previews/completed/sending.webp" width="50" height="50" alt="Sending"><br><sub>sending</sub></a><br><sub><a href="transparent/completed/sending-white.webp">white</a> · <a href="transparent/completed/sending-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/completed/paying.js"><img src="previews/completed/paying.webp" width="50" height="50" alt="Paying"><br><sub>paying</sub></a><br><sub><a href="transparent/completed/paying-white.webp">white</a> · <a href="transparent/completed/paying-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/completed/booking.js"><img src="previews/completed/booking.webp" width="50" height="50" alt="Booking"><br><sub>booking</sub></a><br><sub><a href="transparent/completed/booking-white.webp">white</a> · <a href="transparent/completed/booking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/completed/signing.js"><img src="previews/completed/signing.webp" width="50" height="50" alt="Signing"><br><sub>signing</sub></a><br><sub><a href="transparent/completed/signing-white.webp">white</a> · <a href="transparent/completed/signing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/completed/saving.js"><img src="previews/completed/saving.webp" width="50" height="50" alt="Saving"><br><sub>saving</sub></a><br><sub><a href="transparent/completed/saving-white.webp">white</a> · <a href="transparent/completed/saving-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/completed/delivering.js"><img src="previews/completed/delivering.webp" width="50" height="50" alt="Delivering"><br><sub>delivering</sub></a><br><sub><a href="transparent/completed/delivering-white.webp">white</a> · <a href="transparent/completed/delivering-black.webp">black</a></sub></td>
</tr>
</table>

### Searching

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/searching/finding.js"><img src="previews/searching/finding.webp" width="50" height="50" alt="Finding"><br><sub>finding</sub></a><br><sub><a href="transparent/searching/finding-white.webp">white</a> · <a href="transparent/searching/finding-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/searching/scanning.js"><img src="previews/searching/scanning.webp" width="50" height="50" alt="Scanning"><br><sub>scanning</sub></a><br><sub><a href="transparent/searching/scanning-white.webp">white</a> · <a href="transparent/searching/scanning-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/searching/matching.js"><img src="previews/searching/matching.webp" width="50" height="50" alt="Matching"><br><sub>matching</sub></a><br><sub><a href="transparent/searching/matching-white.webp">white</a> · <a href="transparent/searching/matching-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/searching/locating.js"><img src="previews/searching/locating.webp" width="50" height="50" alt="Locating"><br><sub>locating</sub></a><br><sub><a href="transparent/searching/locating-white.webp">white</a> · <a href="transparent/searching/locating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/searching/filtering.js"><img src="previews/searching/filtering.webp" width="50" height="50" alt="Filtering"><br><sub>filtering</sub></a><br><sub><a href="transparent/searching/filtering-white.webp">white</a> · <a href="transparent/searching/filtering-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/searching/comparing.js"><img src="previews/searching/comparing.webp" width="50" height="50" alt="Comparing"><br><sub>comparing</sub></a><br><sub><a href="transparent/searching/comparing-white.webp">white</a> · <a href="transparent/searching/comparing-black.webp">black</a></sub></td>
</tr>
</table>

### Thinking

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/thinking/analyzing.js"><img src="previews/thinking/analyzing.webp" width="50" height="50" alt="Analyzing"><br><sub>analyzing</sub></a><br><sub><a href="transparent/thinking/analyzing-white.webp">white</a> · <a href="transparent/thinking/analyzing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/thinking/deciding.js"><img src="previews/thinking/deciding.webp" width="50" height="50" alt="Deciding"><br><sub>deciding</sub></a><br><sub><a href="transparent/thinking/deciding-white.webp">white</a> · <a href="transparent/thinking/deciding-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/thinking/drafting.js"><img src="previews/thinking/drafting.webp" width="50" height="50" alt="Drafting"><br><sub>drafting</sub></a><br><sub><a href="transparent/thinking/drafting-white.webp">white</a> · <a href="transparent/thinking/drafting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/thinking/solving.js"><img src="previews/thinking/solving.webp" width="50" height="50" alt="Solving"><br><sub>solving</sub></a><br><sub><a href="transparent/thinking/solving-white.webp">white</a> · <a href="transparent/thinking/solving-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/thinking/brainstorming.js"><img src="previews/thinking/brainstorming.webp" width="50" height="50" alt="Brainstorming"><br><sub>brainstorming</sub></a><br><sub><a href="transparent/thinking/brainstorming-white.webp">white</a> · <a href="transparent/thinking/brainstorming-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/thinking/summarizing.js"><img src="previews/thinking/summarizing.webp" width="50" height="50" alt="Summarizing"><br><sub>summarizing</sub></a><br><sub><a href="transparent/thinking/summarizing-white.webp">white</a> · <a href="transparent/thinking/summarizing-black.webp">black</a></sub></td>
</tr>
</table>

### Planning

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/planning/mapping.js"><img src="previews/planning/mapping.webp" width="50" height="50" alt="Mapping"><br><sub>mapping</sub></a><br><sub><a href="transparent/planning/mapping-white.webp">white</a> · <a href="transparent/planning/mapping-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/planning/ranking.js"><img src="previews/planning/ranking.webp" width="50" height="50" alt="Ranking"><br><sub>ranking</sub></a><br><sub><a href="transparent/planning/ranking-white.webp">white</a> · <a href="transparent/planning/ranking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/planning/budgeting.js"><img src="previews/planning/budgeting.webp" width="50" height="50" alt="Budgeting"><br><sub>budgeting</sub></a><br><sub><a href="transparent/planning/budgeting-white.webp">white</a> · <a href="transparent/planning/budgeting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/planning/assigning.js"><img src="previews/planning/assigning.webp" width="50" height="50" alt="Assigning"><br><sub>assigning</sub></a><br><sub><a href="transparent/planning/assigning-white.webp">white</a> · <a href="transparent/planning/assigning-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/planning/calculating.js"><img src="previews/planning/calculating.webp" width="50" height="50" alt="Calculating"><br><sub>calculating</sub></a><br><sub><a href="transparent/planning/calculating-white.webp">white</a> · <a href="transparent/planning/calculating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/planning/scoping.js"><img src="previews/planning/scoping.webp" width="50" height="50" alt="Scoping"><br><sub>scoping</sub></a><br><sub><a href="transparent/planning/scoping-white.webp">white</a> · <a href="transparent/planning/scoping-black.webp">black</a></sub></td>
</tr>
</table>

### Writing

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/writing/reviewing.js"><img src="previews/writing/reviewing.webp" width="50" height="50" alt="Reviewing"><br><sub>reviewing</sub></a><br><sub><a href="transparent/writing/reviewing-white.webp">white</a> · <a href="transparent/writing/reviewing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/writing/rewriting.js"><img src="previews/writing/rewriting.webp" width="50" height="50" alt="Rewriting"><br><sub>rewriting</sub></a><br><sub><a href="transparent/writing/rewriting-white.webp">white</a> · <a href="transparent/writing/rewriting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/writing/editing.js"><img src="previews/writing/editing.webp" width="50" height="50" alt="Editing"><br><sub>editing</sub></a><br><sub><a href="transparent/writing/editing-white.webp">white</a> · <a href="transparent/writing/editing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/writing/translating.js"><img src="previews/writing/translating.webp" width="50" height="50" alt="Translating"><br><sub>translating</sub></a><br><sub><a href="transparent/writing/translating-white.webp">white</a> · <a href="transparent/writing/translating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/writing/formatting.js"><img src="previews/writing/formatting.webp" width="50" height="50" alt="Formatting"><br><sub>formatting</sub></a><br><sub><a href="transparent/writing/formatting-white.webp">white</a> · <a href="transparent/writing/formatting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/writing/publishing.js"><img src="previews/writing/publishing.webp" width="50" height="50" alt="Publishing"><br><sub>publishing</sub></a><br><sub><a href="transparent/writing/publishing-white.webp">white</a> · <a href="transparent/writing/publishing-black.webp">black</a></sub></td>
</tr>
</table>

### Building

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/building/compiling.js"><img src="previews/building/compiling.webp" width="50" height="50" alt="Compiling"><br><sub>compiling</sub></a><br><sub><a href="transparent/building/compiling-white.webp">white</a> · <a href="transparent/building/compiling-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/building/bundling.js"><img src="previews/building/bundling.webp" width="50" height="50" alt="Bundling"><br><sub>bundling</sub></a><br><sub><a href="transparent/building/bundling-white.webp">white</a> · <a href="transparent/building/bundling-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/building/testing.js"><img src="previews/building/testing.webp" width="50" height="50" alt="Testing"><br><sub>testing</sub></a><br><sub><a href="transparent/building/testing-white.webp">white</a> · <a href="transparent/building/testing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/building/deploying.js"><img src="previews/building/deploying.webp" width="50" height="50" alt="Deploying"><br><sub>deploying</sub></a><br><sub><a href="transparent/building/deploying-white.webp">white</a> · <a href="transparent/building/deploying-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/building/installing.js"><img src="previews/building/installing.webp" width="50" height="50" alt="Installing"><br><sub>installing</sub></a><br><sub><a href="transparent/building/installing-white.webp">white</a> · <a href="transparent/building/installing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/building/publishing.js"><img src="previews/building/publishing.webp" width="50" height="50" alt="Publishing"><br><sub>publishing</sub></a><br><sub><a href="transparent/building/publishing-white.webp">white</a> · <a href="transparent/building/publishing-black.webp">black</a></sub></td>
</tr>
</table>

### Fixing

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/fixing/diagnosing.js"><img src="previews/fixing/diagnosing.webp" width="50" height="50" alt="Diagnosing"><br><sub>diagnosing</sub></a><br><sub><a href="transparent/fixing/diagnosing-white.webp">white</a> · <a href="transparent/fixing/diagnosing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/fixing/debugging.js"><img src="previews/fixing/debugging.webp" width="50" height="50" alt="Debugging"><br><sub>debugging</sub></a><br><sub><a href="transparent/fixing/debugging-white.webp">white</a> · <a href="transparent/fixing/debugging-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/fixing/repairing.js"><img src="previews/fixing/repairing.webp" width="50" height="50" alt="Repairing"><br><sub>repairing</sub></a><br><sub><a href="transparent/fixing/repairing-white.webp">white</a> · <a href="transparent/fixing/repairing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/fixing/restarting.js"><img src="previews/fixing/restarting.webp" width="50" height="50" alt="Restarting"><br><sub>restarting</sub></a><br><sub><a href="transparent/fixing/restarting-white.webp">white</a> · <a href="transparent/fixing/restarting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/fixing/retrying.js"><img src="previews/fixing/retrying.webp" width="50" height="50" alt="Retrying"><br><sub>retrying</sub></a><br><sub><a href="transparent/fixing/retrying-white.webp">white</a> · <a href="transparent/fixing/retrying-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/fixing/restoring.js"><img src="previews/fixing/restoring.webp" width="50" height="50" alt="Restoring"><br><sub>restoring</sub></a><br><sub><a href="transparent/fixing/restoring-white.webp">white</a> · <a href="transparent/fixing/restoring-black.webp">black</a></sub></td>
</tr>
</table>

### Syncing

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/syncing/pairing.js"><img src="previews/syncing/pairing.webp" width="50" height="50" alt="Pairing"><br><sub>pairing</sub></a><br><sub><a href="transparent/syncing/pairing-white.webp">white</a> · <a href="transparent/syncing/pairing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/syncing/merging.js"><img src="previews/syncing/merging.webp" width="50" height="50" alt="Merging"><br><sub>merging</sub></a><br><sub><a href="transparent/syncing/merging-white.webp">white</a> · <a href="transparent/syncing/merging-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/syncing/downloading.js"><img src="previews/syncing/downloading.webp" width="50" height="50" alt="Downloading"><br><sub>downloading</sub></a><br><sub><a href="transparent/syncing/downloading-white.webp">white</a> · <a href="transparent/syncing/downloading-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/syncing/uploading.js"><img src="previews/syncing/uploading.webp" width="50" height="50" alt="Uploading"><br><sub>uploading</sub></a><br><sub><a href="transparent/syncing/uploading-white.webp">white</a> · <a href="transparent/syncing/uploading-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/syncing/updating.js"><img src="previews/syncing/updating.webp" width="50" height="50" alt="Updating"><br><sub>updating</sub></a><br><sub><a href="transparent/syncing/updating-white.webp">white</a> · <a href="transparent/syncing/updating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/syncing/syncing.js"><img src="previews/syncing/syncing.webp" width="50" height="50" alt="Syncing"><br><sub>syncing</sub></a><br><sub><a href="transparent/syncing/syncing-white.webp">white</a> · <a href="transparent/syncing/syncing-black.webp">black</a></sub></td>
</tr>
</table>

### Saving

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/saving/copying.js"><img src="previews/saving/copying.webp" width="50" height="50" alt="Copying"><br><sub>copying</sub></a><br><sub><a href="transparent/saving/copying-white.webp">white</a> · <a href="transparent/saving/copying-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/saving/pasting.js"><img src="previews/saving/pasting.webp" width="50" height="50" alt="Pasting"><br><sub>pasting</sub></a><br><sub><a href="transparent/saving/pasting-white.webp">white</a> · <a href="transparent/saving/pasting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/saving/capturing.js"><img src="previews/saving/capturing.webp" width="50" height="50" alt="Capturing"><br><sub>capturing</sub></a><br><sub><a href="transparent/saving/capturing-white.webp">white</a> · <a href="transparent/saving/capturing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/saving/bookmarking.js"><img src="previews/saving/bookmarking.webp" width="50" height="50" alt="Bookmarking"><br><sub>bookmarking</sub></a><br><sub><a href="transparent/saving/bookmarking-white.webp">white</a> · <a href="transparent/saving/bookmarking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/saving/archiving.js"><img src="previews/saving/archiving.webp" width="50" height="50" alt="Archiving"><br><sub>archiving</sub></a><br><sub><a href="transparent/saving/archiving-white.webp">white</a> · <a href="transparent/saving/archiving-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/saving/syncing.js"><img src="previews/saving/syncing.webp" width="50" height="50" alt="Syncing"><br><sub>syncing</sub></a><br><sub><a href="transparent/saving/syncing-white.webp">white</a> · <a href="transparent/saving/syncing-black.webp">black</a></sub></td>
</tr>
</table>

### Cleaning

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/cleaning/sorting.js"><img src="previews/cleaning/sorting.webp" width="50" height="50" alt="Sorting"><br><sub>sorting</sub></a><br><sub><a href="transparent/cleaning/sorting-white.webp">white</a> · <a href="transparent/cleaning/sorting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/cleaning/removing.js"><img src="previews/cleaning/removing.webp" width="50" height="50" alt="Removing"><br><sub>removing</sub></a><br><sub><a href="transparent/cleaning/removing-white.webp">white</a> · <a href="transparent/cleaning/removing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/cleaning/deleting.js"><img src="previews/cleaning/deleting.webp" width="50" height="50" alt="Deleting"><br><sub>deleting</sub></a><br><sub><a href="transparent/cleaning/deleting-white.webp">white</a> · <a href="transparent/cleaning/deleting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/cleaning/trimming.js"><img src="previews/cleaning/trimming.webp" width="50" height="50" alt="Trimming"><br><sub>trimming</sub></a><br><sub><a href="transparent/cleaning/trimming-white.webp">white</a> · <a href="transparent/cleaning/trimming-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/cleaning/emptying.js"><img src="previews/cleaning/emptying.webp" width="50" height="50" alt="Emptying"><br><sub>emptying</sub></a><br><sub><a href="transparent/cleaning/emptying-white.webp">white</a> · <a href="transparent/cleaning/emptying-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/cleaning/tidying.js"><img src="previews/cleaning/tidying.webp" width="50" height="50" alt="Tidying"><br><sub>tidying</sub></a><br><sub><a href="transparent/cleaning/tidying-white.webp">white</a> · <a href="transparent/cleaning/tidying-black.webp">black</a></sub></td>
</tr>
</table>

### Connecting

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/connecting/dialing.js"><img src="previews/connecting/dialing.webp" width="50" height="50" alt="Dialing"><br><sub>dialing</sub></a><br><sub><a href="transparent/connecting/dialing-white.webp">white</a> · <a href="transparent/connecting/dialing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/connecting/joining.js"><img src="previews/connecting/joining.webp" width="50" height="50" alt="Joining"><br><sub>joining</sub></a><br><sub><a href="transparent/connecting/joining-white.webp">white</a> · <a href="transparent/connecting/joining-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/connecting/docking.js"><img src="previews/connecting/docking.webp" width="50" height="50" alt="Docking"><br><sub>docking</sub></a><br><sub><a href="transparent/connecting/docking-white.webp">white</a> · <a href="transparent/connecting/docking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/connecting/signing-in.js"><img src="previews/connecting/signing-in.webp" width="50" height="50" alt="Signing in"><br><sub>signing-in</sub></a><br><sub><a href="transparent/connecting/signing-in-white.webp">white</a> · <a href="transparent/connecting/signing-in-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/connecting/tuning.js"><img src="previews/connecting/tuning.webp" width="50" height="50" alt="Tuning"><br><sub>tuning</sub></a><br><sub><a href="transparent/connecting/tuning-white.webp">white</a> · <a href="transparent/connecting/tuning-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/connecting/bridging.js"><img src="previews/connecting/bridging.webp" width="50" height="50" alt="Bridging"><br><sub>bridging</sub></a><br><sub><a href="transparent/connecting/bridging-white.webp">white</a> · <a href="transparent/connecting/bridging-black.webp">black</a></sub></td>
</tr>
</table>

### Securing

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/securing/locking.js"><img src="previews/securing/locking.webp" width="50" height="50" alt="Locking"><br><sub>locking</sub></a><br><sub><a href="transparent/securing/locking-white.webp">white</a> · <a href="transparent/securing/locking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/securing/encrypting.js"><img src="previews/securing/encrypting.webp" width="50" height="50" alt="Encrypting"><br><sub>encrypting</sub></a><br><sub><a href="transparent/securing/encrypting-white.webp">white</a> · <a href="transparent/securing/encrypting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/securing/blocking.js"><img src="previews/securing/blocking.webp" width="50" height="50" alt="Blocking"><br><sub>blocking</sub></a><br><sub><a href="transparent/securing/blocking-white.webp">white</a> · <a href="transparent/securing/blocking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/securing/patching.js"><img src="previews/securing/patching.webp" width="50" height="50" alt="Patching"><br><sub>patching</sub></a><br><sub><a href="transparent/securing/patching-white.webp">white</a> · <a href="transparent/securing/patching-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/securing/sealing.js"><img src="previews/securing/sealing.webp" width="50" height="50" alt="Sealing"><br><sub>sealing</sub></a><br><sub><a href="transparent/securing/sealing-white.webp">white</a> · <a href="transparent/securing/sealing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/securing/guarding.js"><img src="previews/securing/guarding.webp" width="50" height="50" alt="Guarding"><br><sub>guarding</sub></a><br><sub><a href="transparent/securing/guarding-white.webp">white</a> · <a href="transparent/securing/guarding-black.webp">black</a></sub></td>
</tr>
</table>

### Sending

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/sending/texting.js"><img src="previews/sending/texting.webp" width="50" height="50" alt="Texting"><br><sub>texting</sub></a><br><sub><a href="transparent/sending/texting-white.webp">white</a> · <a href="transparent/sending/texting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/sending/sharing.js"><img src="previews/sending/sharing.webp" width="50" height="50" alt="Sharing"><br><sub>sharing</sub></a><br><sub><a href="transparent/sending/sharing-white.webp">white</a> · <a href="transparent/sending/sharing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/sending/forwarding.js"><img src="previews/sending/forwarding.webp" width="50" height="50" alt="Forwarding"><br><sub>forwarding</sub></a><br><sub><a href="transparent/sending/forwarding-white.webp">white</a> · <a href="transparent/sending/forwarding-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/sending/submitting.js"><img src="previews/sending/submitting.webp" width="50" height="50" alt="Submitting"><br><sub>submitting</sub></a><br><sub><a href="transparent/sending/submitting-white.webp">white</a> · <a href="transparent/sending/submitting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/sending/posting.js"><img src="previews/sending/posting.webp" width="50" height="50" alt="Posting"><br><sub>posting</sub></a><br><sub><a href="transparent/sending/posting-white.webp">white</a> · <a href="transparent/sending/posting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/sending/broadcasting.js"><img src="previews/sending/broadcasting.webp" width="50" height="50" alt="Broadcasting"><br><sub>broadcasting</sub></a><br><sub><a href="transparent/sending/broadcasting-white.webp">white</a> · <a href="transparent/sending/broadcasting-black.webp">black</a></sub></td>
</tr>
</table>

### Waiting

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/waiting/ringing.js"><img src="previews/waiting/ringing.webp" width="50" height="50" alt="Ringing"><br><sub>ringing</sub></a><br><sub><a href="transparent/waiting/ringing-white.webp">white</a> · <a href="transparent/waiting/ringing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/waiting/on-hold.js"><img src="previews/waiting/on-hold.webp" width="50" height="50" alt="On hold"><br><sub>on-hold</sub></a><br><sub><a href="transparent/waiting/on-hold-white.webp">white</a> · <a href="transparent/waiting/on-hold-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/waiting/queueing.js"><img src="previews/waiting/queueing.webp" width="50" height="50" alt="Queueing"><br><sub>queueing</sub></a><br><sub><a href="transparent/waiting/queueing-white.webp">white</a> · <a href="transparent/waiting/queueing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/waiting/typing.js"><img src="previews/waiting/typing.webp" width="50" height="50" alt="Typing"><br><sub>typing</sub></a><br><sub><a href="transparent/waiting/typing-white.webp">white</a> · <a href="transparent/waiting/typing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/waiting/pending.js"><img src="previews/waiting/pending.webp" width="50" height="50" alt="Pending"><br><sub>pending</sub></a><br><sub><a href="transparent/waiting/pending-white.webp">white</a> · <a href="transparent/waiting/pending-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/waiting/charging.js"><img src="previews/waiting/charging.webp" width="50" height="50" alt="Charging"><br><sub>charging</sub></a><br><sub><a href="transparent/waiting/charging-white.webp">white</a> · <a href="transparent/waiting/charging-black.webp">black</a></sub></td>
</tr>
</table>

### Delegating

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/delegating/researching.js"><img src="previews/delegating/researching.webp" width="50" height="50" alt="Researching"><br><sub>researching</sub></a><br><sub><a href="transparent/delegating/researching-white.webp">white</a> · <a href="transparent/delegating/researching-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/delegating/browsing.js"><img src="previews/delegating/browsing.webp" width="50" height="50" alt="Browsing"><br><sub>browsing</sub></a><br><sub><a href="transparent/delegating/browsing-white.webp">white</a> · <a href="transparent/delegating/browsing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/delegating/asking.js"><img src="previews/delegating/asking.webp" width="50" height="50" alt="Asking"><br><sub>asking</sub></a><br><sub><a href="transparent/delegating/asking-white.webp">white</a> · <a href="transparent/delegating/asking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/delegating/approving.js"><img src="previews/delegating/approving.webp" width="50" height="50" alt="Approving"><br><sub>approving</sub></a><br><sub><a href="transparent/delegating/approving-white.webp">white</a> · <a href="transparent/delegating/approving-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/delegating/reporting.js"><img src="previews/delegating/reporting.webp" width="50" height="50" alt="Reporting"><br><sub>reporting</sub></a><br><sub><a href="transparent/delegating/reporting-white.webp">white</a> · <a href="transparent/delegating/reporting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/delegating/responding.js"><img src="previews/delegating/responding.webp" width="50" height="50" alt="Responding"><br><sub>responding</sub></a><br><sub><a href="transparent/delegating/responding-white.webp">white</a> · <a href="transparent/delegating/responding-black.webp">black</a></sub></td>
</tr>
</table>

### Meeting

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/meeting/admitting.js"><img src="previews/meeting/admitting.webp" width="50" height="50" alt="Admitting"><br><sub>admitting</sub></a><br><sub><a href="transparent/meeting/admitting-white.webp">white</a> · <a href="transparent/meeting/admitting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/meeting/muting.js"><img src="previews/meeting/muting.webp" width="50" height="50" alt="Muting"><br><sub>muting</sub></a><br><sub><a href="transparent/meeting/muting-white.webp">white</a> · <a href="transparent/meeting/muting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/meeting/presenting.js"><img src="previews/meeting/presenting.webp" width="50" height="50" alt="Presenting"><br><sub>presenting</sub></a><br><sub><a href="transparent/meeting/presenting-white.webp">white</a> · <a href="transparent/meeting/presenting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/meeting/recording.js"><img src="previews/meeting/recording.webp" width="50" height="50" alt="Recording"><br><sub>recording</sub></a><br><sub><a href="transparent/meeting/recording-white.webp">white</a> · <a href="transparent/meeting/recording-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/meeting/transcribing.js"><img src="previews/meeting/transcribing.webp" width="50" height="50" alt="Transcribing"><br><sub>transcribing</sub></a><br><sub><a href="transparent/meeting/transcribing-white.webp">white</a> · <a href="transparent/meeting/transcribing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/meeting/raising.js"><img src="previews/meeting/raising.webp" width="50" height="50" alt="Raising"><br><sub>raising</sub></a><br><sub><a href="transparent/meeting/raising-white.webp">white</a> · <a href="transparent/meeting/raising-black.webp">black</a></sub></td>
</tr>
</table>

### Booking

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/booking/reserving.js"><img src="previews/booking/reserving.webp" width="50" height="50" alt="Reserving"><br><sub>reserving</sub></a><br><sub><a href="transparent/booking/reserving-white.webp">white</a> · <a href="transparent/booking/reserving-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/booking/holding.js"><img src="previews/booking/holding.webp" width="50" height="50" alt="Holding"><br><sub>holding</sub></a><br><sub><a href="transparent/booking/holding-white.webp">white</a> · <a href="transparent/booking/holding-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/booking/scheduling.js"><img src="previews/booking/scheduling.webp" width="50" height="50" alt="Scheduling"><br><sub>scheduling</sub></a><br><sub><a href="transparent/booking/scheduling-white.webp">white</a> · <a href="transparent/booking/scheduling-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/booking/confirming.js"><img src="previews/booking/confirming.webp" width="50" height="50" alt="Confirming"><br><sub>confirming</sub></a><br><sub><a href="transparent/booking/confirming-white.webp">white</a> · <a href="transparent/booking/confirming-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/booking/rebooking.js"><img src="previews/booking/rebooking.webp" width="50" height="50" alt="Rebooking"><br><sub>rebooking</sub></a><br><sub><a href="transparent/booking/rebooking-white.webp">white</a> · <a href="transparent/booking/rebooking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/booking/upgrading.js"><img src="previews/booking/upgrading.webp" width="50" height="50" alt="Upgrading"><br><sub>upgrading</sub></a><br><sub><a href="transparent/booking/upgrading-white.webp">white</a> · <a href="transparent/booking/upgrading-black.webp">black</a></sub></td>
</tr>
</table>

### Paying

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/paying/transferring.js"><img src="previews/paying/transferring.webp" width="50" height="50" alt="Transferring"><br><sub>transferring</sub></a><br><sub><a href="transparent/paying/transferring-white.webp">white</a> · <a href="transparent/paying/transferring-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/paying/depositing.js"><img src="previews/paying/depositing.webp" width="50" height="50" alt="Depositing"><br><sub>depositing</sub></a><br><sub><a href="transparent/paying/depositing-white.webp">white</a> · <a href="transparent/paying/depositing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/paying/withdrawing.js"><img src="previews/paying/withdrawing.webp" width="50" height="50" alt="Withdrawing"><br><sub>withdrawing</sub></a><br><sub><a href="transparent/paying/withdrawing-white.webp">white</a> · <a href="transparent/paying/withdrawing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/paying/verifying.js"><img src="previews/paying/verifying.webp" width="50" height="50" alt="Verifying"><br><sub>verifying</sub></a><br><sub><a href="transparent/paying/verifying-white.webp">white</a> · <a href="transparent/paying/verifying-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/paying/splitting.js"><img src="previews/paying/splitting.webp" width="50" height="50" alt="Splitting"><br><sub>splitting</sub></a><br><sub><a href="transparent/paying/splitting-white.webp">white</a> · <a href="transparent/paying/splitting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/paying/refunding.js"><img src="previews/paying/refunding.webp" width="50" height="50" alt="Refunding"><br><sub>refunding</sub></a><br><sub><a href="transparent/paying/refunding-white.webp">white</a> · <a href="transparent/paying/refunding-black.webp">black</a></sub></td>
</tr>
</table>

### Ordered

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/ordered/adding.js"><img src="previews/ordered/adding.webp" width="50" height="50" alt="Adding"><br><sub>adding</sub></a><br><sub><a href="transparent/ordered/adding-white.webp">white</a> · <a href="transparent/ordered/adding-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/ordered/packing.js"><img src="previews/ordered/packing.webp" width="50" height="50" alt="Packing"><br><sub>packing</sub></a><br><sub><a href="transparent/ordered/packing-white.webp">white</a> · <a href="transparent/ordered/packing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/ordered/shipping.js"><img src="previews/ordered/shipping.webp" width="50" height="50" alt="Shipping"><br><sub>shipping</sub></a><br><sub><a href="transparent/ordered/shipping-white.webp">white</a> · <a href="transparent/ordered/shipping-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/ordered/tracking.js"><img src="previews/ordered/tracking.webp" width="50" height="50" alt="Tracking"><br><sub>tracking</sub></a><br><sub><a href="transparent/ordered/tracking-white.webp">white</a> · <a href="transparent/ordered/tracking-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/ordered/returning.js"><img src="previews/ordered/returning.webp" width="50" height="50" alt="Returning"><br><sub>returning</sub></a><br><sub><a href="transparent/ordered/returning-white.webp">white</a> · <a href="transparent/ordered/returning-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/ordered/reordering.js"><img src="previews/ordered/reordering.webp" width="50" height="50" alt="Reordering"><br><sub>reordering</sub></a><br><sub><a href="transparent/ordered/reordering-white.webp">white</a> · <a href="transparent/ordered/reordering-black.webp">black</a></sub></td>
</tr>
</table>

### Arriving

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/arriving/navigating.js"><img src="previews/arriving/navigating.webp" width="50" height="50" alt="Navigating"><br><sub>navigating</sub></a><br><sub><a href="transparent/arriving/navigating-white.webp">white</a> · <a href="transparent/arriving/navigating-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/arriving/rerouting.js"><img src="previews/arriving/rerouting.webp" width="50" height="50" alt="Rerouting"><br><sub>rerouting</sub></a><br><sub><a href="transparent/arriving/rerouting-white.webp">white</a> · <a href="transparent/arriving/rerouting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/arriving/departing.js"><img src="previews/arriving/departing.webp" width="50" height="50" alt="Departing"><br><sub>departing</sub></a><br><sub><a href="transparent/arriving/departing-white.webp">white</a> · <a href="transparent/arriving/departing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/arriving/requesting.js"><img src="previews/arriving/requesting.webp" width="50" height="50" alt="Requesting"><br><sub>requesting</sub></a><br><sub><a href="transparent/arriving/requesting-white.webp">white</a> · <a href="transparent/arriving/requesting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/arriving/landing.js"><img src="previews/arriving/landing.webp" width="50" height="50" alt="Landing"><br><sub>landing</sub></a><br><sub><a href="transparent/arriving/landing-white.webp">white</a> · <a href="transparent/arriving/landing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/arriving/parking.js"><img src="previews/arriving/parking.webp" width="50" height="50" alt="Parking"><br><sub>parking</sub></a><br><sub><a href="transparent/arriving/parking-white.webp">white</a> · <a href="transparent/arriving/parking-black.webp">black</a></sub></td>
</tr>
</table>

### Photos

<table>
<tr>
<td align="center" width="140"><a href="dist/loaders/photos/focusing.js"><img src="previews/photos/focusing.webp" width="50" height="50" alt="Focusing"><br><sub>focusing</sub></a><br><sub><a href="transparent/photos/focusing-white.webp">white</a> · <a href="transparent/photos/focusing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/photos/cropping.js"><img src="previews/photos/cropping.webp" width="50" height="50" alt="Cropping"><br><sub>cropping</sub></a><br><sub><a href="transparent/photos/cropping-white.webp">white</a> · <a href="transparent/photos/cropping-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/photos/retouching.js"><img src="previews/photos/retouching.webp" width="50" height="50" alt="Retouching"><br><sub>retouching</sub></a><br><sub><a href="transparent/photos/retouching-white.webp">white</a> · <a href="transparent/photos/retouching-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/photos/exporting.js"><img src="previews/photos/exporting.webp" width="50" height="50" alt="Exporting"><br><sub>exporting</sub></a><br><sub><a href="transparent/photos/exporting-white.webp">white</a> · <a href="transparent/photos/exporting-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/photos/developing.js"><img src="previews/photos/developing.webp" width="50" height="50" alt="Developing"><br><sub>developing</sub></a><br><sub><a href="transparent/photos/developing-white.webp">white</a> · <a href="transparent/photos/developing-black.webp">black</a></sub></td>
<td align="center" width="140"><a href="dist/loaders/photos/enhancing.js"><img src="previews/photos/enhancing.webp" width="50" height="50" alt="Enhancing"><br><sub>enhancing</sub></a><br><sub><a href="transparent/photos/enhancing-white.webp">white</a> · <a href="transparent/photos/enhancing-black.webp">black</a></sub></td>
</tr>
</table>

The 30 in `agents` only loop. The other 126 have an ending. Where two sets share a name, the short one picks the first with an ending: `sending` is `completed/sending`.

They stop when they're off screen, and hold still for people who ask for less motion.

## License

[GPL-3.0](LICENSE). Copyright (c) 2026 Ben Gordon (Benji).

You can use it for anything, paid work included. If you ship it to people inside your product, that product has to be open source under GPL-3.0 too, with this copyright kept.

**Closed product?** [Message me on X](https://x.com/benjix) for a commercial license.

Made by [Benji](https://x.com/benjix).
