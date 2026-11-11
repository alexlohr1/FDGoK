# Current verification checklist — Florida Dental Group of Kendall

This checklist supersedes the original pre-migration instructions. The website has already moved to Vercel; do not repeat the domain migration.

## Package checks
- 36 English/Spanish HTML pages and matching sitemap URLs.
- 29 Vercel redirect rules, preserving legacy Google sitelinks.
- Local favicon links and 2-second cleaning offer; patient cases preserved.
- Separate phone and SMS numbers; bilingual labels.
- Unique titles/descriptions; EN/ES canonicals and hreflang; Dentist and Service JSON-LD.
- Local development: `npm run dev` then http://localhost:5173/.

## Production checks still required
1. Verify the latest Vercel deployment is Production on the existing www domain.
2. Verify 308 apex-to-www, HTTPS, sitemap, robots and all important 301/308 redirects via a browser or production HTTP tester.
3. Confirm the new favicon is accessible at `/favicon.ico` and `/favicon-48.png` (Google's search icon may lag recrawling).
4. Confirm the $50 offer terms with the clinic before publication; avoid claiming X-rays, deep cleaning, patient-category eligibility, or an expiration date.
5. Test phone and SMS actions on real phones, and Outlook incoming/outgoing mail following the earlier DNS change.
6. Verify real Formspree notification delivery for both contact languages with dummy details *after compliance review*; the contact request does not confirm an appointment.
7. Review Google Business Profile categories and services; independently verify provider credentials, hours, insurance and location details.
8. Verify Core Web Vitals, mobile display, keyboard access and performance in the real deployment.
9. Monitor Google Search Console: indexed URLs, old URL redirect errors, nonbranded impressions and clicks.

See `SITE-SEO-AUDIT-2026-11.md` for limitations and detailed audit results.
