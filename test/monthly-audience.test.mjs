import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { openStore, summarize, summarizeMonth, validEvent } from '../lib/stats.mjs';

test('monthly events accept no visitor identifier', () => {
  assert.equal(validEvent({ monthlyBrowser: true }), true);
  assert.equal(validEvent({ monthlyBrowser: 'browser-identifier' }), false);
  assert.equal(validEvent({ monthlyBrowser: true, id: 'identifier' }), false);
});

test('month report keeps browser counts separate from page loads', t => {
  const dir = mkdtempSync(join(tmpdir(), 'audience-month-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const record = openStore(dir);
  record({ visit: true }, new Date('2099-10-31T23:10:00Z'));
  record({ monthlyBrowser: true }, new Date('2099-10-31T23:11:00Z'));
  record({ visit: 'pelu' }, new Date('2099-11-01T12:00:00Z'));
  record({ monthlyBrowser: true }, new Date('2099-11-30T23:30:00Z'));

  const summary = summarizeMonth(dir, '2099-11', '2099-12-02');
  assert.equal(summary.end, '2099-11-30');
  assert.equal(summary.visits, 2);
  assert.equal(summary.monthlyBrowsers, 1);
  assert.equal(summarizeMonth(dir, '2099-12', '2099-12-02').monthlyBrowsers, 1);
  assert.equal(summarize(dir, '2099-11-01', '2099-11-01').monthlyBrowsers, undefined);
  assert.throws(() => summarizeMonth(dir, '2099-13', '2099-12-02'));
});
