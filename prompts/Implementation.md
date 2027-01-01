# Voyager Studio Home Page Recreation Blueprint

Inspected `https://www.voyagerstudio.in` at desktop 1440 and mobile 390, including computed CSS, DOM, full-page scroll, lazy-loaded assets, and interactive states. This document records the recreation plan only. No application code has been written yet.

The live site title is `Voyager software studio`. Its meta description is: “Custom CRMs, HRMS, billing systems, mobile apps, AI-integrated apps and websites, built by a Mumbai studio that stays with your software long after launch.” The declared theme color is `#eaeae7`, and the color scheme is light.

The inspection workspace contained only `app/favicon.ico`, `app/globals.css`, `app/layout.tsx`, and `app/page.tsx`. No repository files were modified during inspection.

---

## 1. Typography system

### Font stack and rendering

- Primary stack: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", Inter, "Inter Fallback", "Helvetica Neue", Arial, sans-serif`.
- Inter variable is loaded through Next font with weights 100–900. On non-Apple systems, the visible type is Inter.
- Doto and Plus Jakarta Sans 500 are loaded globally, but they do not appear visibly on the home page after the intro.
- Base weight is `400`.
- Base body size is `16px` with `24px` line height.
- `font-optical-sizing` is `auto`.
- Text uses antialiased smoothing.
- Headings use balanced wrapping.
- Paragraphs use pretty wrapping.

### Type tokens

- Display token: `clamp(3.5rem,11vw,11rem)`, line height `.92`, tracking `-.04em`.
  - Below `640px`, display size is overridden to `3rem`.
  - Measured sizes: `158.4px` at 1440, `100.32px` at 912, and `48px` at 390.
- H2 token: `clamp(2.25rem,5vw,4.5rem)`, line height `1`, tracking `-.03em`.
  - Measured sizes: `72px` at 1440, `45.6px` at 912, and `36px` at 390.
- Title token: `clamp(1.75rem,3.2vw,3rem)`, line height `1.05`, tracking `-.02em`.
  - Measured sizes: `46.08px` at 1440, `29.184px` at 912, and `28px` at 390.
- Lead token: `clamp(1.25rem,1.8vw,1.625rem)`, line height `1.3`, tracking `-.01em`.
  - Measured sizes: `25.92px` at 1440, `20px` at 912, and `20px` at 390.
- Meta token: `13px` with `17.55px` line height, or line height `1.35`.

### Component typography

- Logo text: `19px` mobile and `20px` desktop, weight `500`.
- Desktop navigation links: `16px`.
- Header CTA pill: `36px` high, `18px` horizontal padding, radius `999px`, `15px` text at weight `500`.
- Probe badge label: `13px`, weight `600`, tracking `.14em`, uppercase text “VOYAGER 1”.
- Probe badge subline: `12px`, line height `1.45`, tracking `.02em`, opacity `.70`.
- Footer giant wordmark: “Voyager”, weight `500`, size `30cqw`, line height `1`, tracking `-.05em`, centered, and nowrap.
- Preserve the curly apostrophe in “Let’s talk →” and “Let’s”.

### Copy treatment

- Hero headline is intentionally broken into three forced lines:
  - “Software that”
  - “goes the”
  - “distance.”
- Preserve exact capitalization, punctuation, arrows, and brand spelling from the section copy below.

---

## 2. Color palette

### Core design tokens

- `--color-ink: #0b0b0b`
- `--color-paper: #eaeae7`
- `--color-space: #04050b`
- `--color-signal: #1d3ee6`
- `--color-signal-soft: #4a6cff`
- `--color-cream: #eceae3`

### Derived surface colors

- Light-surface muted text uses ink at `60%`: `#0b0b0b99`.
- Light-surface hairline uses ink at `12%`: `#0b0b0b1f`.
- `.on-field` uses paper text, paper muted text at `64%`, and paper hairline at `18%`.
- `.invert-section` uses ink background, paper text, paper muted text at `62%`, and paper hairline at `16%`.
- Glass header uses `bg-paper/80`, `backdrop-filter: blur(24px)`, and a `1px` hairline bottom border.

### Field and background colors

- Desktop hero field combines a space-to-electric-signal cosmic gradient with a soft signal-soft blob, a signal-blue blob, and a dark space core.
- Mobile hero field uses a base gradient progressing from `space` through `#16289a` to `signal`, with a bottom mask over approximately `240px`.
- Footer field uses three diagonal signal-blue beams at `143deg` with alpha layers of `34%`, `52%`, and `24%`, plus dark top and bottom gradients.
- Giant footer wordmark uses signal blue at `52%` opacity, with a bottom mask fade beginning around `28%`.

