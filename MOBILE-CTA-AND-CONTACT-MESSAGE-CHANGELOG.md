# Mobile Spanish CTA & Contact Inquiry Field Update — November 2026

## Changes
- Added a Spanish fixed bottom call CTA to **all 18 Spanish pages**: “Llama a nuestra clínica en Kendall”, calling **(305) 735-2888**.
- Kept all 18 English mobile call CTA buttons unchanged.
- Added a full-width optional general question box to both English and Spanish contact forms (`name="message"`, 600-character limit).
- Both fields are sent through the existing Formspree POST/AJAX handler to `https://formspree.io/f/mwloebrd`, along with the existing contact fields.
- The English and Spanish forms display a direct instruction not to provide symptoms, diagnoses, treatment details, medical history or other sensitive health information.
- Preserved the first-visit 2-second offer modal, closing/reopening animation, seven-day dismissal behavior, pop-up call/text numbers, website content and existing SEO configuration.

## Important privacy decision
Because this is a dental practice, even general appointment requests linked to identifying information may fall under HIPAA requirements. An open text field makes inadvertent submission of protected health information more likely. Do not put this Formspree integration into patient-facing production use until the clinic verifies an appropriate Formspree HIPAA arrangement/BAA where required, or replaces it with a compliant form provider. Client-side warnings are **not** a substitute for a compliant workflow.

## Quick test
1. `npm run dev` in the extracted website directory.
2. On mobile view, open `/es/`, `/es/contact.html`, and `/es/services/smile-design.html`: the fixed button should appear along the bottom with translated text and dial `(305) 735-2888`.
3. Open `/contact.html` and `/es/contact.html`: enter a general, nonmedical question and confirm the textarea is included in the Formspree request payload.
4. Test both AJAX success and failure states using mocked responses, and test genuine Formspree delivery using fictitious data **only after privacy review**.
5. Verify popup auto-opens after 2 seconds for first arrival, can be dismissed into a floating bubble, and can be reopened by tapping the bubble.
