# Florida Dental Group of Kendall — SEO & QA audit (November 10, 2026)

## Source-level findings after this update

| Test | Result |
| --- | --- |
| English and Spanish HTML pages | **36** |
| Canonical URLs matching sitemap | **36/36** |
| Distinct page titles and descriptions | **36/36** |
| Exactly one H1 per page | **36/36** |
| `hreflang` en/es/x-default present and reciprocal | **36/36** |
| Missing local linked scripts, CSS, favicons or HTML | **0 found** |
| Missing images referenced in `data-image` | **0 found** |
| Existing Vercel old-URL redirects / valid destinations | **29/29** |
| Service JSON-LD / BreadcrumbList JSON-LD | **24 / 24** |
| Dentist JSON-LD with business hours and logo | **2 homepage variants** |
| English and Spanish native modal at desktop/mobile | **4/4 passed** |
| Native modal Escape, close X, outside-click | **passed** |
| Optimized non-patient image derivatives | **36 WebP files** |
| Patient before-and-after originals | **kept untouched** |
| Khristy spelling on bilingual team pages | **retained** |

The new optimized WebP derivatives total approximately **3.04 MiB**, versus **16.82 MiB** for the 36 corresponding original non-patient photos (about **82% smaller**). Originals remain packaged as fallbacks. Images are loaded via CSS background image in the current design. A future conversion to semantic `<img>` elements, alt text, widths/heights and responsive `srcset` can further improve image discovery and stability, but needs careful layout QA.

## Changes actually made

1. Eliminated the body transform / stacking bug and replaced the modal with the native top-layer `<dialog>`.
2. Added office-hours wording in English and Spanish, using the hours already published on the clinic site (Mon–Sat 9–5 ET; please re-confirm with management).
3. Added `openingHoursSpecification` and logo to the homepage's Dentist JSON-LD entities. No unverified credentials, treatments, star ratings, or outcomes were fabricated.
4. Added a coherent English/Spanish `BreadcrumbList` schema to all 24 treatment pages, following Home/Inicio → Services/Servicios → Treatment.
5. Rewrote 5 generic or awkward English page descriptions and tightened the Results page title.
6. Created WebP versions of 36 non-patient images and updated the image loader with original-image fallback. Kept all six consented before/after originals untouched and preserved the no-stock-fallback rule for patient results.
7. Preloaded the optimized hero team image on English and Spanish homepages. Preserved 36-page sitemap, canonical tags, existing hreflang, favicon assets and 29 redirect rules.

## Ranked next steps for stronger Google visibility

**P0 — Protect existing patient inquiries.** Verify the Vercel production redirects for all old Google sitelinks; check `www`/HTTPS/canonical, primary content, phone and text links; verify Outlook email sends and receives after the DNS migration. Contact forms still launch a **draft** in the visitor's mail client, not an appointment submission. Replace with a secure, properly configured booking/contact workflow and a clear confirmation step before buying more traffic.

**P0 — Confirm the $50 offer terms.** Before promoting, the clinic should confirm whether the cleaning is routine/prophylaxis, whether exam and X-rays are included or excluded, necessary qualifications, insurance limitations and any required Florida dental advertising disclosures. The popup does **not** make statements about new/existing patient status.

**P1 — Google Business Profile.** Confirm actual primary category, address, Mon–Sat opening hours, holiday hours, appointment URL, clinic photos, services and phone, and respond to legitimate reviews with patient privacy in mind. Local search visibility depends on **relevance, distance and prominence**; no site change guarantees #1 rankings.

**P1 — Original, dentist-reviewed content and credibility.** Improve treatment pages with verified clinician names and credentials, informed treatment explanations, candid FAQs, expected consultation steps and genuine first-party photos. Include verified office team biographies and meaningful local service information. Do not invent testimonials, outcomes, licenses or prices.

**P1 — Conversion / Analytics (next phase).** After the UI is approved, install consent-aware GA4/Google Tag Manager and Google Ads conversion tracking where appropriate: homepage popup impressions, call taps, SMS taps, form launches, successfully submitted leads (only with a real backend). No patient medical details or sensitive data should be sent to analytics tools. Compare leads with Search Console non-branded queries.

**P2 — Further performance and visual SEO.** Run a live PageSpeed Insights/Lighthouse mobile test. Replace remaining background-only images with meaningful `<img>` markup and responsive image sources, preserving real results imagery. Check real LCP/INP/CLS, CLS sources, mobile viewport layout, and whether fonts load efficiently.

**P2 — Legitimate local prominence.** Earn accurate listings and relevant local links; seek genuine patient Google reviews without incentives. Prioritize Kendall and nearby service queries first, rather than assuming a single site can become #1 for generic “dentist Miami” from every neighborhood.

## Important SEO tradeoff: automatically opening modal

A full-screen blurred backdrop with a modal that opens after only **2 seconds** is the desired creative behavior, but it can be intrusive to mobile visitors and Google Search's page-experience guidance. The card can be dismissed and appears only after a delay, but this **does not eliminate the risk**. After launch, monitor mobile engagement and organic impressions; a tap-to-open banner or a less obstructive mobile promotion would be safer if rankings are the top objective.

## Limitations

This is a **source-code, synthetic full-CSS Chromium, and localhost HTTP smoke-test audit**. It is not a fresh Google crawler pass, live Vercel deployment audit, licensed dentistry legal review, mobile-device usability certification, or ranking guarantee. Old Vercel previews may still be indexed; review canonical/indexing in Search Console. Confirm office hours and patient offer terms with clinic management.


## November 2026 Formspree / first-visit addendum
- Contact forms: both languages use vanilla JS Formspree AJAX (`/f/mwloebrd`), with progressive HTML POST fallback and bilingual success/error states. No `mailto:` submit handler remains.
- First-time visitor popup: opens after two seconds on any page, and after dismissal the persistent animated bubble remains usable on all pages.
- Live integrations and actual Formspree email delivery still require testing; privacy and HIPAA/BAA suitability require explicit clinic/provider verification.
- These changes do not independently guarantee indexation, local pack visibility or higher Google rankings.
