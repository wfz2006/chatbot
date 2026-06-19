# Living Canvas Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `chatbot.html` into a refined Living Canvas chat app with explicit local archive management and stronger roleplay immersion.

**Architecture:** Keep the app as a single HTML file. Add small helper functions for archive status, migration, reasoning visibility, RP actions, and layout state, then restyle and rerender the existing DOM into a calmer canvas composition.

**Tech Stack:** Plain HTML/CSS/JavaScript, `localStorage`, existing `marked`, `highlight.js`, existing SVG symbol system.

---

### Task 1: Local Archive and Migration

**Files:**
- Modify: `D:\workc\work\chatbot.html`

- [ ] Add `S.meta` and `S.ui` to the global state.
- [ ] Update `load()` to migrate `pin`, `hideReasoning`, and `scene`.
- [ ] Update `save()` to track archive bytes, save time, and save errors.
- [ ] Add archive helpers: `archiveJSON()`, `archiveSize()`, `exportArchive()`, `importArchive()`, `clearArchive()`, `uArchive()`.
- [ ] Verify with a static check that these functions exist.

### Task 2: RP Reasoning Visibility and Narrative Actions

**Files:**
- Modify: `D:\workc\work\chatbot.html`

- [ ] Add `showReasoning(c,m)` helper.
- [ ] Use it in `mkR()`, `uStream()`, and `expChat()`.
- [ ] Add `rpAct(kind)` for continue story, describe environment, escalate conflict, inner monologue, and change scene.
- [ ] Add `clearReasoning()` for current conversation.
- [ ] Verify RP conversations do not render reasoning blocks by default.

### Task 3: Conversation Utility Features

**Files:**
- Modify: `D:\workc\work\chatbot.html`

- [ ] Add `S.ui.q` and search input.
- [ ] Sort conversations with pinned items first.
- [ ] Add `pinC(id,e)` and `dupConv()`.
- [ ] Update conversation rendering to include pin and duplicate actions.
- [ ] Verify search/pin/duplicate functions exist and render controls.

### Task 4: Living Canvas Visual Rebuild

**Files:**
- Modify: `D:\workc\work\chatbot.html`

- [ ] Replace the dense dark utility look with Living Canvas CSS tokens.
- [ ] Restyle sidebar as an archive rail.
- [ ] Restyle chat as spacious canvas typography.
- [ ] Add right context panel styles and markup.
- [ ] Add RP scene plaque and archive status.
- [ ] Add responsive mobile rules.
- [ ] Verify desktop and mobile load without console errors.

### Task 5: Browser Verification

**Files:**
- Modify: `D:\workc\work\chatbot.html`

- [ ] Open `file:///D:/workc/work/chatbot.html`.
- [ ] Confirm no console errors.
- [ ] Confirm new UI controls exist.
- [ ] Confirm mobile viewport has no obvious overlap.
- [ ] Confirm settings dialog still opens.

