/* First-party hooks only: no storage, network, URL, field values, or identifiers. */
(() => {
  'use strict';
  const emit = name => document.dispatchEvent(new Event(name));
  document.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    const link = event.target instanceof Element && event.target.closest('a[href^="tel:"]');
    if (link) emit('fdg:phone_tap');
  });
})();
