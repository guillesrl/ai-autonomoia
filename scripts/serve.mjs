import { createServer } from 'node:http';
import { readFileSync, realpathSync } from 'node:fs';
import { resolve, relative, isAbsolute } from 'node:path';
import handler from 'serve-handler';
import { declaredAiAgent } from '../lib/ai-traffic.mjs';
import { openStore, validEvent } from '../lib/stats.mjs';

const dist = realpathSync('dist');
const config = { ...JSON.parse(readFileSync('dist/serve.json', 'utf8')), public: dist };
const origin = process.env.ANALYTICS_ORIGIN || 'https://guillers.es';
const port = Number(process.env.PORT || 3000);
const route = '/api/audience';
const measuredPages = new Set(['/', '/reservas-whatsapp-peluquerias', '/asistente-whatsapp-inmobiliarias']);
let record;
if (process.env.ANALYTICS_DATA_DIR) {
  const requested = resolve(process.env.ANALYTICS_DATA_DIR);
  const relation = relative(dist, requested);
  if (relation === '' || (!isAbsolute(relation) && !relation.startsWith('../'))) {
    throw new Error('La carpeta de estadísticas debe estar fuera de dist.');
  }
  record = openStore(requested);
  const actual = relative(dist, realpathSync(requested));
  if (actual === '' || (!isAbsolute(actual) && !actual.startsWith('../'))) {
    throw new Error('El enlace de la carpeta apunta al directorio público.');
  }
}
const reply = (res, status, value = '') => {
  res.writeHead(status, { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' });
  res.end(value);
};
const server = createServer(async (req, res) => {
  const path = (req.url || '').split('?')[0];
  const optedOut = req.headers['sec-gpc'] === '1' || req.headers.dnt === '1';
  const agent = declaredAiAgent(req.headers['user-agent']);
  if (path !== route) {
    if (record && !optedOut && agent && req.method === 'GET' &&
        measuredPages.has(path.replace(/\/$/, '') || '/')) {
      res.once('finish', () => {
        if (res.statusCode !== 200) return;
        try { record({ aiAgent: agent }); }
        catch { console.warn('No se pudo sumar una solicitud de IA.'); }
      });
    }
    try { return await handler(req, res, config); }
    catch { if (!res.headersSent) res.writeHead(500); return res.end(); }
  }
  if (req.method === 'GET') return reply(res, 200, JSON.stringify({ enabled: !!record && !optedOut && !agent }));
  if (req.method !== 'POST') return reply(res, 405);
  if (!record || optedOut || agent) { req.resume(); return reply(res, 204); }
  if (req.headers.origin !== origin || req.headers['sec-fetch-site'] === 'cross-site') {
    req.resume();
    return reply(res, 403);
  }
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') {
    req.resume();
    return reply(res, 415);
  }
  let size = 0;
  const chunks = [];
  try {
    for await (const chunk of req.iterator({ destroyOnReturn: false })) {
      size += chunk.length;
      if (size > 192) { req.resume(); return reply(res, 413); }
      chunks.push(chunk);
    }
  } catch { return reply(res, 400); }
  let event;
  try { event = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { return reply(res, 400); }
  if (!validEvent(event)) return reply(res, 400);
  try { record(event); }
  catch { return reply(res, 503); }
  return reply(res, 204);
});
server.listen(port, '0.0.0.0', () => console.info('Web escuchando en puerto ' + port));