---

## 3. Layout and grid architecture

### Breakpoints

- `sm`: `640px`
- `md`: `768px`
- `lg`: `1024px`
- `xl`: `1280px`
- `2xl`: `1536px`

### Root spacing variables

- `--page-x`: `16px`, `32px` at `md`, `48px` at `xl`.
- `--gutter`: `16px`, `24px` at `md`.
- `--section`: `120px`, `160px` at `md`, `200px` at `xl`.
- `--nav-h`: `64px`, `72px` at `md`.

### Grid system

- `.grid-12` uses `display:grid`, `grid-template-columns:repeat(12,minmax(0,1fr))`, and `column-gap:var(--gutter)`.
- `.px-page` applies horizontal padding with `var(--page-x)`.
- At 1440, content starts at `x=48` and spans `1344px`. Column width is `90px`, column gap is `24px`, and column 2 starts at `x=162`.
- There is no max-width cap through 1440.
- Most sections use top padding equal to `var(--section)`.
- The body uses `overflow-x:clip`.

### Page geometry at 1440

Total page height: `6388px`.

- Hero: `0–869`
- About: `869–2096`
- Build: `2096–3588`
- Work: `3588–4350`
- How: `4350–4862`
- Closing: `4862–5320`
- Footer: `5320–6388`

### Page geometry at 390

Total page height: `6245px`.

- Hero: `0–599`
- About: `599–1210`
- Build: `1210–3245`
- Work: `3245–4214`
- How: `4214–4783`
- Closing: `4783–5160`
- Footer: `5161–6245`

### Fixed chrome and z-index layers

- Header is fixed and occupies `72px` desktop and `64px` mobile. It is transparent at the top and becomes a glass bar after the hero threshold.
- Z-index order:
  - Fields: `-1`
  - Signal rail: `10`
  - Work hover preview: `30`
  - Header: `50`
  - Skip link: `70`
  - Intro preloader: `80`
  - Grain overlay: `85`

---

## 4. Section-by-section breakdown

### Intro preloader

- Fixed full-screen layer at `z-index:80`.
- Plays on a fresh load and tracks state through `html[data-intro="play|reveal|done"]`.
- Uses vertical `.vy-intro-band` panels, with 6 on desktop and a smaller subset on mobile.
- Each band contains a cosmic `.vy-intro-field` with radial gradients: a blue glow toward the upper right, dark space on the left, and a blue bottom glow.
- Each band also has a bottom `.vy-intro-edge` gradient.
- Giant custom SVG wordmark reads “Voyager” with viewBox `0 0 3874 965`. All strokes use `stroke-width:72`, round caps, and round joins. The wordmark is drawn as an outline.
- Probe SVG floats at `46px` on mobile and `60px` on desktop, with opacity `.90`.
- Bottom labels use `15px` text: “Voyager” on the left and “Mumbai, India” on the right.
- A grain overlay sits above the intro.
- On reveal, bands slide upward with stagger. Observed transforms ranged from roughly `-102px` to `-996px` as the page is exposed while hero mask-line titles rise.
- Observed total duration varied with loading, from roughly `1.2s` to `5s`.
- Planned target is a deterministic reveal of about `2.5–3s`.
- Skip the intro under reduced motion.

### Header

- Fixed full-width header, `72px` desktop and `64px` mobile.
- At the top of the page, the background is transparent.
  - Desktop uses ink text and a paper CTA pill with ink text.
  - Mobile uses white or paper text and a “Menu” button.
- After the hero threshold, the header becomes glass, text becomes ink, and the CTA pill becomes ink with paper text.
- Logo SVG uses viewBox `0 0 100 100`, circle `r=34`, stroke `8`, and dasharray `170 43.6`. Dot sits at `(77.5,29.1)` with `r=6.5`.
- Logo size is `30px` desktop and `26px` mobile. On hover, the inner group rotates `360°` over `.9s`.
- Desktop navigation links: Work `/#work`, About `/about`, Let’s talk `/contact`. Gap is `36px`.
- Mobile menu button toggles between “Menu” and “Close”. Text is `16px` at weight `500`, with a `44px` target and `aria-controls="mobile-menu"`.
- Nav link underline uses an after pseudo-element that scales from `scaleX(0)` to `scaleX(1)` over `.3s` with power3 easing. Transform origin switches from right to left.
- CTA pill hover uses a transparent background, pill-colored text, and a `1px` inset ring.
- Mobile menu is full-screen with a dark space-to-electric-blue gradient and white text. Header hairline remains visible.
- Mobile menu links are Work, About, and Contact, each around `62.4px` in size (`16vw`) at approximate `y=221`, `y=416`, and `y=610`, with hairlines.
- Mobile menu bottom includes a social icon row, email `voyagertalk@gmail.com`, “Mumbai, India”, and “Start a project →”.

