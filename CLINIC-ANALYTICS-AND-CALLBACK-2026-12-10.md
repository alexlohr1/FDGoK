# Clinic website update · December 10, 2026

## Ready to deploy
- The seven confirmed legacy routes return a permanent redirect directly to their existing, same-language service or blog page. Existing rules are preserved.
- “Request an appointment” / “Solicita una cita” replaces the instant-booking wording. The site still only requests a callback.
- Contact method appears before contact details. Only the selected method is required; both stay editable. Secondary details are included if provided and omitted if blank. The existing Formspree endpoint is retained. No form values are sent to Analytics.
- The browser emits two separate **local events** with no payload: `fdg:phone_tap` and `fdg:callback_success`. The latter fires only on acknowledged success. They are testable hooks; the ZIP does not send them to Google, store them, or add any patient tracking service. Count actual callbacks in the clinic's existing approved workflow, not from phone clicks.

## Google Analytics rollout
GA4 ID `G-6E9FHMH433` is enabled only after a visitor explicitly opts in on `/office-information.html` or `/es/informacion-de-la-oficina.html`. These standalone pages have only office hours, street address and clinic identity; they have no forms, contact buttons, treatments, prices, patient content, maps embed or external links. All other pages intentionally omit the Google tag. The homepages link to these information pages without referring-page metadata. Preview hosts stay disabled. Appointment, call and callback events are never sent to Google.

Before your production rollout, turn off **Enhanced Measurement** for this GA4 web stream and verify Google Signals, ads personalization, and any linked advertising integrations are off or excluded for this stream. The site code explicitly opts out of automatic page views and advertising signals and sends its own single page view after opt-in. Make sure the clinic's privacy notice reflects the deployed configuration. [Google's healthcare guidance](https://support.google.com/analytics/answer/13297105) explains its restrictions.

After deployment, verify on the clinic domain that declining produces no Google Analytics request, opting in on an office-information page creates a page view in the matching GA4 stream, and treatment/contact/home pages do not load the tag. Measure callback outcomes separately in the clinic's approved workflow. The ZIP is not a live deployment or a claim that data has already reached Google.
