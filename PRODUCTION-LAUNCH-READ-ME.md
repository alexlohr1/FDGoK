# Production update guide — Florida Dental Group of Kendall

**This is an update to an existing live Vercel project. It is not a new domain migration.**

1. Preview locally with `npm run dev` in the extracted folder; open http://localhost:5173/ and http://localhost:5173/es/.
2. Confirm the $50 popup in each language after 2 seconds and test call/text buttons on a phone.
3. Deploy the extracted folder contents to the **existing production Vercel project** for `www.floridadentalgroup.com`.
4. Check that the Vercel deployment is production and redirects are applied.
5. Confirm `/favicon.ico`, `/favicon-48.png`, `robots.txt`, `sitemap.xml`, and the old `/dental-implant`, `/financing`, `/dentures`, `/smile-design`, `/oral-surgery`, `/bridges-crowns` URLs.
6. Check English/Spanish homepage, team/about pages, contact and authentic patient results.

**Limitations:** The contact pages send general contact requests to Formspree, but there is no direct appointment booking or confirmation backend. HIPAA/BAA suitability must be verified before accepting patient submissions. Validate promotional restrictions and clinical claims with the practice before publishing. Google indexing, rankings, maps position and favicon changes are outside the package and can take time. Email routing depends on the existing hosting/mail provider and should be separately verified.