### Hero

- Desktop H1 starts at `y=162`, spans columns 2–12, and is `1230px` wide.
- H1 has three forced lines in overflow-clipped wrappers: “Software that”, “goes the”, and “distance.”
- Each line rises into place over `.9s` with exponential easing, delayed by `80ms + index*70ms`.
- Lead sits at `x=160`, `y=733`, is `760px` wide, and is constrained to `50ch`.
- Desktop meta sits in columns 10–12, aligned to self-end, max `30ch`, in paper at `85%` opacity over the blue field.
- Probe badge is absolutely positioned at `left:calc(100% - 23.2vw)` and `top:17vw`.
- Probe badge icon is `80x58`. Copy reads “VOYAGER 1” and “Launched 1977. Still going.”
- Lower CTA reads “Start a project →”, uses `16px` text, is underlined, and has a `44px` target.
- Desktop hero section is `869px` high.
- Desktop `.vy-hero-field` is absolute, height `max(900px,64vw)`, and about `922px` at 1440. It masks from solid to transparent with a linear gradient beginning near `68%`.
- Desktop signal overlay is an SVG spanning width `1440px` and height `5320px` up to the footer, at `z-index:10`, with pointer events disabled.
- Dotted signal path: `M 362 670 C 716 670 908 574 1100 270`. Stroke uses an ink-to-paper gradient at `1.2px`, dash `2 7`, and animated dash offset of `18px` every `1.8s` in a linear loop.
- Rail path begins at `(362,670)`, runs horizontally left to `x=125`, turns through a `32px` corner to `(93,702)`, then runs downward. It loops around the Work CTA at center `y=4328`, continues toward closing at `y=5238`, corners to `(125,5270)`, and continues right to `x=1560`.
- Rail uses a `1.25px` round stroke and an ink-to-paper gradient, with visible gradient emphasis near `91.5%` and `94.2%` of page height.
- Scroll progress draws the rail path using a `stroke-dasharray` that grows from about `287px` to the full `6478px`, and moves an `r=4` dot along the path.
- Rail is hidden below `md`.
- Mobile hero uses `.on-field` with a dark cosmic gradient and paper text.
- Mobile H1 is `48px`.
- Mobile probe badge sits top-right, below navigation, with a `62x44` icon and right-aligned copy “VOYAGER 1” and “Since 1977.”
- Mobile meta is max `34ch` at `75%` opacity. It is followed by the lead, a hand-drawn underline squiggle SVG at `200x14`, and the CTA.
- Mobile has no signal rail. The hero field extends behind the start of the next image section to about `y=759`.
- A small white arc and dot appear near the bottom of the mobile closing section.

### About / image statement

- Desktop `.vy-haze` is an electric-blue blur field: blur `120px`, opacity `.55`, size `52vw x 46vw`, top `22%`, left `-4vw`.
- Image wrapper spans columns 5–12, has max-width `900px`, and is justified to the end.
- Base display size is `888x1027`. Natural image size is `1199x1387`.
- Asset: `/images/laptop-hand.jpg`.
- Alt text: “Two hands holding an open laptop showing a product website.”
- Scroll reveal clips the wrapper with an inset animation from roughly `5–8%` to `0`, while image scale moves from `1.06` to `1`. Measured at scroll `y=700`, inset was `5.06%` and scale was `1.025`. Reveal finishes by `y=1100`.
- Caption: “Most of what we make lives on a screen like this one, opened every working day.”
- Caption uses `13px` muted text, aligned left, max about `34ch`.
- On desktop, caption is bottom-aligned beside the image. On mobile, it sits below the image.

### What we build

