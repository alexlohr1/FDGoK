# Formspree contact forms — Florida Dental Group of Kendall

## Technical implementation
- Static HTML + Vanilla JavaScript (no React, no bundler, no external JS library).
- English: `/contact.html`; Spanish: `/es/contact.html`.
- Endpoint: `https://formspree.io/f/mwloebrd` via POST.
- AJAX handler: `/assets/contact-form.js`.
- Progressive fallback: HTML form POST submits if JS is disabled.
- The user sees an explicit success message ONLY on a successful HTTP 2xx response.
- Failures keep entered values and show a bilingual retry/call message.
- Input fields: name and email required; phone optional unless phone callback selected; optional preferred day/time, plus an optional 600-character `message` field for general requests/questions. The prompt explicitly prohibits symptoms, diagnoses, treatment details, medical history or other sensitive health information. This is not a medical intake form.
- No form values are transmitted to analytics or printed to the browser console.
- Honeypot `_gotcha` provides a basic spam deterrent.

## IMPORTANT — PRIVACY / HIPAA REVIEW BEFORE LIVE USE
Because this is a dental practice, even apparently ordinary appointment/contact details can qualify as individually identifiable health information in context. Do **not** assume ordinary Formspree is HIPAA-compliant. Before publicly accepting patient inquiries, obtain confirmation from Formspree about appropriate HIPAA support and a signed BAA where required, or switch to a compliant intake platform. This form warns visitors not to submit symptoms, diagnoses, medical history and treatment details, but the optional text field cannot technically prevent a visitor from including them but this is *not* a substitute for compliance review. Check the Formspree recipient inbox, retention rules, spam/notification settings, and the privacy notice.

## Test checklist
1. Run `npm run dev`; test `/contact.html` and `/es/contact.html`.
2. Test both success and error flows using a browser request mock (no real patient information).
3. With compliance approval, perform one real submission using dummy details; confirm it arrives in Formspree dashboard and intended clinic inbox.
4. In Formspree, restrict origin to `floridadentalgroup.com` after verifying live delivery; local development requests may be filtered after this.
5. Check both confirmation messages: they mean request received, **not appointment booked**.

## Offer popup
Auto-opens after 2 seconds on first arrival to any page. Closing remembers dismissal for 7 days, and the floating bubble lets visitors reopen it. `?preview_offer=1` bypasses dismissal for testing.
