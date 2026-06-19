const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.join(__dirname, '..', 'chatbot.html');
const html = fs.readFileSync(htmlPath, 'utf8');

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function getInlineScript() {
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
  return scripts.at(-1)?.[1] || '';
}

function loadHelpers() {
  const source = getInlineScript();
  const start = source.indexOf('const TK=');
  const end = source.indexOf('/* 标签切换 */');
  const helperSource = source.slice(start, end);
  const sandbox = {
    Blob: class {
      constructor(parts) {
        this.size = parts.reduce((sum, part) => sum + Buffer.byteLength(String(part)), 0);
      }
    },
    document: { createElement: () => ({ textContent: '', get innerHTML() { return this.textContent; } }) },
    localStorage: { getItem: () => null },
    console,
  };
  vm.createContext(sandbox);
  vm.runInContext(`${helperSource}
globalThis.__helpers = {
  estimateTokens,
  estimateMessageTokens,
  estimateConversationTokens,
  reorderConversation,
  shouldAutoSummarize
};`, sandbox);
  return sandbox.__helpers;
}

const helpers = loadHelpers();

assert(html.includes('id="tokbar"'), 'token counter bar should exist below the composer');
assert(html.includes('id="ink-canvas"'), 'ink particle canvas should exist in the main stage');
assert(html.includes('const InkEngine'), 'ink particle engine should be defined');
assert(html.includes('INK_QUALITY'), 'ink engine should expose quality profiles');
assert(html.includes('applyInkSettings'), 'ink engine settings should be applied from saved config');
assert(html.includes('degradeIfNeeded'), 'ink engine should auto-degrade when frame time is high');
assert(html.includes('id="sink"'), 'settings modal should include an ink animation quality control');
assert(html.includes('ink:'), 'persisted config should include ink quality');
assert(html.includes('function msgActionsHTML'), 'message action toolbar should be centralized');
assert(html.includes('function editM'), 'sent user messages should be editable');
assert(html.includes('function svEditM'), 'edited messages should save and regenerate');
assert(html.includes('function uSB'), 'streaming responses should expose stop generation');
assert(html.includes('function shM'), 'messages should expose share action');
assert(html.includes('v-share'), 'share icon should be available');
assert(html.includes('navigator.share'), 'share action should use native share when available');
assert(html.includes('function rollbackToMessage'), 'messages should support rolling back to an earlier turn');
assert(html.includes('v-rollback'), 'rollback icon should be available');
assert(html.includes('回退'), 'message actions should include rollback');
assert(html.includes('保存并重新生成'), 'edit dialog should offer save and regenerate');
assert(html.includes('停止生成'), 'message actions should include stop generation while streaming');
assert(html.includes('重新生成'), 'message actions should include regenerate');
assert(typeof helpers.estimateTokens === 'function', 'estimateTokens should be defined');
assert(typeof helpers.estimateMessageTokens === 'function', 'estimateMessageTokens should be defined');
assert(typeof helpers.estimateConversationTokens === 'function', 'estimateConversationTokens should be defined');
assert(typeof helpers.reorderConversation === 'function', 'reorderConversation should be defined');
assert(typeof helpers.shouldAutoSummarize === 'function', 'shouldAutoSummarize should be defined');

assert(helpers.estimateTokens('hello world') >= 2, 'English token estimate should count words');
assert(helpers.estimateTokens('你好世界') >= 2, 'Chinese token estimate should count CJK content');

const cvs = [
  { id: 'a', title: 'A', pin: true, order: 0 },
  { id: 'b', title: 'B', pin: false, order: 1 },
  { id: 'c', title: 'C', pin: false, order: 2 },
  { id: 'd', title: 'D', pin: true, order: 3 },
];
helpers.reorderConversation(cvs, 'c', 'b');
assert(cvs.filter(c => c.pin).map(c => c.id).join(',') === 'a,d', 'pinned conversations stay in their pinned group');
assert(cvs.filter(c => !c.pin).map(c => c.id).join(',') === 'c,b', 'unpinned conversations can be reordered');

const shortConv = { msg: [{ role: 'user', content: 'short' }], memory: '', summaryState: {} };
assert(!helpers.shouldAutoSummarize(shortConv).due, 'short conversations should not summarize');

const longText = '角色在雨夜里继续交谈，彼此交换线索与承诺。'.repeat(2200);
const longConv = { msg: [{ role: 'user', content: longText }, { role: 'assistant', content: longText }], memory: '', summaryState: {} };
assert(helpers.shouldAutoSummarize(longConv).due, 'long conversations should summarize');

console.log('chatbot feature checks passed');
