import { mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { aiAgents, aiSources } from './ai-traffic.mjs';

export const sections = ['inicio', 'servicios', 'como-funciona', 'resultados', 'preguntas', 'contacto', 'pie',
  'pelu-inicio', 'pelu-flujo', 'pelu-ejemplo', 'pelu-contacto', 'inmo-inicio', 'inmo-flujo', 'inmo-ejemplo', 'inmo-contacto'];
export const clicks = ['nav-como', 'nav-blog', 'nav-portfolio', 'nav-auditoria', 'hero-auditoria', 'hero-como',
  'whatsapp', 'pie-inicio', 'pie-telefono', 'pie-correo', 'pie-blog', 'pie-portfolio',
  'privacidad', 'aviso-legal', 'pregunta-frecuente', 'enviar-formulario',
  'sector-pelu', 'sector-inmo', 'pelu-auditoria', 'pelu-ejemplo', 'pelu-demo', 'inmo-auditoria', 'inmo-ejemplo', 'inmo-demo'];
const pages = ['pelu', 'inmo'];
const isDay = date => /^\d{4}-\d{2}-\d{2}$/.test(date);
const dateFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Andorra', year: 'numeric', month: '2-digit', day: '2-digit',
});
export const dayKey = (date = new Date()) => dateFormat.format(date);

export function shiftDay(key, offset) {
  const utc = new Date(key + 'T12:00:00Z');
  utc.setUTCDate(utc.getUTCDate() + offset);
  return utc.toISOString().slice(0, 10);
}

export function validEvent(input) {
  if (!input || typeof input !== 'object' || Object.keys(input).length !== 1) return false;
  return aiSources.includes(input.aiReferral) || input.monthlyBrowser === true || input.visit === true || pages.includes(input.visit) || sections.includes(input.section) || clicks.includes(input.click);
}

export function readDay(dir, day) {
  if (!isDay(day)) throw new Error('Fecha inválida');
  try { return JSON.parse(readFileSync(join(dir, day + '.json'), 'utf8')); }
  catch (err) { if (err.code === 'ENOENT') return { visits: 0, sections: {}, clicks: {} }; throw err; }
}

export function openStore(dir) {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  let current;
  function prune(day) {
    const cutoff = shiftDay(day, -89);
    for (const name of readdirSync(dir)) {
      if (name.endsWith('.json') && isDay(name.slice(0, -5)) && name.slice(0, -5) < cutoff)
        unlinkSync(join(dir, name));
    }
  }
  prune(dayKey());
  const pruning = setInterval(() => {
    try { prune(dayKey()); } catch { console.warn("No se pudieron depurar los totales de audiencia."); }
  }, 60 * 60 * 1000);
  pruning.unref();
  return (event, date = new Date()) => {
    if (!validEvent(event) && !(event && Object.keys(event).length === 1 && aiAgents.includes(event.aiAgent))) throw new Error('Evento inválido');
    const day = dayKey(date);
    if (day !== current) { prune(day); current = day; }
    const data = readDay(dir, day);
    if (event.visit) {
      data.visits++;
      if (event.visit !== true) {
        data.pages ??= {};
        data.pages[event.visit] = (data.pages[event.visit] ?? 0) + 1;
      }
    }
    if (event.monthlyBrowser) data.monthlyBrowsers = (data.monthlyBrowsers ?? 0) + 1;
    if (event.aiAgent) {
      data.aiRequests ??= {};
      data.aiRequests[event.aiAgent] = (data.aiRequests[event.aiAgent] ?? 0) + 1;
    }
    if (event.aiReferral) {
      data.aiReferrals ??= {};
      data.aiReferrals[event.aiReferral] = (data.aiReferrals[event.aiReferral] ?? 0) + 1;
    }
    if (event.section) data.sections[event.section] = (data.sections[event.section] ?? 0) + 1;
    if (event.click) data.clicks[event.click] = (data.clicks[event.click] ?? 0) + 1;
    const file = join(dir, day + '.json');
    writeFileSync(file + '.tmp', JSON.stringify(data) + '\n', { mode: 0o600 });
    renameSync(file + '.tmp', file);
  };
}

export function summarize(dir, start, end) {
  const summary = { start, end, visits: 0, sections: {}, clicks: {} };
  for (let date = start; date <= end; date = shiftDay(date, 1)) {
    const data = readDay(dir, date);
    summary.visits += data.visits;
    for (const group of ['aiRequests', 'aiReferrals']) {
      for (const [key, count] of Object.entries(data[group] ?? {})) {
        summary[group] ??= {};
        summary[group][key] = (summary[group][key] ?? 0) + count;
      }
    }
    for (const [key, count] of Object.entries(data.pages ?? {})) {
      summary.pages ??= {};
      summary.pages[key] = (summary.pages[key] ?? 0) + count;
    }
    for (const [key, count] of Object.entries(data.sections)) summary.sections[key] = (summary.sections[key] ?? 0) + count;
    for (const [key, count] of Object.entries(data.clicks)) summary.clicks[key] = (summary.clicks[key] ?? 0) + count;
  }
  return summary;
}

export function summarizeMonth(dir, month = dayKey().slice(0, 7), today = dayKey()) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('Mes inválido');
  const start = month + '-01';
  const next = new Date(start + 'T12:00:00Z');
  next.setUTCMonth(next.getUTCMonth() + 1);
  const last = shiftDay(next.toISOString().slice(0, 10), -1);
  if (start > today || start < shiftDay(today, -89)) throw new Error('Mes fuera de la ventana de datos completos');
  const end = last < today ? last : today;
  let monthlyBrowsers = 0;
  for (let date = start; date <= end; date = shiftDay(date, 1)) {
    monthlyBrowsers += readDay(dir, date).monthlyBrowsers ?? 0;
  }
  return { ...summarize(dir, start, end), month, monthlyBrowsers };
}