- Background uses `.vy-topo` with `/patterns/topo.svg`, positioned at top `1600px`, height `2000px`, opacity `.05`.
- Topo pattern fades to paper over `220px` at the top and bottom.
- Desktop left block spans columns 2–4 at `x=162` and contains the H2 “What we build”, a muted paragraph constrained to `34ch`, and the link “About the studio →” pointing to `/about`.
- Right block spans columns 6–12 at `x=618`, width `774px`, and aligns vertically with the H2.
- At `lg`, the right block uses two inner columns, each `375px`, with a `24px` gap. Below `lg`, it uses one column.
- Subhead rows use `13px` meta text with a right-aligned descriptor and a bottom hairline:
  - “Software” / “The systems your business runs on”
  - “Brand & presence” / “How the world sees you”
- Capability items use top hairlines, title style at `46.08px`, and muted `16/24` descriptions constrained to `36ch`.
- Desktop capability rows are about `178px` apart.

#### Software items

- CRM systems — “A CRM built around how your sales team already works.”
- HRMS — “Hiring, attendance, leave and payroll in one system your HR team controls.”
- Billing systems — “Invoices, payments and records, built around the way you bill.”
- Mobile apps — “iOS and Android apps for your customers or your teams in the field.”
- AI-integrated apps — “Search, chat and automation added to software you already run.”
- Custom AI on your data — “AI that answers from your own documents and records, privately.”
- Websites — “Fast, considered websites that explain what you do and bring in enquiries.”

#### Brand & presence items

- Brand identity & cards — “Logo, colours and visiting cards that give your company its look.”
- Brand posts & creatives — “Posts, carousels and creatives designed in your brand colours and fonts.”
- X & LinkedIn handling — “Regular posting and replies on X and LinkedIn, handled for you.”

### Selected work

- Section header H2 spans columns 2–7.
- Right meta spans columns 9–12, right-aligned: “Recent launches. Each opens the live site.”
- List begins at `x=162`, spans columns 2–12, is `1230px` wide, and uses margin-top `64px` on desktop.
- Rows use a `[1fr auto]` grid, align to end, use a `24px` gap, and have vertical padding of `24px` mobile and `32px` desktop. Each row has a top hairline; the last row also has a bottom hairline.
- Work title uses heading style.
- Description uses `13px` muted text with margin-top `8px`.
- Year uses title style and tabular numerals.
- Row 1:
  - Title: “Ceragres”
  - Description: “Building materials retail, Quebec, Canada”
  - Year: “2026”
  - URL: `https://www.ceragres.ca/`
  - Opens in a new tab.
- Row 2:
  - Title: “Internest Realty”
  - Description: “International property brokerage, Hungary”
  - Year: “2026”
  - URL: `https://internestrealty.com/en/`
  - Opens in a new tab.
- Each external link needs screen-reader text stating “opens in a new tab”.
- Desktop hover behavior: title moves `x+12px` over `.5s` with exponential easing.
- Fixed preview sits at `z-index:30`, has aspect ratio `1.85`, and width `clamp(280px,24vw,420px)`, which is `346px` at 1440. It centers on the pointer and crossfades the image.
- Preview is enabled only when `hover:hover` and pointer is fine.
- Mobile and tablet use an inline `1.85:1` full-width thumbnail under each row.
- Thumbnail assets: `/projects/ceragres.png` (`2880x1556`) and `/projects/internest-realty.png` (`2880x1552`).
- After the list is the link “Start a project →” pointing to `/contact`.
- On mobile, the link is wrapped in a hand-drawn oval SVG at `155x44`.
- On desktop, the rail path loops around this CTA.

### How we work

- Left block spans columns 2–5 at `x=162` and contains the H2 plus muted body copy constrained to `44ch`: “No hand-off at the end and no disappearing act. The people who scope your project are the ones who build it, launch it and look after it.”
- Right accordion spans columns 7–12 at `x=732`, width `660px`.
- Accordion has four items, allows one item open at a time, and starts with all items closed.
- Rows use top hairlines; last row also uses bottom hairline.
- Trigger uses `20px` lead style, minimum height `44px`, and `20px` vertical padding. Measured height is about `66px`, with an `84px` pitch on desktop.
- Plus icon rotates `45°` into an × when open.
- Panel animates CSS grid rows from `0fr` to `1fr` over `.6s` with `cubic-bezier(.16,1,.3,1)`.
- Description uses `16/24`, muted text, max `52ch`, bottom padding `24px`, and right padding `40px`.
- Accordion copy:
  - Discover — “We learn your business first: who will use the software, how they work today and which numbers matter. You get a written scope and an estimate before anything is built.”
  - Build — “Design and development run in short cycles. Every week or two you see working software, not slides, and your feedback shapes what comes next.”
  - Launch — “We test with real users and real data, move you over from the old system, train your team and go live with us on call.”
  - Long haul — “After launch we stay. Support, fixes and new features continue for years, on a plan that matches how much you need us.”

