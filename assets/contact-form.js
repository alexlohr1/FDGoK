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
  const method = form.querySelector('[name="contact_method"]');
  const strings = es ? {
    success: '¡Recibimos tu solicitud! Nuestro equipo se comunicará contigo. Tu cita aún no está confirmada.',
    error: 'No pudimos enviar tu solicitud. Inténtalo otra vez o llama al (305) 735-2888.',
    phone: 'Si prefieres que te llamemos, ingresa un número de teléfono.',
    loading: 'Enviando…'
  } : {
    success: 'Your request was received! Our team will contact you. Your appointment is not yet confirmed.',
    error: 'We could not send your request. Please try again or call (305) 735-2888.',
    phone: 'Please enter a phone number if you prefer a phone call.',
    loading: 'Sending…'
  };
  const notify = (message, kind) => {
    status.textContent = message;
    status.dataset.state = kind;
  };
  method.addEventListener('change', () => {
    if (method.value !== 'Phone') phone.setCustomValidity('');
  });
  phone.addEventListener('input', () => phone.setCustomValidity(''));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (method.value === 'Phone' && !phone.value.trim()) {
      phone.setCustomValidity(strings.phone);
      phone.reportValidity();
      return;
    }
    phone.setCustomValidity('');
    notify('', '');
    button.disabled = true;
    button.textContent = button.dataset.loadingLabel || strings.loading;
    form.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (!response.ok) throw new Error('Formspree returned status '+response.status);
      form.reset();
      notify(strings.success, 'success');
    } catch (error) {
      // Avoid including user data in logs or in analytics.
      console.warn('Contact request failed:', error.message);
      notify(strings.error, 'error');
    } finally {
      form.removeAttribute('aria-busy');
      button.disabled = false;
      button.textContent = button.dataset.submitLabel;
    }
  });
})();
