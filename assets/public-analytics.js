/* Optional GA4 for explicitly approved public informational pages only.
 * No Google requests until the visitor opts in on a public office-info page.
 * Read CLINIC-ANALYTICS-AND-CALLBACK-2026-12-10.md before enabling.
 */
(() => {
  'use strict';
  const approvedPublicPaths = Object.freeze(['/office-information.html', '/es/informacion-de-la-oficina.html']);
  const enabled = true;
  const measurementId = 'G-6E9FHMH433';
  const english = document.documentElement.lang !== 'es';
  const allowedPath = /^\/(?:office-information\.html|es\/informacion-de-la-oficina\.html)$/;
  if (!enabled || !['www.floridadentalgroup.com', 'floridadentalgroup.com'].includes(location.hostname) ||
      !allowedPath.test(location.pathname) || !approvedPublicPaths.includes(location.pathname) ||
      document.querySelector('[data-formspree-contact]')) return;

  const storageKey = 'fdg_public_analytics_consent';
  const read = () => { try { return localStorage.getItem(storageKey); } catch { return null; } };
  const save = value => { try { localStorage.setItem(storageKey, value); } catch { /* optional storage */ } };
  let started = false;
  let granted = false;
  // Never populate a shared data layer with form or contact activity.
  const layer = 'fdgPublicPageViews';
  const callTag = function () { (window[layer] ||= []).push(arguments); };
  function start() {
    granted = true;
    window['ga-disable-' + measurementId] = false;
    if (started) {
      callTag('consent', 'update', {analytics_storage: 'granted'});
      return;
    }
    started = true;
    callTag('consent', 'default', {ad_storage:'denied', ad_user_data:'denied',
      ad_personalization:'denied', analytics_storage:'granted'});
    callTag('js', new Date());
    const publicUrl = 'https://www.floridadentalgroup.com' + location.pathname;
    callTag('config', measurementId, {
      send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location:publicUrl, page_referrer:'', ignore_referrer:true, page_title:english ? 'Clinic information' : 'Información de la clínica'
    });
    callTag('event','page_view',{page_location:publicUrl,page_referrer:''});
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId + '&l=' + layer;
    document.head.append(tag);
  }

  const controls = document.createElement('details');
  const summary = document.createElement('summary');
  const allow = document.createElement('button');
  const decline = document.createElement('button');
  const status = document.createElement('span');
  summary.textContent = english ? 'Optional analytics preferences' : 'Preferencias de analítica opcional';
  allow.type = decline.type = 'button';
  allow.textContent = english ? 'Allow optional analytics' : 'Permitir analítica opcional';
  decline.textContent = english ? 'Do not allow' : 'No permitir';
  status.setAttribute('role','status');
  function refresh() {
    status.textContent = granted ? (english ? ' Optional analytics allowed.' : ' Analítica opcional permitida.')
                                 : (english ? ' Optional analytics off.' : ' Analítica opcional desactivada.');
  }
  allow.addEventListener('click', () => { save('yes'); start(); refresh(); });
  decline.addEventListener('click', () => {
    save('no');
    granted = false;
    window['ga-disable-' + measurementId] = true;
    if (started) callTag('consent', 'update', {analytics_storage:'denied'});
    refresh();
    if (started) location.reload();
  });
  controls.append(summary, allow, ' ', decline, status);
  (document.querySelector('footer') || document.body).append(controls);
  if (read() === 'yes') start();
  refresh();
})();
