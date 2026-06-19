# Living Canvas Redesign

## Goal

Turn `chatbot.html` into a high-end Living Canvas chat experience: calm, art-gallery-like, immersive, and practical. The redesign should feel refined rather than flashy, with generous whitespace, restrained motion, and roleplay treated as a staged narrative mode.

## Current State

The app is a single-file HTML application. It already stores settings, API key, conversations, active conversation id, custom characters, and conversation parameters in `localStorage` under `nx_v6`. The current UI is a conventional sidebar plus chat layout. Streaming performance has already been improved with markdown caching, batched DOM insertion, throttled streaming render, and scroll scheduling.

## Product Requirements

- Make local persistence explicit and reliable:
  - Keep saving settings, API key, conversations, roles, and parameters locally.
  - Show save status and local archive size.
  - Add full archive export as JSON.
  - Add archive import from JSON.
  - Add clear-local-archive action with confirmation.
  - Report save failures clearly.

- Improve roleplay mode:
  - RP conversations hide reasoning by default in message rendering and export.
  - Existing RP conversations migrate to `hideReasoning: true`.
  - Add immersive context surface for role name, tag, user alias, scenario, and model.
  - Add quick narrative actions: continue story, describe environment, escalate conflict, inner monologue, change scene.
  - Make role greetings render as entrance moments rather than plain assistant messages.

- Redesign UI as Living Canvas:
  - Replace conventional dense chrome with a calm canvas-centered composition.
  - Keep the app usable as a chat tool with conversation switching, settings, attachments, and exports.
  - Make message typography, spacing, and motion feel like a curated text installation.
  - Use restrained visual effects: soft grain, subtle radial light, slow entrance, message reveal, panel transitions.
  - Respect mobile layout with no overlapping controls.

- Add useful missing features:
  - Conversation search.
  - Pin/unpin conversations.
  - Duplicate current conversation as a branch.
  - Clear reasoning content from current conversation.
  - Better empty state with direct actions.

## Visual Direction

Palette:
- Ink black: `#080807`
- Warm canvas: `#f2efe7`
- Bone text: `#ede8dc`
- Museum gray: `#8f8a7f`
- Soft line: `rgba(237,232,220,.12)`
- Role accent: character color, used sparingly

Typography:
- Primary Chinese/body: existing `Noto Sans SC`
- Monospace/data: existing `JetBrains Mono`
- Display treatment: oversized quiet type, light weight, wide whitespace, no gimmicky letter spacing

Signature Element:
- The conversation surface becomes a living exhibition wall. RP mode adds a subtle "scene veil" using the role color and a compact scene plaque, while ordinary chat remains quiet and editorial.

Motion:
- App load: soft fade and slight upward drift.
- Message arrival: low-distance fade with blur settling.
- Panel reveal: slow slide/fade from the edge.
- Respect `prefers-reduced-motion`.

## Information Architecture

- Left rail: archive index
  - App identity
  - New conversation
  - Search field
  - Pinned conversations first
  - Regular conversations
  - Characters entry

- Center canvas:
  - Top ambient header with conversation title and mode
  - Empty state as a quiet prompt wall
  - Message stream as spacious typographic blocks
  - Composer as a floating canvas tool, not a heavy box

- Right context panel:
  - Normal mode: model, thinking, local archive status, export/import, cleanup
  - RP mode: role plaque, scenario, alias, narrative quick actions, role controls

## Data Model Changes

Add optional fields:

```js
S.meta = {
  lastSavedAt: 0,
  saveError: '',
  archiveBytes: 0
}

conversation.pin = false
conversation.hideReasoning = conversation.charId ? true : false
conversation.scene = ''
```

These fields must be backward compatible. `load()` migrates old conversations.

## Behavior Details

- `save()` updates `S.meta.lastSavedAt`, `S.meta.archiveBytes`, and `S.meta.saveError`.
- `renderReasoning(message, conversation)` returns empty for RP conversations where `hideReasoning` is true.
- Export skips reasoning for RP conversations with hidden reasoning.
- Quick narrative actions insert prompt text into the composer and send it, unless generation is active.
- Archive import validates JSON shape enough to avoid breaking the app, then replaces local state after confirmation.
- Clear archive removes `nx_v6` and resets in-memory state.

## Testing

Use static and browser-level checks because this is a single-file app:

- Red/green checks for:
  - `load()` migrates `hideReasoning` and `pin`.
  - RP rendering hides reasoning.
  - Export skips hidden RP reasoning.
  - Archive helpers exist for export/import/clear/status.

- Browser verification:
  - Page loads with no console errors.
  - Core controls render.
  - New conversation works.
  - Settings dialog opens.
  - RP character can start a conversation.
  - Search and pin controls are present.
  - Mobile viewport has no obvious overlap.

## Non-goals

- Splitting the single HTML file into a full build system.
- Removing remote CDN dependencies in this pass.
- Building a backend or cloud sync.
- Rewriting the API integration format.

