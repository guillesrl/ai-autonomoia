import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { aiReferral, declaredAiAgent } from '../lib/ai-traffic.mjs';
import { dayKey, openStore, summarize, validEvent } from '../lib/stats.mjs';

test('recognizes only exact assistant signals', () => {
  assert.equal(aiReferral('https://chatgpt.com/c/internal?q=private', 'https://guillers.es/'), 'chatgpt');
  assert.equal(aiReferral('', 'https://guillers.es/?utm_source=chatgpt.com&other=x'), 'chatgpt');
  assert.equal(aiReferral('https://chatgpt.com.example.org/', 'https://guillers.es/'), null);
  assert.equal(aiReferral('https://www.google.com/', 'https://guillers.es/'), null);
  assert.equal(declaredAiAgent('Mozilla/5.0 (compatible; OAI-SearchBot/1.4)'), 'OAI-SearchBot');
  assert.equal(declaredAiAgent('Mozilla/5.0 (ChatGPT-User/1.0)'), 'ChatGPT-User');
  assert.equal(declaredAiAgent('not-OAI-SearchBot'), null);
  assert.equal(declaredAiAgent('Googlebot/2.1'), null);
});

test('separates counts and disallows client-supplied agent or raw referral', t => {
  assert.equal(validEvent({ aiAgent: 'GPTBot' }), false);
  assert.equal(validEvent({ aiReferral: 'https://chatgpt.com/c/private' }), false);
  const dir = mkdtempSync(join(tmpdir(), 'audience-ai-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const record = openStore(dir);
  const now = new Date();
  record({ aiAgent: 'GPTBot' }, now);
  record({ aiReferral: 'chatgpt' }, now);
  record({ visit: true }, now);
  const day = dayKey(now);
  const data = summarize(dir, day, day);
  assert.equal(data.visits, 1);
  assert.deepEqual(data.aiRequests, { GPTBot: 1 });
  assert.deepEqual(data.aiReferrals, { chatgpt: 1 });
});
