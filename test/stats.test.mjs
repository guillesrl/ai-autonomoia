import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { dayKey, openStore, summarize, validEvent } from '../lib/stats.mjs';

test('solo acepta categorías fijas, sin IP, identificadores o texto', () => {
  for (const event of [{ visit: true }, { section: 'contacto' }, { click: 'whatsapp' }])
    assert.equal(validEvent(event), true);
  for (const event of [{ visit: true, id: 'x' }, { section: '/?email=x' }, { click: 'uknown' }, '', null, [true], { visit: 1 }, { visit: true, ip: '127.0.0.1' }])
    assert.equal(validEvent(event), false);
});

test('agrega eventos en totales diarios locales sin guardar registros individuales', t => {
  const dir = mkdtempSync(join(tmpdir(), 'audience-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, '2000-01-01.json'), '{}');
  const record = openStore(dir);
  assert.equal(existsSync(join(dir, '2000-01-01.json')), false);
  const now = new Date(), day = dayKey(now);
  record({ visit: true }, now);
  record({ visit: true }, now);
  record({ section: 'contacto' }, now);
  record({ click: 'hero-auditoria' }, now);
  assert.deepEqual(summarize(dir, day, day), {
    start: day, end: day, visits: 2, sections: { contacto: 1 }, clicks: { 'hero-auditoria': 1 },
  });
  assert.deepEqual(Object.keys(JSON.parse(readFileSync(join(dir, day + '.json'), 'utf8'))), ['visits', 'sections', 'clicks']);
});

test('agrupa según Andorra incluso cuando UTC todavía es el día anterior', () => {
  assert.equal(dayKey(new Date('2026-12-08T23:10:00Z')), '2026-12-09');
});
