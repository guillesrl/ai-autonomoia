import React, { useEffect, useState } from 'react';
import { aiReferral } from '../lib/ai-traffic.mjs';

const endpoint = '/api/audience';
const privacy = { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' };
const observed = new Set();
let visitSent = false;
const monthFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Andorra', year: 'numeric', month: '2-digit',
});
const monthlyKey = 'guillers-audiencia-mes';
const monthNow = () => monthFormat.format(new Date());

function countBrowserThisMonth(setCounted) {
  const month = monthNow();
  const record = () => {
    try {
      if (window.localStorage.getItem(monthlyKey) !== month) {
        // Only the calendar month stays on this device; never a visitor ID.
        window.localStorage.setItem(monthlyKey, month);
        send({ monthlyBrowser: true });
      }
      setCounted(true);
    } catch {
      // Storage disabled: do not count a browser that we cannot deduplicate.
    }
  };
  if (navigator.locks?.request) {
    navigator.locks.request(monthlyKey, record).catch(() => {});
  } else {
    record();
  }
}

function send(event) {
  fetch(endpoint, {
    ...privacy, method: 'POST', keepalive: true,
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(event),
  }).catch(() => {});
}

export function AudienceNotice({ page = null }) {
  const [enabled, setEnabled] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [counted, setCounted] = useState(false);
  useEffect(() => {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
    const ctl = new AbortController();
    fetch(endpoint, { ...privacy, signal: ctl.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (!ctl.signal.aborted) setEnabled(data?.enabled === true); })
      .catch(() => {});
    return () => ctl.abort();
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const markVisit = () => {
      if (visitSent || document.visibilityState !== 'visible') return;
      visitSent = true;
      send({ visit: page ?? true });
      const source = aiReferral(document.referrer, window.location.href);
      if (source) send({ aiReferral: source });
    };
    const click = (e) => {
      if (!e.isTrusted || document.visibilityState !== 'visible') return;
      const target = e.target instanceof Element && e.target.closest('[data-audience-click]');
      if (target) send({ click: target.dataset.audienceClick });
    };
    markVisit();
    document.addEventListener('visibilitychange', markVisit);
    document.addEventListener('click', click, true);

    const timers = new Map();
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        clearTimeout(timers.get(entry.target));
        timers.delete(entry.target);
        const key = entry.target.dataset.audienceSection;
        if (!entry.isIntersecting || observed.has(key)) continue;
        timers.set(entry.target, setTimeout(() => {
          timers.delete(entry.target);
          if (document.visibilityState !== 'visible' || observed.has(key)) return;
          observed.add(key);
          send({ section: key });
          observer.unobserve(entry.target);
        }, 700));
      }
    }, { rootMargin: '-30% 0px -30% 0px' }) : null;
    const refresh = () => {
      observer?.disconnect();
      for (const timer of timers.values()) clearTimeout(timer);
      timers.clear();
      if (document.visibilityState === 'visible')
        document.querySelectorAll('[data-audience-section]').forEach(el => {
          if (!observed.has(el.dataset.audienceSection)) observer?.observe(el);
        });
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      observer?.disconnect();
      for (const timer of timers.values()) clearTimeout(timer);
      document.removeEventListener('visibilitychange', markVisit);
      document.removeEventListener('visibilitychange', refresh);
      document.removeEventListener('click', click, true);
    };
  }, [enabled, page]);

  useEffect(() => {
    if (!enabled) return;
    try { setCounted(window.localStorage.getItem(monthlyKey) === monthNow()); } catch {}
  }, [enabled]);

  if (!enabled || dismissed) return null;
  return (
    <aside className="audience-notice" aria-label="Estadísticas de la web">
      <div>
        <p>Medimos visitas, secciones vistas y clics en conjunto. Sin cookies. <a href="/privacidad#audiencia">Más información</a></p>
        {counted ? <p className="audience-month-status" role="status">Navegador contado este mes.</p> : (
          <button type="button" className="audience-month-button" onClick={() => countBrowserThisMonth(setCounted)}>
            Contar este navegador este mes
          </button>
        )}
      </div>
      <button type="button" aria-label="Cerrar aviso de estadísticas" onClick={() => setDismissed(true)}>×</button>
    </aside>
  );
}
