# Centered modal bug fix — November 10, 2026

## Root cause (reproduced)

The previous `body.page-ready` animation applied a transform to the document body. That created a containing block that displaced a descendant `position:fixed` overlay relative to the body rather than the viewport. As a result, the backdrop appeared but the offer card was positioned **far below the screen**. Isolated popup tests that omitted the full `style.css` failed to catch the issue.

## Fix

- Replaced `<aside>`-based overlay with the native HTML `<dialog>` element using `showModal()`, which renders in the browser's top layer above every header, floating button, or other stacking context.
- Removed the body transform animation (other per-section fade-in effects remain).
- Styled `dialog::backdrop` with full-screen blur and dimming.
- Kept 2-second delay, separate English/Spanish wording, 7-day dismissal, forced preview with `?preview_offer=1`, close X, Escape, click-outside dismissal and scroll restoration.
- Added clinic hours and guidance to call during office hours and text anytime.
- Correct numbers: call (305) 735-2888; SMS (786) 238-4438.

## Verification

Full-site CSS was embedded in a local, isolated Chromium render and tested in both languages at desktop 1366×768 and mobile 390×844. Dialog appeared in the visual viewport center above its blurred backdrop; page-center hit testing showed the dialog, not another page layer. Escape, X button and backdrop clicks closed it; scroll lock was restored. The local Node server separately returned 200 for both homepages, sitemap, favicon and optimized hero image, and routed an old URL to its new destination.

**Not certified:** deployment on Vercel, iOS/Android SMS handler behavior, offer compliance or changes to Google rankings. The Chrome `about:blank` test origin blocks localStorage for the other website script; on the normal local HTTP preview, localStorage is available.


## November 10 — Persistent animated offer bubble

- Added `assets/offer-widget.css` and `assets/offer-widget.js`, referenced by all 36 English/Spanish pages.
- The native top-layer dialog is now created by the shared script so it can reopen on all pages without changing its content or call/text behavior.
- The first site visit auto-opens the modal after two seconds on any page; later pages show the bubble immediately if dismissed within seven days.
- Dismissal (X, Escape, click outside) animates the dialog shrinking into the bottom-right tooth-logo **Special Offer / Oferta especial** pill. Clicking the pill expands the dialog back using the reverse animation.
- The bubble remains pinned while scrolling. On phones it stays above the existing fixed call bar. Dismissal is shared across languages and older dismissal keys are recognized.
- Reduced-motion users get a transition-free experience. The dialog remains above the whole page with `showModal()` and its native backdrop.
- Checked both desktop and mobile in English and Spanish in isolated browser test; HTML/CSS/JS source and local HTTP assets verified.
