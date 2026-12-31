(() => {
  'use strict';
  const id = 'G-QQNWDCCFWW';
  const key = 'filbra.analytics.v1';
  const lifetime = 180 * 86400;
  const it = document.documentElement.lang.startsWith('it');
  const label = it ? 'Preferenze statistiche' : 'Analytics preferences';
  const disable = 'ga-disable-' + id;
  let active = false;
  function read() {
    try {
      const record = JSON.parse(localStorage.getItem(key));
      if (record && Date.now() < record.until && typeof record.ok === 'boolean') return record.ok;
    } catch {}
    return null;
  }
  function start() {
    if (active) return;
    active = true;
    window[disable] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_domain: 'none', cookie_expires: lifetime, cookie_update: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer.split(/[?#]/)[0]
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function stop() {
    window[disable] = true;
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
    }
    if (active) location.reload();
  }
  const prefs = document.createElement('button');
  prefs.type = 'button';
  prefs.textContent = label;
  prefs.style.cssText = 'background:none;border:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;padding:6px 0';
  document.querySelector('footer .net').append(prefs);
  const panel = document.createElement('aside');
  panel.setAttribute('aria-label', label);
  panel.id = 'analytics-choice';
  panel.hidden = true;
  panel.style.cssText = 'position:fixed;inset:auto 12px 12px auto;width:min(410px,calc(100vw - 24px));max-height:80vh;overflow:auto;box-sizing:border-box;z-index:10000;background:var(--paper,#faf8f2);color:var(--ink,#19392f);border:1px solid var(--line,#c9cabe);padding:16px;box-shadow:0 4px 24px #0002;font-size:15px;line-height:1.45';
  panel.textContent = it
    ? 'Se accetti, Google Analytics usa cookie per misurare visite, scorrimenti e clic sui link esterni. Puoi cambiare scelta in fondo alla pagina. La preferenza resta su questo dispositivo per 180 giorni. '
    : 'If you accept, Google Analytics uses cookies to measure visits, scrolling and outbound clicks. You can change your choice in the footer. Your preference is saved on this device for 180 days. ';
  const info = document.createElement('a');
  info.href = 'https://policies.google.com/technologies/partner-sites?hl=' + (it ? 'it' : 'en');
  info.textContent = it ? 'Come Google usa i dati' : 'How Google uses data';
  info.target = '_blank';
  info.rel = 'noopener noreferrer';
  panel.append(info);
  const buttons = document.createElement('div');
  buttons.style.cssText = 'display:flex;gap:12px;margin-top:12px';
  for (const ok of [false, true]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = ok ? (it ? 'Accetta' : 'Accept') : (it ? 'Rifiuta' : 'Decline');
    button.style.cssText = 'flex:1;background:transparent;color:inherit;font:inherit;border:1px solid currentColor;padding:9px;cursor:pointer';
    button.onclick = () => {
      try { localStorage.setItem(key, JSON.stringify({ok, until: Date.now() + lifetime * 1000})); } catch {}
      panel.hidden = true;
      if (ok) start(); else stop();
    };
    buttons.append(button);
  }
  panel.append(buttons);
  document.body.append(panel);
  prefs.onclick = () => { panel.hidden = false; buttons.firstChild.focus(); };
  function sync() {
    const choice = read();
    panel.hidden = choice !== null;
    if (choice === true) start(); else stop();
  }
  window.addEventListener('storage', e => { if (!e.key || e.key === key) sync(); });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
  sync();
})();
