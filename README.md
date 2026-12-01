# ALSO — Technology page intro: Traffic variation

A variation of the ALSO technology page prototype (`../ALSO Technology Page`): Flow, Big scroll and Aggregate are replaced by one section, **Traffic**. The flow is Open road → Traffic → Isometric platform. Runs on `localhost:4860`, and keeps its own saved settings (`also-traffic-page:*` in localStorage), so it never mixes with the original.

Three scroll-driven beats as one continuous page, each still editable in place.

```
npm install
npm run dev        # http://localhost:4860
npm run dev:phone  # the same, also on your Wi-Fi — open the "Network" URL it prints on your phone
npm run optimize   # regenerate the optimized media (runs on its own on dev start and on build)
npm run build       # the prototype as a static site, settings panel included (loaded on demand)
npm run build:site  # the page as it should ship: no panel, just src/defaults.json
```

Handing this off? Start with `HANDOFF.md`.

`dev:phone` exposes the dev server, and its *Save as default* and upload endpoints, to everyone on the network. Use it on trusted Wi-Fi only.

The settings panel is docked on the right of the window, with the page beside it in a frame that's exactly the space left, so the page lays itself out for that width. Press **H** to hide or show the panel (the page then gets the full window), **W** for wireframe (also **Images / Wireframe** at the top of the panel), and **G** for the layout grid. The shortcuts work wherever the focus is, the page or the panel. Each section's parts are tabs, its groups are accordions, and *Find a control…* searches all of them. Wireframe turns every image into a flat `#d9d9d9` fill so a review stays on motion and layout; it's a CSS filter, so nothing about timing changes. Add `?wireframe=1` to a link to open it in wireframe for that visit.

| Beat | Name | Copy |
|---|---|---|
| 1 | Open road | `This is an ▣ open road.` |
| 2 | Traffic | `In the future, there is no traffic.` … `Start ▣ small` |
| 3 | Isometric platform | `The in-house platform built for a ride that's out-of-this-world.` |

## Settings and defaults

Settings come from three layers, lowest first:

1. the built-in `*_DEFAULTS` in each beat's source
2. **`src/defaults.json`** — the project defaults
3. this browser's own unsaved tweaks (localStorage, saved automatically as you edit). Only the settings you changed are kept, and they are dropped when `defaults.json` changes (a Save as default or a new deploy), so the latest defaults always show

