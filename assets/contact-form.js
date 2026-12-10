/* Florida Dental Group of Kendall — bilingual Formspree contact requests.
 * Static site: no bundler and no API key. The endpoint is intended to be public.
 * General contact/scheduling logistics only; do not submit medical information.
 */
(() => {
  const form = document.querySelector('[data-formspree-contact]');
  if (!form) return;
  const es = form.dataset.language === 'es';
  const button = form.querySelector('[type="submit"]');
  const status = form.querySelector('[data-contact-status]');
  const phone = form.querySelector('[name="phone"]');
  const email = form.querySelector('[name="email"]');
  const method = form.querySelector('[name="contact_method"]');
  const strings = es ? {
    success: '¡Recibimos tu solicitud! Nuestro equipo se comunicará contigo. Tu cita aún no está confirmada.',
    error: 'No pudimos enviar tu solicitud. Inténtalo otra vez o llama al (305) 735-2888.',
    loading: 'Enviando…'
  } : {
    success: 'Your request was received! Our team will contact you. Your appointment is not yet confirmed.',
    error: 'We could not send your request. Please try again or call (305) 735-2888.',
    loading: 'Sending…'
  };
  const notify = (message, kind) => {
    status.textContent = message;
    status.dataset.state = kind;
  };
  const syncContactMethod = () => {
    const byPhone = method.value === 'Phone';
    for (const [input, active] of [[phone, byPhone], [email, !byPhone]]) {
      input.required = active;
      form.querySelector('label[for="' + input.id + '"] [data-required-marker]').hidden = !active;
    }
  };
  syncContactMethod();
  method.addEventListener('change', syncContactMethod);
  form.addEventListener('reset', () => setTimeout(syncContactMethod, 0));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    syncContactMethod();
    if (!form.reportValidity()) return;
    notify('', '');
    button.disabled = true;
    button.textContent = button.dataset.loadingLabel || strings.loading;
    form.setAttribute('aria-busy', 'true');
    try {
      const payload = new FormData(form);
      for (const input of [email, phone]) {
        if (!input.required && !input.value.trim()) payload.delete(input.name);
      }
      const response = await fetch(form.action, {
        method: 'POST',
        body: payload,
        headers: { 'Accept': 'application/json' }
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok === false || (Array.isArray(result?.errors) && result.errors.length)) {
        throw new Error('Contact endpoint did not confirm submission');
      }
      form.reset();
      syncContactMethod();
      notify(strings.success, 'success');
      document.dispatchEvent(new Event('fdg:callback_success'));
    } catch {
      notify(strings.error, 'error');
    } finally {
      form.removeAttribute('aria-busy');
      button.disabled = false;
      button.textContent = button.dataset.submitLabel;
    }
  });
})();
