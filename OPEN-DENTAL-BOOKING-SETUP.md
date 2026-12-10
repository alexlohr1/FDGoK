# Open Dental booking integration — REQUIRED activation steps

This build includes the live-calendar container and visit-type selector on **contact.html** and **es/contact.html**. It does **not** invent appointment slots and is **not** connected to a live Open Dental account yet. A user sees a truthful callback fallback until activation.

## Why Open Dental Web Sched?

Open Dental officially supports the hosted **Web Sched New Patient** scheduling calendar in a website iframe. Unlike a homemade browser calendar, it reads the real Open Dental schedule, uses configured appointment types and operators, and writes confirmed appointments into Open Dental. No Open Dental API keys or patient details should be sent into this static website.

Official documentation:
- https://www.opendental.com/manual/webschednewpatsetup.html
- https://www.opendental.com/manual/webschedadvanced.html
- https://www.opendental.com/manual/definitionswebschednewpatappttypes.html
- https://www.opendental.com/manual/webschedexistingpatsetup.html

## Activate with the clinic's Open Dental administrator

1. In the desktop Open Dental application, go to **Setup → eServices → Web Sched New Patient**. Verify whether the clinic's Web Sched feature is licensed/enabled. There may be an additional eServices subscription charge; confirm with Open Dental.
2. Configure actual **provider schedules**, **operatories**, **appointment lengths**, allowed dates, and **Prevent Double Booking**.
3. Under **Web Sched New Pat Appt Types**, configure ONLY the following categories as appropriate, with proper procedure codes and chair time:
   - Cleaning / preventive visit (office must determine whether first visits can be cleaned immediately)
   - Routine dental examination
   - Veneers consultation (evaluation only)
   - Smile Design consultation (evaluation only)
   - Other treatment consultation (implants, restorative, etc., evaluation only)
   Do not offer direct online booking for veneer placement, oral surgery, complex dental treatment or procedures without clinician scheduling control.
4. Enable staff notifications, patient confirmations and optional identity-verification settings. Test holiday hours and blockouts. The clinic is **closed Saturdays**.
5. In **Setup → eServices → Advanced**, copy the clinic's **Scheduling URL**. It is hosted at patientviewer.com and looks like `https://www.patientviewer.com/?RSID=...&CID=...&C=...` (example format ONLY — never use the sample IDs).
6. In `/assets/booking-config.js`, paste the actual **Web Sched New Patient URL** into `newPatientUrl`. Optionally configure **Existing Patient Web Sched** and add its corresponding URL into `existingPatientUrl`.
7. Redeploy the site, open `/contact.html#online-booking` and `/es/contact.html#online-booking`, choose each visit category, click the live-calendar button, then book an approved non-real/test case using the method approved by the clinic. Confirm that the chosen slot appears correctly in Open Dental and notifications work. Verify mobile behavior.

### Important: Visit categories on the website do not preselect Open Dental's reasons

The five buttons on the website organize choices visually. Patients select the corresponding **appointment reason INSIDE Open Dental Web Sched**; Open Dental—not the website—controls what can actually be booked. There is no unverified appointment-reason URL parameter or guessed available slots. If categories are unavailable in Web Sched, remove/disable them in the website and configure them in Open Dental.

## Security and privacy

- Never put Open Dental API keys, passwords, session tokens, or patient records in frontend JavaScript or Git.
- The iframe is an official Open Dental–supported scheduling interface, not a custom backend or Formspree workaround.
- Keep the existing Formspree contact form separate; it is only a **general request**, not appointment booking. Verify HIPAA/BAA considerations before using it for any patient-related information. Do not request clinical details through Formspree.
- Confirm the patientviewer.com hosting domain and data-processing/security arrangements with Open Dental and the clinic before production use. Confirm appropriate privacy policy and any analytics/tracking consent.
- The new `booking.js` only loads HTTPS patientviewer.com links. Change this restriction only after verifying an official alternate domain and its safety.
- Verify existing weekday operating hours and **Saturday closure** in Open Dental and the website.

## Pre-publication clinic approvals for December specials

Confirm the responsible Florida-licensed dentist, precisely defined ADA service descriptions/procedure codes, fee-advertisement disclosures, dates, and details of all promotions before public launch. Confirm that the $3,499 Smile Design package **actually includes the enumerated items at the minimum price** or edit the inclusions appropriately. Confirm the scope of $49 exam/X-rays and whether cleaning is clinically appropriate. Promotions currently show December 1–31, 2026, and **must be changed if clinic approval differs**. Photographs are illustrative, not patient outcome evidence.

## Before deployment: verify

- Cross-language links and phone numbers: calls (305) 735-2888; SMS (786) 238-4438.
- Page URLs `/promotions.html`, `/es/promotions.html`, `/contact.html`, `/es/contact.html`.
- Saturday is closed; no online slots Saturday; office verify weekday hours.
- Check Vercel redirects and new sitemap URLs.
- Confirm real Web Sched URL in `/assets/booking-config.js` and test a booking before claiming that online booking is live.
