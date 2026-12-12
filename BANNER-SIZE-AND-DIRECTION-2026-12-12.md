# Homepage Banner Update — December 12, 2026

- The six continuous image banners are approximately **3× wider** on desktop (up to 660px instead of 220px); the displayed image height grows proportionally.
- Tablet and mobile banners are larger while capped at 94% of viewport width to avoid unreadable cropping.
- The continuous image marquee still moves **right-to-left** and loops without slide-by-slide pauses; its duration is adjusted to keep a similar visual scrolling speed.
- The **Current Specials** ticker below the homepage hero now moves **left-to-right**, the opposite direction from the image banners.
- Banner clicks still open the contact page; homepage layouts in English and Spanish are preserved.
- Reduced-motion preferences and pause-on-hover behavior are preserved.

Deploy the ZIP only after previewing desktop and mobile on Vercel.


## Follow-up size change
The six promotional image cards are now 1.5× larger on desktop than in the previous build (desktop CSS from 510–660px to 765–990px). Scrolling duration increased proportionally to preserve approximate motion speed. Mobile cards remain capped at 94vw for usability. The lower Current Specials ticker still moves in its reversed direction.