### Closing CTA

- Desktop geometry: `4862–5320`. Mobile geometry: `4783–5160`.
- Uses `.vy-closing.on-field`.
- Full-bleed `.vy-closing-field` begins `60px`, `90px`, or `110px` above section top, depending on responsive state.
- Background uses signal blue with an 11-stop alpha mask fade, a bottom space gradient, a soft right blob at blur `120px`, opacity `.6`, and width `62vw`, plus a dark left core.
- Overall result transitions from paper to electric blue to space.
- Desktop probe badge sits at `x=1060`, `y=5072`, size `225x93`, right `10.8vw`.
- Badge icon is `93x67`. Copy reads “VOYAGER 1” and “Since 1977, still sending signals home.”
- Mobile probe icon is `52x30` at top-right, with no text.
- Desktop CTA sits at `y=5162`, uses white title style at `46.08px`, and reads “…mind? Let’s talk →” with “Let’s talk” underlined and followed by an arrow.
- CTA link target is `/contact`.
- Mobile CTA uses `28px` text, wraps onto two lines, and uses a hand-drawn underline SVG at `180x16`.
- Mobile also shows a small white arc and dot near the section bottom.

### Footer

- Root markup pattern: `<footer class="invert-section relative isolate overflow-hidden px-page pt-16 md:pt-24">`.
- Background is space with paper text.
- Height is `1068px` desktop and `1084px` mobile.
- Background `.vy-foot-field` uses three diagonal signal-blue beams and dark top and bottom gradients.
- Desktop content grid spans columns 2–11, from `x=162` to `x=1278`, total width `1116px`.
- Top row includes a `32px` logo mark with no wordmark and a tagline in title style constrained to `13ch`: “We go the distance with you.”
- Information columns:
  - Email label in muted `13px`, followed by mailto link `voyagertalk@gmail.com`.
  - Studio label, followed by “Mumbai, India” and a live `HH:MM IST` clock.
  - Pages label, followed by Work `/#work`, About `/about`, and Contact `/contact`.
- On mobile, email gets its own row while Studio and Pages sit side by side.
- Label “Follow Voyager” uses `13px` muted text.
- Social cards grid uses one column by default, two at `sm`, and four at `md`.
- Cards use hairline borders, minimum height `128px` with `16px` padding, and `176px` minimum height with `24px` padding at `md`.
- Cards include a `32px` icon, a `↗` arrow that moves `+4,-4` on hover, a leading name in lead style, and a `13px` muted handle.
- Hover and focus states use signal background with paper text over `300ms`.
- Social links:
  - Instagram: `@voyager.software` → `https://www.instagram.com/voyager.software/`
  - LinkedIn: `voyager1977` → `https://www.linkedin.com/company/voyager1977/`
  - X: `@voyager_studio_` → `https://x.com/voyager_studio_`
  - Facebook: `Voyager` → `https://www.facebook.com/profile.php?id=61597232747092`
- All social links open in a new tab and have aria-label format “Voyager on …”.
- Divider row shows “© 2026 Voyager” left in `13px` muted text and a `44x26` probe icon right.
- Giant wordmark spans all 12 columns and reads “Voyager”.
- Wordmark size is `30cqw`, about `403px` at 1440 and `250px` at 912.
- Wordmark uses weight `500`, tracking `-.05em`, centered alignment, nowrap, signal at `52%`, bottom mask fade, and margin `-.1em`.
- Wordmark is clipped at the page bottom.

---

## 5. Motion and micro-interaction

### Easing and transition defaults

- `--ease-out-power3: cubic-bezier(.215,.61,.355,1)`
- `--ease-out-expo: cubic-bezier(.16,1,.3,1)`
- Default transition: `150ms cubic-bezier(.4,0,.2,1)`

### Navigation and link interactions

- Header changes between transparent and glass states across hero threshold.
- Nav underline uses after pseudo-element `scaleX(0)` to `scaleX(1)` over `.3s` power3. Origin switches from right to left.
- CTA pill hover uses transparent background, pill-colored text, and inset `1px` ring.
- Logo hover rotates inner group `360°` over `.9s` power3.
- `.vy-link` uses inline-flex, centered alignment, gap `.5em`, and min-height `44px`.
- Link underline is `1px`, offset `.3em`, colored with current color, and transitions color over `.4s` power3.
- On hover, underline becomes transparent and arrow shifts `+.25em` over `.5s` exponential easing.
- Disabled `.vy-link` state uses opacity `.4`.