**Save as default** (the panel's footer) writes everything currently on screen into `src/defaults.json`, so it becomes the starting point for anyone who opens the page — including a production build, which bakes the file in. It asks to confirm first, keeps the previous file as `src/defaults.prev.json` (copy it back to undo one save), clears your local tweaks (they now *are* the defaults) and reloads. It's only offered on the dev server, which is what writes the file. **Reset all** (the small link beside the shortcuts) clears your local tweaks back to the saved defaults; to get back to the built-in values, set `src/defaults.json` to `{}`. **Download** fetches the whole project as GitHub has it — the latest push to `main`, as a .zip (`REPO` / `BRANCH` in `src/editor/panel/Panel.jsx`) — and the browser saves it to Downloads. It's the pushed version, so commits that haven't been pushed yet aren't in it.

Images are saved by name (`img-01`), not URL, because a build renames them with a content hash.

### Phone settings

Every section's settings have a mobile layer, for phones and tablets. Below **1024 px** wide (`(max-width: 1023px)`) the page uses `{ ...settings, ...settings.mobile }`; at 1024 px and up it ignores `mobile`. (The small video copies, the nav's compact form and the panel's bottom sheet still go by phone width, below 768 px.) The switch is live — resize across it and the page re-lays itself out.

- **Breakpoint: Desktop | Mobile** at the top of the panel picks both what the page shows and which set you're editing. Desktop gives the page all the room beside the panel; Mobile shows the same page at a phone's size (pick the size above it: iPhone 12–16, mini, Pro Max or iPad), so its media queries, 4-column grid and mobile settings all switch on, exactly as on a phone. It's one page in one frame, resized, so switching is instant and picking a section still scrolls it there. In Mobile, a control that has its own phone value is marked with a purple **Phone ×** chip; click it to drop the phone value and follow desktop again. In Desktop, a grey **Phone** chip says the phone version differs. Editing values the page isn't showing gets a notice saying so.
- Starting phone values live next to each section's defaults (`OPEN_ROAD_MOBILE`, `TRAFFIC_MOBILE`, `PLATFORM_MOBILE`, `PAGE_MOBILE` in `page.js`): smaller type, text placed for a narrow screen, 7 lanes, the platform's text at the top with the platform centred below, grain held still, trails off. Saved phone values sit on top of them.
- *Save as default* and the local autosave store `mobile` along with everything else.
- On a phone the page is the top window, as it will be live, and **Controls** opens the panel as a sheet over it.

### Stepping through the layers

Between the Hardware and Autonomy stops, the platform doesn't scroll freely (`src/steps.js`):

- **One gesture, one layer:** a wheel or trackpad flick, or a swipe, moves one layer with a timed move. The camera and text never rest half way.
- **Free at the ends:** scrolling down past Autonomy, or up past Hardware, lets go into a free scroll again. Free scrolling into the layers catches at the first one you reach.
- **Settings:** in Isometric platform → Story → **Stepping through the layers**: on/off, move duration, ease, and the pause the wheel needs before the next gesture counts. The pause is what makes a trackpad flick's glide count as one step.
- **How:** it hooks Lenis's `virtualScroll` and moves with `lenis.scrollTo`. The beat itself is unchanged.

### Platform verticals (section 4)

`src/beats/verticals.js`. It rises from the bottom of the screen in its own colour (Traffic's background by default) over the platform's final white dot, which holds still underneath (director `cover: true`), then scrolls on like a page with no hold (director `flow: true`); *Section height* (screens) sets how tall it is, which is also how far it scrolls. With *Keep text clear of the pixel band* on (phones, by default) it grows past that if it must, so its text has ended *Clear by* px before Investors and careers' pixel band rises over it — a shorter or wider phone than it was tuned on would otherwise still have text under the band. Once the dot is fully covered, it comes alive and becomes the cursor: it wakes where the dot went under (its size, white), travels to the pointer in one trip of exactly *Travel time* — re-aimed at the pointer every frame, eased out with a small overshoot, stretching with the trip's own speed (so the stretch is gone by the time it lands), swelling a little, turning the cursor colour — then locks to it exactly, the system cursor hidden. Only on the way in: scroll back up and it simply goes (the dot is back in the platform's picture) and the normal cursor returns. The trip runs on time (`requestAnimationFrame` only during it); on/off is a pure function of scroll. Mouse and trackpad only. Settings: Platform verticals → background, placeholder headline, the dot cursor's on/off, size (20 px) and colour (#AC74FC), and *Coming alive*: travel time, bounce, stretch, swell.

Content (Figma "Desktop - 113 / 114"): a headline and three categories (Logistics, Quick commerce, Passenger) with small numbers, centred on the screen, on the grid. Hovering a category dims it (opacity, multiply) and fades its number, and its statistic appears beside the cursor and follows it. The three statistic lines are stacked in one place (`.vert-tip`), so moving between categories is a crossfade; `statHold` keeps a statistic up across the gap between rows so a fast pass down the list doesn't flicker; every fade is a CSS transition, so a quick change of mind reverses from wherever it is. Without hover (phones, tablets) each statistic sits under its category. All text, type metrics, opacities and timings are in the panel (Content / Layout / Hover). Its text gets the page's line reveal like every other section (headline, names, numbers, and the statistics under them on phones), each scrubbed from where its top is on screen; the masks get extra room below for descenders, since the type is set tighter than its glyphs.

### Investors and careers (section 5)

`src/beats/careers.js`. It arrives as a pixel band: its top edge is a band of square pixels in its colour, hanging over the end of Platform verticals (its stage sits above that section and isn't clipped), densest at the bottom, ragged by column, filling in a little more as it rises. It scrolls like a page (director `flow`, `lead` so its progress starts as it enters). One canvas, redrawn only when its fill or layout changes; every pixel is a pure function of (column, row, seed, settings, progress). Content (Figma "Desktop - 117"): the investors — a centred headline, the partners as a ruled list (a `textlist`, so partners can be added, removed and reordered), and two contacts with `mailto:` links, each part on the grid and stacked from *From the section's top*. Every text gets the page's line reveal, scrubbed from where it is on screen, and each rule draws in from the left with its row (once in Play mode; with the scroll in Follow mode). The earlier placeholder title is still there, hidden. Settings: Investors and careers → Investors, and → Transition in (columns, pixel size, band depth, starting fill, fills in by / fully filled at, randomness, column offset, grow-in, seed) and Section (background — also the pixels' colour — text, height, placeholder title). The height is a minimum: if the content needs more room (a shorter or wider phone), the section grows to hold it plus *Room below the content*, so it never runs into the footer. Over the section the cursor leaves a pixel trail (after Atelier's Pixel Trail): grid squares stamped with a round brush along the pointer's path, each living *Lifetime* and fading over *Fade out over*; solid colour or sampled from the section's images, optional grid. It scatters like the pixel band — density, randomness (a ragged edge), spread (strays past the brush), lifetime randomness, square size within its cell, seed — rolled per cell from the seed so a passing brush doesn't fill its own holes; squares fade or shrink away. A fixed canvas clipped to the section; the squares are stored in section coordinates, so they scroll with it; its loop only runs while there are squares. Time-based, like the lens and the grain; mouse and trackpad only. Settings: Investors and careers → Cursor trail. A partner row under the cursor (or focused from the keyboard) fills white, wiping up from its rule over *Wipe time* and back down on leave, and an arrow at its right end is revealed by the same edge. The fills are a layer of their own between the section and the trail canvas, so the trail's squares over a fill are drawn again in the section's colour, clipped to it, while the names stay on top. Each partner can have a link (the list stores `{ text, url }`; plain names still work): its row becomes a link that opens in a new tab. Settings: Investors and careers → Investors → Partners (list and *Hover*). The dot cursor is Platform verticals': below the middle of this band the normal cursor is back (verticals asks `floor()` through the director's `followedBy`); moving back up, the dot is simply there again.

### Footer (section 6)

`src/beats/footer.js`. It's revealed from underneath: Investors and careers scrolls away like a sheet, and the footer's content follows more slowly.

- **The reveal:**
  - *Parallax* sets how much the content holds back: 0 scrolls with the page, 1 stays still underneath. The content arrives exactly as the footer fills the screen.
  - The footer's own box clips it, and a shade over it clears as it's uncovered.
  - It's a pure function of progress (director `lead` + `flow`), with no smoothing of its own.
- **Content** follows the Figma frame "Desktop - 123":
  - A large headline and the Careers button, top left.
  - The ALSO. wordmark bottom left, above a row of small links.
  - A round back-to-top button bottom right.
  - Two link columns from an earlier frame are still in the code, hidden by default.
- **Line reveals:** text gets the page's line reveal, and the wordmark rises from behind its own edge, each only once the footer has actually uncovered it.
- **Colour wave:** the headline gets the colour wave (`src/colorWave.js`).
- **Back to top:** the button dispatches `page:top`, and `page.js` makes a quick cut: a fade out, a jump to the top, and a fade in. Its timings and colour are in the panel.

### Cursor lens

A lens follows the cursor over the isometric platform, after Atelier UI's [Lens Media](https://www.atelier-ui.com/en/docs/components/cursor/lens-media). It pulls the picture in towards the cursor and splits its colours into a spectrum towards the edge.

- **How it's drawn:** a second pass in the platform's own three.js renderer (`LENS_FRAG` in `beats/platform.js`). The scene is drawn into an offscreen texture, and a full-screen quad draws it through the lens.
- **Cost:** the pass runs only while the lens is showing. At rest the scene draws straight to the screen as before.
- **When it shows:** while the cursor is over the platform. It fades away when the cursor leaves the window, while the platform is still the dot, and under the Explore modal.
- **Phones:** none, because there's no hover. It's mouse and trackpad only.
- **Motion:** it follows the cursor on time, damped by **Smoothing**, like the lean.
- **Settings:** Isometric platform → Look → **Cursor lens**:
  - **Lens** on / off.
  - **Size**, **Softness**, **Aberration**, **Dispersion**, **Refraction** and **Smoothing**, with the same defaults as the original.
  - Sizes are shares of the platform's height.
- **In the explore modal:** the same lens shows on hover over every picture except each layer's top one (`src/mediaLens.js`, plain WebGL so the modal doesn't need three.js). One shared canvas is laid over the hovered picture and draws it as the page does (cover or contain, at its focus point), so images, videos and transparent PNGs all work. It uses the settings above, with sizes as shares of the picture's height. Turn it off with Isometric platform → Explore modal → **Picture hover**.

### Hero: headline, play and the scroll hint


**Intro: Standard | Alt** (Open road → Content → Headline). *Standard*: the line arrives from the screen's edges, pulled in by the shrinking picture. *Alt*: "This is an open road." starts whole on the picture (in place of the headline over the hero) and opens out as the picture closes — between *Starts opening* and *Fully open by* (shares of the move) — straight to its final place either side of the square, then holds still. The picture goes from hero to square in one move, its width and height on the same curve, so it reaches 1:1 exactly as it reaches the square's size and never tugs the text in at the end (the standard intro passes through a strip in the line first). Each letter is *Colour on the picture* while it's over the picture and the text colour once it's past the picture's edge: a copy of the line in that colour sits over it, clipped to the hero's box, so the colour cuts exactly at the edge. The play button's glow lights this line's letters instead of the headline's: each half of that copy carries its own glow layer, so the light falls only on letters over the picture.

Open road's hero has three extras at the very start (Open road → Content):

- **Headline over the hero** ("Our story starts here."): the same type as the line, white, centred on the picture with a light shade behind it. As the scroll begins it fades, blurs and sinks away between *Starts going after* and *Gone by* (shares of the section's scroll, so it follows the scroll both ways). *Size* 0 keeps it the same as the line; phones start at 40 px.
- **Play & full film**: over the hero the cursor becomes the purple play button (Figma: Icon Button / Play); on touch, or with keyboard focus, it's a button under the headline. Clicking opens the full film over the whole window (`src/film.js`), with sound and the browser's controls; its close button shows while the mouse moves and fades away after *Close button hides after* seconds of stillness. Escape or the end of the film closes it. *Film* picks an upload from `src/assets/film/` (*Upload film…*); with none it plays the hero video. Film copies keep their audio.
  - *Coming in & going out*: the button scales up from *Size when out* and fades in from *Opacity when out* as the cursor enters the hero (over *Comes in over*, with *Ease*), and back down and out as it leaves (*Goes out over*). On touch the badge does the same as it appears and goes with the scroll.
  - *Alive*: like Platform verticals' cursor, the button answers the mouse's motion. It tilts in 3D towards where it's going (*Tilt*), turns a little with sideways movement (*Sway*) and stretches along its path (*Stretch*), on a spring that follows the pointer's speed (*Full effect at*), so it leans in, overshoots a touch (*Wobble*) and settles flat (*Response*). Its position stays exactly on the pointer. Off for reduced motion.
  - *Glow on the headline*: the button lights the headline's letters around it, in its own colour or a custom one. It's a copy of the words over themselves, painted with a radial gradient centred on the button and clipped to the letters (`background-clip: text`), so the picture is never touched. *Reach*, *Hot spot* and *Strength* tune it; it comes and goes with the button.
- **Scroll hint** ("Scroll to begin the journey."): for someone who hasn't scrolled yet, it fades in under the hero after *Shows after* seconds (10 by default), like Platform verticals' statistics, and the first scroll sends it away for good. As it comes in it flashes purple and settles to black letter by letter: the colour wave from "Start small" (`colorWave.js`), started when the hint appears rather than by the scroll (Open road → Content → *Scroll hint: colour wave*). While it's up the ripple runs again every *Repeats every* seconds (5 by default), out of black, through the purple and back, to catch the eye.

### Explore modal

The platform's **Explore** buttons open a modal (`src/modal.js`), after pda.archi/expertises:

- **Opening:** the layer's text block grows into a card in the centre of the screen. It starts in the section's own colour and turns into the card's colour, with its corners rounding as it goes. The block's headline travels into the card's header. The section dims and blurs, and the page is locked. Once the card has landed, its content rises in.
- **Long content** scrolls inside the card's own layer.
- **Reading on:** all three layers are cards in one scroll, after GSAP's "pinned panels with overscroll" demo.
  - Scroll past the end of a layer and its card holds, shrinking and fading, while the next slides up over it.
  - The outgoing card is cut at the incoming card's top edge, so see-through cards don't overlap.
  - **Content cascades:** early in a handover, the outgoing card's content cascades away bottom up, rising and fading, with the headline last.
  - The incoming card's headline arrives with the card, and its body cascades in beneath it, top down, once the card is most of the way up.
  - The cascades play on time once the scroll crosses those points (Reading on → Content between layers). Scrolling back plays them the other way.
  - Content blurs as it fades out and comes into focus as it fades in, on open too. The amounts are settings.
  - Each card is a pure function of the scroll, so scrolling back up reverses exactly.
  - The section behind moves to the layer being read.
- **Closing** is the same move backwards, a little faster. It starts from wherever the card is, so a scrolled card or one that hasn't finished opening closes cleanly. If the card's headline isn't wholly on screen, it doesn't fly back in from off the edge. The platform's own headline fades in and comes into focus in place instead, using **Blur as it arrives**.
- **The close button** floats at the bottom centre, over everything. It closes from any layer, as do Esc and a click outside the card.
  - Its size, icon size, distance from the bottom and colours are settings (Explore modal → Close button).
  - Its icon can be an uploaded SVG. The SVG is cleaned of scripts and links (`src/svgIcon.js`) and recoloured to the icon colour, and the markup is kept in the settings.
- **Settings:** Isometric platform → **Explore modal** holds the timing, ease, dim, blur, card columns, margins and colours, each with its own phone values.
- **Content** follows the Figma frames (Brand Campaign → Hardware / Software / Autonomy, desktop and mobile). The words and the order of the blocks are in `src/modalContent.js`; the desktop frames are the source of truth for the copy.
  - **Desktop:** the frames were drawn 1127 px wide. Sizes are in those pixels scaled to the card's real width (container units, `--u` in `style.css`), so a narrower card keeps the proportions. Type stops shrinking at the phone sizes. With the default card (column 2, spanning 10) at 1440 the card is the frames' width.
  - **Below 1024 px** everything stacks as in the phone frames.
  - **Card → Padding inside** (default 0, as in the frames) and **Image corners** are settings. The headline is **Headline size** (Figma: 96 desktop, 44 phone).
- **Images and videos:** every image in the frames is a *slot*, set in Isometric platform → **Modal content**, a group per layer.
  - Each slot takes an image or a video: pick one from the thumbnails, upload one (**Upload image or video…**), or **None** for the white placeholder, which is labelled with its slot. The **×** on a thumbnail (on hover) deletes that file: the file goes to the macOS Trash, its poster and optimized copies are removed, and every slot using it — desktop and phone, in the panel and in `defaults.json` — is emptied (`/__delete-media` in `vite.config.js`; dev server only).
  - **Shape** is the slot's aspect ratio. **File** uses the image or video's own. The media fills the shape, and **Crop focus** across / down sets what stays in view.
  - Desktop and phone are separate. With **Mobile** selected at the top of the panel, a slot's file, shape and crop are the phone's own. The phone starts from the shapes in the phone frames, and from the desktop file until you pick one.
  - Videos are muted and loop. They play only while on screen, and stop when the modal closes.
  - Uploads are saved in `src/assets/modal/` (a video's poster in `modal/posters/`) and the page reloads with them. Settings refer to a file by its name. Each gets a lighter copy automatically: images at most 2400 px (never enlarged), videos as desktop and phone MP4s in `src/assets/optimized/modal/`. An image with transparency (a cut-out PNG, say) stays a PNG and is shown whole, with no dark backing behind it, so the card shows through; position it inside its slot with the slot's focus point. Every headline and paragraph in the modal is a setting too (`modalCopy_*`, listed with `MODAL_COPY` in `modalContent.js`): Isometric platform → Modal content shows each layer's intro, then each area's Headline, Body and picture, in reading order, and edits show in an open modal as you type. The words in `modalContent.js` are the defaults; set phone-only words with the panel's Mobile switch. The Software layer's three features are exceptions: each is one Figma collage exported at 901 × 506, always shown whole in a 901 × 506 box, standing on its bottom edge with no backing, so the caption sits 40 px below the picture whatever the file's shape.
  - Edits show live while the modal is open.

The beat only fires a `plat:explore` event; `page.js` opens the modal with the platform's current settings.

### Open road on phones

The hero can start in a set shape (Open road → Layout → **Hero shape**). Phones start at 9:16. The hero is centred in the screen below the nav: the space ends at the bottom of the small viewport, the screen with the address bar showing, as it is at the top of the page. **Hero height** caps how much of that space it fills. A shaped hero closes straight to the 1:1 square, with no strip in the line. Its shape and size ease separately so it never turns wide on the way. Fill, the desktop setting, keeps the original hero → strip → square move.

### Nav

The header is ridealso.com's (Figma: Brand Campaign › Main Nav), in `index.html` with its looks in `style.css` and behaviour in `src/nav.js`. At the top of the page it's clear. Scrolling down tucks it away, and scrolling up brings it back as a white card with the ink border and purple drop shadow (the Figma "Midscroll peek"), timed like the live site: 0.35 s. Below 1024 px it shows the logo, cart and menu, as the live site does. Icons are the Figma exports in `src/assets/nav/`. The type is Serial C Heavy, a commercial face: a local copy in `src/assets/fonts/` for the prototype, under the same licence caveat as ABC Camera. The links are placeholders.

### Traffic round the text

Traffic steers round each line of text, keeping **Clearance** (Traffic → Congestion round the text) clear of the words as they're actually drawn. Where a line leaves room on screen beside it, the lanes squeeze into that. Where it doesn't — on a phone a line can fill its whole side of the road — the lanes snake off the edge of the screen round the line and back on below it, by up to **Off-screen reach** × the screen width (Mobile 0.6, Desktop 0.25; 0 keeps everything on screen). **Edge margin** can go below 0 to run the outer lanes partly off screen all the time. The closing formation waits for a lane to get back on screen before gathering it in. Which way a lane goes round a line is decided once per lane and line and kept (`route` in `traffic.js`): it goes round on its *nearer* side, squeezing in if need be, and only crosses to the far side when its own side has no room at all. (Deciding afresh at every point let the choice flip partway while the hero was still settling, and at some widths — 1040, 1200, 1300 px — lanes jumped up to 300 px across the text in one frame.)

### Layout grid

Text and buttons — Traffic's lines and the platform's intro and layer text — sit on a layout grid (`src/grid.js`); the visuals don't. Stretch columns between fixed margins, like Figma's: **12 columns, 40 px margins, 24 px gutters** on desktop, **4 / 20 / 20** below 1024 px. Both are Page settings (Page → Layout → Layout grid), with a mobile value like everything else.

Each placed text has **Starts at column**, **Spans** (it wraps inside those columns) and **Aligned** (left / centre / right within them) — separately for Desktop and Mobile. The column sliders go up to the grid's column count for the mode being edited. "Start small" stays centred over the dock and is kept inside the grid's margins.

**Grid** (next to Images / Wireframe) or **G** shows the columns over the page.

Two things adapt on their own, without phone values: Open road's headline shrinks to fit when the line would be wider than the screen (narrow windows, tablets), and the platform sizes to the screen's width as well as its height.

## How it fits together

One Lenis, one ScrollTrigger, one director. **Beats never listen to scroll.** Each is a pure function of a single progress number and the director is the only thing that supplies it:

```js
createBeat(el, config, { gsap, ScrollTrigger }) -> {
  seek(p),              // p 0..1 — pure and reversible
  setConfig(next),
  relayout(),
  destroy(),
  anchor(which),        // 'entry' | 'exit' -> { rect, src } | null
  maskAnchor(which, on),
}
```

Pinning is `position: sticky`, not ScrollTrigger's `pin`. A beat's section is `--len` viewport heights tall and its stage sticks for the middle of that. No pin-spacers means the seams below are a matter of reading two rects rather than three pinned elements fighting over the same space.

### Seams

A beat hands over to the next through a **shared element**: one tile, flown from where the old beat leaves it to where the new beat expects it. Not a crossfade — the same object, handed over.

The tile is released into something already moving. Traffic carries `lead`, so its progress — and its traffic — begins the moment Open road unsticks. Its entry anchor is *live* (`live: true`): the director doesn't fly the tile between two points, it draws it wherever the hero's own path has it, so the release is one move from Open road's square into the traffic. (Non-live anchors still get the original down-and-left flight.)

Not every boundary is a handoff. Traffic → Isometric platform has no seam: the platform *joins* Traffic's last frame instead (`join: true`).

Per-seam timing lives on the outgoing beat's config: `seamHold` keeps the tile exactly where it was left while the old beat scrolls away around it, and `seamEnd` lets the handoff finish part-way through the gap, so the incoming beat's real tile takes over mid-slide and just keeps going.

The handover window is the viewport-height gap between one stage unsticking (`bottom bottom`) and the next sticking (`bottom top`). No scroll is invented for the transition; the gap was always there, and the director paints it. Because anchors are read live from `getBoundingClientRect()`, the flying tile rides both stages as they slide.

Endpoints get clamped into the viewport, so the tile can never fly between two invisible points across an empty screen. Clamping is safe because it is the identity inside the viewport: the flown tile can only disagree with a beat's own tile where that tile is off-screen anyway.

## Files

```
src/
  main.js                 decides what this document is: the page, or the editor around it
  page.js                 the page: Lenis, GSAP, director, beats, modal, nav
  director.js             the sequence — beats, scroll ranges, seams
  beats/
    open-road.js          Beat 1
    traffic.js            Beat 2 — the hero slipping through traffic
    platform.js           Beat 3 — the isometric platform (three.js)
  editor/                 prototype tooling (none of it in `npm run build:site`)
    schema.js             per-section control schemas
    store.js              autosave, view settings, config import/export
    host.js               the page's side of the panel (window.__editorHost)
    upload.js             video and media uploads
    panel/                the settings panel: React + HeroUI v3 + Tailwind v4
      shell.jsx           desktop: the page frame (full or phone size) + docked panel
      sheet.jsx           phone: the panel as a sheet over the page
      Panel.jsx           header, tabs, accordions, search, footer
      controls.jsx        one HeroUI control per schema type
      panel.css           HeroUI dark theme, ALSO purple accent
```

## The beats

**Beat 1 — Open road.** The headline never fades. It is always fully opaque and always sits a fixed gap from the image's left and right edges, so the image's width is what holds the two halves of the line apart. At the start the image is viewport-wide and pushes both runs off screen; as it shrinks it *pulls the text in*, and it carries on, without stopping, from the strip in the line to a 1:1 square. That is **one move under one easing**: each of position, width and height follows a smooth monotone curve through hero → strip → square (no overshoot, no stop at the strip), and scroll is shared out by how much changes in each part, with *Squaring share* keeping a minimum for the 1:1 reveal. The square then rests (*Rest on the square*) and is released into Traffic.

**Open road → Traffic.** The square is released as Open road's stage unsticks (after *Wait before release*), and the hero's path in Traffic *starts* as that square — same place, same size, at rest — easing into its lane, height and size over *Settles over*. The director's handoff tile follows that path exactly while it carries the hero (Traffic reports a **live** entry anchor), so there's no separate flight to meet: speed carries straight through. Measured at 1440×866, the largest step-to-step change in speed from the top of Open road into the traffic is about 1px per 20px of scroll. Two more things keep it to exactly one square on screen at every step: the picture is handed over as pixels, not as a new image — Open road freezes the video into a canvas, and the tile and Traffic's hero paint from that canvas (`src/cover.js`), so nothing waits on the browser decoding an image; and Traffic clips only its page (`.traf__view`) to its stage, not the hero, which can sit above the stage's top edge while the stage is still sliding in (it used to be cut off there until the stage caught up). Motion-trail echoes are cleared whenever the square changes hands, and the tile trails with Traffic's settings, since from the release it's Traffic's hero.

**Beat 2 — Traffic.** (`beats/traffic.js`) Open road's square becomes the *hero* (the beat reads Open road's square, its picture and `seamHold` through `handedBy()`, a director hook for a seam's incoming beat) and settles into its own lane, fixed in height on screen — it travels with the reader. Around it, lanes of *cars* (image tiles; flat grey in wireframe) head down the page slower than the page scrolls, so they drift up the screen as the hero overtakes them. Three lines of text sit in the road like obstacles: lanes squeeze into the gaps beside each line (the road is remapped, never crossed, so cars keep their order), and along the road cars are spaced by a density that rises above and through each line — they bunch up and crawl there. **Hero colour.** Set in Open road → *Hero colour*. The square takes on the colour as the image resolves into it — over *Comes in from* → *Fully coloured by*, shares of Open road's move (0 = the full-width hero, 1 = the finished square), as a layer over the picture (`.road__tint`) — so it leaves for Traffic already coloured. As the colour starts, the video holds its frame (and plays on if you scroll back above that point), and the held frame blurs up to *Blur* px as the colour comes in (the picture is in its own `.road__media` layer, scaled up a touch with the blur so its edges stay solid). Once fully coloured the picture isn't drawn at all, and the colour layer overlaps the square's edges by a pixel (as does the handoff tile's), so no sub-pixel sliver of the frame can show. Open road's exit anchor reports that colour (`tint`), and the handoff tile and Traffic's hero carry it on unchanged; docking then turns it to the dot colour. Traffic's *Hero's colour* option for the traffic follows the same setting. (It used to live in Traffic, applied after the release; a colour saved there is carried over.)

**What the traffic is made of.** Each piece is filled with an image from **`src/assets/traffic/`** or one of the *Colours* (Traffic → Traffic → *Fill: images & colours*). The folder is globbed by `page.js`, so adding or removing files there makes the page reload with them — any jpg, png, webp, gif or avif; the panel shows how many it found. *Colour vs images* sets the share of pieces that are colour (0 = all images, 1 = all colour); which pieces those are is seeded per piece, so the mix is stable between loads. *Colours* is an editable list (add, remove, a hex each), used in equal amounts. *Picture scale* zooms the picture inside every image piece about its centre (above 1 zooms in, below 1 shows the page around it); colour pieces aren't affected. It's the picture's own `background-size` (cover × scale, as a percentage of the piece), so it costs nothing extra to draw and only restyles a piece when its shape crosses its picture's; trail echoes carry it in the piece's style. With no images everything is colour, and vice versa. In wireframe, images go grey and colour fills keep their colour. (The folder started as copies of the 14 samples in `src/assets/images/`, which Open road's picture grid still uses.)

**Printed look.** Traffic → Traffic → *Printed look* turns every traffic picture into a Riso-style print: four halftone screens in inks you pick (blue, orange, yellow and deep green to start) on cream paper, with ink spread, misregistration, grain, wear and optional pixel blocks. It's a port of the Pressroom tool's renderer (`src/riso.js`). Each picture is printed once, in a worker (`src/risoWorker.js`), about a second for all of them, and swapped in as it's ready; scrolling never pays for it. *Colour fills: Printed too* gives the colour pieces the same paper and grain. The hero keeps its own picture.

**The traffic's shape.** Measured along the way to "Start small" (0 = the top of this section, 1 = the gap): the traffic starts *Size at the top* × bigger — packed and congested — shrinks to the hero's own size and shape between *Shrinks from* and *Hero-sized by*, then funnels into the gap between "Start" and "small" between *Funnels from* and *In the gap by*, fading as it arrives (*Road clears over*). Between *Starts turning at* and *Fully turned by* it also takes on a colour — the hero's own (*Hero's colour*, so changing the hero's colour changes it too) or *Its own* hex — laid over the pictures in each car's style, so trail echoes carry it; in wireframe the colour still shows over the grey. While funnelling, cars stop making room for the hero: they're flowing into its space.

**Cursor push** (Traffic → Traffic → *Cursor push*). The cursor pushes the traffic out of its way and the pieces spring back. Each car carries an offset on top of where scroll puts it: within *Reach* of the cursor it's pushed straight away (*Strength*, harder the closer it is), dragged along with the cursor's own movement (*Drag*), never more than *Furthest* px from its place, and a damped spring (*Return speed*, *Settle*) always pulls it home; *Tilt* turns a piece as it's pushed sideways, *Randomness* pushes each a little differently. It's for hovering, not scrolling: while the page scrolls the cursor is ignored (until it moves again, 150 ms after the scroll stops) and anything already pushed springs home, so the push and the scroll never compete for a frame. It runs on time, only while the cursor is moving or a piece is still settling; each frame touches only the pieces near the cursor (from the ones on screen) and those still away from home, never the whole road; the pointer handler only records the event, and the stage is measured once a frame before any writes. It never changes the road, and is off for touch and with reduced motion. One of the deliberate time-based exceptions, like the trails.

**Hero path** (*Centre*, the default): once it settles, the hero is held at the exact centre of the screen all the way to the platform — the page and the traffic do all the moving. **The hero's clear path:** the road always keeps a clear lane down it for the hero (*Clear path* px either side, wider while the hero is still settling in, bigger, from Open road). Lanes live in the two sides of the road either side of it, each lane on one side for good, and never cross it — so nothing is ever pushed out of the hero's way; it simply slips through. Round a line of text, lanes squeeze into the room left *on their own side*, so the congestion still builds round the words; each lane also wanders gently (*Lane wander*) so the flow isn't ruled lines. Even in the closing formation the traffic stays either side of it. "Start ▣ small" is shifted so its *gap* is centred (and shrunk if that pushes the longer word past *Side margin*); the hero finishes docking — shrinking and filling in place — exactly as the gap passes through it, and the page carries on. *Lane* is the earlier behaviour: the hero rides its own straight lane (with its weave), and the clear path follows it.

**Into the platform.** The page never holds: "Start small" scrolls on up with everything else, and the platform's dark is simply the next stretch of Traffic's page — it starts *Space above the dark* px below "Start small" (`nightGap`; negative overlaps the text) and rises at page speed. *Parallax* (`startParallaxPx`): from the moment "Start small" enters the bottom of the screen to the moment it leaves the top, it falls steadily behind the page by that many px in total, so the dark (at page speed) gains that much on it; *Space above the dark* is the gap as it enters. The scroll at which the gap meets the hero is solved with the parallax included, so the dock stays exact. The dot is drawn twice, dark and in *Dot on the dark*, with the light one clipped to below the dark's edge, so it turns light exactly where it's covered. Traffic ends as the dark reaches the top of the screen (plus *Hold in the dark*), and the Isometric platform joins on that frame: `exitDot()` reports the light dot on the night, and the platform, seeing its own background already there, skips its wipe and starts straight on the dot.

**Uploading a hero video.** Open road's *Video* control lists every video in `src/assets/video/` by its poster; picking one switches the hero to video. *Upload video…* first opens the file in the browser and grabs a frame as its poster — which is also the check that the browser can play it (a codec it can't decode is refused with a message, before anything uploads). On the dev server the poster and video then go to `/__upload-video` (`vite.config.js`), which streams both to `node_modules/.also-uploads/` and moves them into `src/assets/video/` together once the video has fully arrived, never overwriting an existing name. The new video is selected before the upload, so the reload Vite does when that folder changes comes back showing it, and it's in every build from then on. A static build has no endpoint, so there the video plays from the file for that visit only. H.264 `.mp4` plays everywhere; `.mov`, `.webm` and `.m4v` are accepted too.

**Beat 3 — Isometric platform.** (`beats/platform.js`, three.js) Joins Traffic: it starts on Traffic's last frame, reading the dot's rect, colour, background and remaining text from Traffic's `exitDot()`. Black wipes up from the bottom (the dot is drawn twice — dark on the day layer, white on the night layer — so it turns white exactly where the dark covers it). The white dot is then the top face of the platform seen from straight overhead, sized so it matches the DOM dot to the pixel, and the camera moves through six stops — dot, hero, Hardware, Software, Autonomy, dot — with one easing per leg, holding at each while its text shows. The visual is the iso-flow prototype cut down to what this look needs: each of the three layers is a stack of flat, soft-edged horizontal planes (one instanced draw call, a colour per plane, no textures), coloured along a gradient up the layer, with a darker rim on each plane that reads as stripes down the block's sides; *Glow* draws a layer additively. Dropped from iso-flow: media and video, the blur and atlas shaders, keyframes, segments, explore/orbit and its own scroll. Size is the platform's scale, never the camera's distance, so the perspective never changes; the scale moves in proportion (log), since it spans a dot to a platform. The planes drift slowly up through each layer, it floats, and it leans towards the cursor — all on time, ambient, and held still while it's the dot. It ends on a white dot on black and exposes `exitDot()` for whatever joins it next.

**Line reveal.** (`src/lineReveal.js`) Every text — Open road's headline, Traffic's three lines and "Start small", the platform's intro and each layer's headline and body — rises in line by line, as in GSAP's *responsive line splits on scroll* demo: SplitText splits it into lines (`type: "lines"`, `mask: "lines"`, `autoSplit: true`, so it re-splits by itself when the width changes or fonts load) and `onSplit` builds a `gsap.from(lines, { yPercent, stagger, ease })` tween. On every re-split it reverts the old tween and carries on from where it was. The tween isn't handed back to SplitText, which would copy the old tween's time onto the new one after it was set and leave a line stuck half behind its mask. **Mode** — *Play once* (the default): when a text reaches its trigger point the whole reveal plays through over *Duration* (GSAP time, not scroll) and the text then stays revealed, even if you scroll back; *Follow scroll*: the reveal is tied to the scroll both ways, like the demo. The demo drives its tween with a ScrollTrigger; here it's paused and each beat drives it with `set(progress)` (any progress above 0 is the trigger in *Play once*), because these texts live in pinned sections that move them (and beats never listen to scroll): Traffic from where each text's top is on screen (*Triggers when text is at*, and *Fully revealed at* with Follow scroll), Open road over *Headline reveal* in its own scroll, the platform with its own text timeline (lines rise in and sink back out). One style for the page, in Page → Text → *Line reveal*: on/off, Rise (% of a line), Line stagger, Ease, Mask, Fade. A beat must un-split before it changes a text's content (SplitText's revert would restore the old text) and split again after; text that isn't laid out yet (a parked section) is split on its first visible frame. Screen readers get the whole text (SplitText's `aria-label`).

**Motion trail.** (`src/trail.js`) Every section has a *Motion trail* toggle with Echoes, Stagger (ms), Opacity, Falloff and Blur. It's a time-based echo, like video feedback: each section registers its moving images and dots (never text) — Open road's hero and the handoff tile, Traffic's hero and cars — and every frame the trail records each element's inline style, then shows `trailCount` copies of it as it was `trailStagger`, 2 × `trailStagger`, … ms ago, each fainter (`× (1 − falloff)`) and more blurred than the last. Scroll fast and it stretches; stop and it catches up and disappears. An echo identical to the live element is hidden, so nothing at rest gets a halo. Canvases are echoed by copying their pixels. Off by default and for reduced motion.

**Scrolling.** The page has one smoothing setting and one speed setting, both in the panel's **Page** settings, both applied to the single Lenis instance. Every beat is a pure function of scroll progress, so every beat feels exactly the same glide.

**Grain and warmth.** A page-level analog finish (`src/grain.js`), tuned in the Page settings. *Warmth* is a flat tint multiplied over the page, so whites become warm paper and blacks stay black. *Grain* is a seeded noise tile, centred on mid-grey so it adds texture without shifting brightness, repeated across a fixed layer and blended over everything; it jumps to a new random offset `grainSpeed` times a second (a GPU transform, so nothing repaints) and stops for reduced motion. Both sit above every beat and the nav, below the editor, and are separate elements in `<body>` because `mix-blend-mode` only blends within its stacking context. Controls: Grain on/off, Amount, Size, Softness, Motion (fps), Colour noise, Blend; Warmth Amount and Tint.

## Performance

- **Media is optimized automatically, originals kept.** `scripts/optimize-media.mjs` writes into `src/assets/optimized/` (generated — don't edit it):
  - every hero video in two H.264 copies, `<name>.desktop.mp4` (1920 wide, ~3.5 Mbps) and `<name>.mobile.mp4` (720 wide, ~1.4 Mbps), through a small AVFoundation transcoder (`scripts/transcode.swift`, compiled on first use; macOS only, no ffmpeg needed);
  - every traffic image as a 360 px JPEG thumbnail (`sips`).
  It runs on dev-server start, whenever a file lands in `src/assets/video/` or `src/assets/traffic/` (so *Upload video…* and folder drops are covered), and before `vite build`. Files already up to date are skipped. The page picks the phone copy below 768 px at load, then the desktop copy, then the original.
- **three.js loads on demand**: the platform builds its page layers straight away and imports three.js when the page is idle, or the moment it's needed. The initial script is ~85 KB gzipped.
- The platform only redraws when something changes, and on phones it renders without antialiasing at ≤1.5× pixel ratio.
- Traffic pieces have no `will-change` (hundreds of GPU layers cost phones memory); each piece is layout-contained instead.
- Heights use `lvh` and the scroll ranges are measured once per width, so iOS Safari's address bar showing and hiding doesn't move anything.

## Testing

No test suite. Verify in a browser at 1440×866, which matches the Figma frames — and at 375×812 for phones (the browser's device mode, or a real phone through `npm run dev:phone`).

```js
__page.director.byId('flow').api.seek(0.4)   // scrub one beat
__page.director.beats.map(b => b.trigger.progress)
```

## Assets

- `src/assets/images/`: the 14 images from the Figma brand campaign frame — offered in Open road's picture grid.
- `src/assets/traffic/`: the traffic's images. Drop more in at any time.
- `src/assets/optimized/`: generated phone/desktop video copies and traffic thumbnails (see Performance). Safe to delete; it's rebuilt.
- `src/assets/video/`: hero videos for Open road. Each `.mp4` with a same-named `.jpg` as its poster (shown while it loads). `hero-video.mp4` is the default — the Filmsupply clip *couple-exploring-new-york-pov* (Parker Foster), repackaged from `.mov` to `.mp4` without re-encoding. **It's the watermarked preview:** publishing needs the licensed, clean file from Filmsupply. Open road's **Hero** switch picks Video or Image; the video loops muted while on screen and, as the square leaves for Traffic, freezes on its current frame — that frame is what the flying tile carries. Scroll back and it plays on.
- `src/assets/hero/`: hero images for Open road (`hero-traffic.webp` is the default). Kept apart from the pool so adding one doesn't reshuffle the traffic; Open road's Picture grid shows these first, then the pool. Any jpg/png/webp/gif/avif dropped in here appears in the grid.
- `src/assets/fonts/ABCCameraPlainVariable.woff2`: ABC Camera Plain, a commercial Dinamo font. Don't redistribute it, and publishing to the web needs ALSO's web licence.

## Upstream

Beats 2 and 3 came from `../CLAUDE VIBE CODE/image-flow` and `../CLAUDE VIBE CODE/type-scroll`. `type-scroll-effect.js` and `type-scroll-model.js` are straight copies, so upstream fixes stay a re-copy. Beat 2 was restructured and is no longer a straight copy — changes there have to be ported by hand.
