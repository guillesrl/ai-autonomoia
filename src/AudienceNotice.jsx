import React, { useEffect, useState } from 'react';

const endpoint = '/api/audience';
const privacy = { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' };
const observed = new Set();
let visitSent = false;

function send(event) {
  fetch(endpoint, {
    ...privacy, method: 'POST', keepalive: true,
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(event),
  }).catch(() => {});
}

export function AudienceNotice({ page = null }) {
  const [enabled, setEnabled] = useState(false);
  const [dismissed, setDismissed] = useState(false);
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

  if (!enabled || dismissed) return null;
  return (
    <aside className="audience-notice" aria-label="Estadísticas de la web">
      <p>Medimos visitas, secciones vistas y clics en conjunto para mejorar la web. Sin cookies. <a href="/privacidad#audiencia">Más información</a></p>
      <button type="button" aria-label="Cerrar aviso de estadísticas" onClick={() => setDismissed(true)}>×</button>
    </aside>
  );
}