### Ambient animations

- `.vy-drift`: `18s linear infinite alternate`, translating by `var(--drift,-2.5vw 1.5vw)`.
- `.vy-float`: `7s ease-in-out infinite`. At 50%, translates `(3px,-7px,0)` and rotates by `calc(var(--r,-14deg) + 3deg)`.
- `.vy-signal`: `1.8s linear infinite`, animating dash offset by `18px`.
- `.vy-ping`: `3.6s` power3 infinite, scaling `.5` to `2.6` and opacity `.7` to `0`.
- `.vy-beam`: `18s ease-in-out infinite alternate`, translating `6%`.

### Grain overlay

- `.vy-grain` is fixed, inset `0`, `z-index:85`, pointer-events none, opacity `.5`, and mix-blend-mode overlay.
- Grain uses tiled inline SVG `feTurbulence` with `fractalNoise`, `baseFrequency .85`, `numOctaves 3`, and saturation `0`, tiled at `240x240`.
- On `(hover:none)`, grain opacity drops to `.07` and blend mode becomes normal.

### Scroll, accordion, and hover motion

- Intro bands slide upward with stagger on reveal while hero mask-line titles rise.
- Work preview follows the pointer and crossfades image on fine-pointer desktop only.
- Work title shifts right on hover.
- Accordion plus rotates into × while panel expands over `.6s`.
- About image wrapper reveals with inset clipping while image scales down slightly.

### Reduced motion

- Disable float, signal, ping, drift, and beam animations.
- Replace mask reveal with a `.4s` fade.
- Set `scroll-behavior:auto`.
- Skip or shorten intro preloader.

### Audio behavior

- Links expose `data-click-sound="true"` in observed markup.
- No visible sound toggle was found.
- Recommendation: omit click sounds unless explicitly requested.

---

## 6. Step-by-step build roadmap

1. Confirm the open decisions listed below. Inventory approved assets and verify licensing for images and patterns.
2. Establish global tokens: colors, typography scale, spacing variables, breakpoints, easing, and reduced-motion behavior.
3. Build the page shell: metadata, fonts, grain layer, skip link, fixed header, desktop navigation, and mobile menu.
4. Build the intro preloader: SVG wordmark, probe, bands, deterministic reveal, and reduced-motion skip.
5. Build the hero: cosmic fields, forced-line H1 reveal, lead, meta, CTA, probe badge, desktop signal path and rail, plus mobile squiggle.
6. Build About: haze field, image frame, scroll clip reveal, and responsive caption.
7. Build What we build: topo background, two-column header, grouped capability rows, and exact copy.
8. Build Selected work: data-driven rows, external links, accessible new-tab text, mobile thumbnails, desktop pointer preview, CTA, and rail loop target.
9. Build How we work: single-open accordion, grid-row animation, icon rotation, and exact content.
10. Build Closing CTA: masked signal field, probe placement, and responsive CTA treatment.
11. Build Footer: animated beams, info grid, live IST clock, social cards, copyright row, and giant masked wordmark.
12. Run responsive and accessibility QA at `390`, `768`, `912`, `1024`, `1280`, and `1440`. Verify keyboard order, focus rings, 44px targets, alt text, external-link labels, and reduced-motion behavior.
13. Decide `/about` and `/contact` route scope. Only after approval, implement those pages or stubs consistently with this blueprint.

---

## 7. Output role

This document is an approval-gated blueprint, not application code. It defines the visual tokens, copy, layout, motion, responsive behavior, asset needs, and build order for recreating the live home page.

During inspection, the planning workspace contained only default files: `app/favicon.ico`, `app/globals.css`, `app/layout.tsx`, and `app/page.tsx`. No application files were changed. After approval, implementation should use this blueprint as the source of truth rather than reopening speculative design decisions.

### Open decisions before implementation

1. Use exact site assets or licensed substitutes for `/images/laptop-hand.jpg`, `/projects/ceragres.png`, `/projects/internest-realty.png`, and `/patterns/topo.svg`?
2. Keep `/about` and `/contact` out of scope, or add matching pages or stubs so header, footer, and CTA links work?
3. Keep the full intro preloader, shorten it to a deterministic `2.5–3s`, or omit it?
4. Omit click sounds? Recommendation: omit.
5. Approve this blueprint as the source of truth before repository edits begin?
