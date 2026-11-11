# Florida Dental Group of Kendall — November 2026 release

## Preview locally

1. Unzip the **entire** archive. Open a terminal in the folder containing `index.html` and `package.json`.
2. Close any previously running local development server (`Ctrl+C` in its terminal), so an old copy isn't left on port 5173.
3. Run `npm run dev`. No `npm install` is needed.
4. Open `http://localhost:5173/` (English), `http://localhost:5173/es/` (Spanish).
5. On the **first arrival to any page**, the modal automatically opens after two seconds. Add `?preview_offer=1` to force it during testing. Close it to see the animated bottom-right **Special Offer / Oferta especial** tooth-logo bubble; click the bubble to reverse the animation and reopen the modal. The bubble is available on every page.
6. Dismissal is shared across English/Spanish. After dismissal, any page initially displays the bubble instead of automatically opening the modal again for seven days. It never disables the bubble.

Opening `index.html` via file:// can be useful for layout, but always test on the local server before deployment; file:// paths and permissions are different.

## Deploy

- Upload the complete site contents to the existing **Vercel project already connected to www.floridadentalgroup.com**. Don't create an unrelated project or change GoDaddy DNS again.
- Verify this ZIP's `vercel.json` is applied. Test old URL redirects and both homepage language versions after deployment.
- `robots.txt` and `sitemap.xml` still reference the production www domain and include the 36 canonical pages.
- The $50 cleaning-and-exam offer needs clinic approval of clinical inclusions, limitations, pricing and advertising terms before publication.
- **Office hours are displayed as Mon–Sat, 9 AM–5 PM ET (as on the clinic's current site): confirm they are still correct.**
- Both contact pages now submit **general contact requests via Formspree**. They do not automatically book appointments; the team must follow up. Read `FORMSPREE-INTEGRATION.md` for the critical HIPAA/BAA review required before live patient use. Test Outlook sending and receiving after the earlier DNS change.

## Direct phone buttons

- Call only: (305) 735-2888 — `tel:+13057352888`
- SMS: (786) 238-4438 — `sms:+17862384438` with language-specific prefilled message

See `SITE-SEO-AUDIT-2026-11.md` and `MODAL-CHANGELOG.md` for what was tested and remaining tasks.
