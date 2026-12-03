/*
  PROJECT DATA
  ------------------------------------------------------------------
  Each entry becomes a row in the Work index and a showcase view.

  category: "digital" | "visual" | "engineering"
  summary:  one short line. Let the visuals do the talking.
  scope:    a few words each. Shown as tags (or as the typographic
            plate when a project has no images yet).

  ADDING IMAGES (e.g. exported from Figma):
  1. Put files in  assets/work/<slug>/
  2. List them in the entry's `media` array:
       { src: "assets/work/<slug>/cover.webp", alt: "…", caption: "Home",
         width: 1600, height: 1000 }
     Frames with width <= 500 are presented inside a phone.
  Paths are relative, so they work on GitHub Pages and from file://.
  A file that fails to load is dropped automatically.

  Optional `links: [{ label: "Behance", href: "https://..." }]`
  Optional `caseStudy: { ... }` renders a case-study section below the
  showcase (see Action Sports Club). Projects without it show none.
*/
window.PROJECTS = [
{
    slug: "action-sports-club",
    title: "Action Sports Club",
    category: "digital",
    context: "Website design",
    year: "2026",
    role: "UI/UX & visual design",
    summary: "A one-page site for a boutique pilates and functional training studio in Nişantaşı, Istanbul.",
    scope: ["Website design", "UI/UX", "Visual design", "Responsive"],
    media: [
      { src: "assets/work/action-sports-club/hero.webp", alt: "Action Sports Club homepage hero with large typography and a studio photograph", caption: "Homepage", width: 1600, height: 1103 },
      { src: "assets/work/action-sports-club/classes.webp", alt: "Classes section presenting Reformer Pilates, Functional Training, HIIT, Bootcamp, Cycling and Yoga", caption: "Classes", width: 1440, height: 1341 },
      { src: "assets/work/action-sports-club/club.webp", alt: "The club section with studio photography, hours and amenities", caption: "The club", width: 1440, height: 1034 },
      { src: "assets/work/action-sports-club/reviews.webp", alt: "Social proof section showing a 5.0 Google rating from 283 reviews", caption: "Reviews", width: 1440, height: 604 },
      { src: "assets/work/action-sports-club/location.webp", alt: "Location, hours and reservation calls to action", caption: "Location & booking", width: 1440, height: 1478 },
      { src: "assets/work/action-sports-club/mobile-home.webp", alt: "Mobile homepage of the Action Sports Club website", caption: "Home", width: 390, height: 844 },
      { src: "assets/work/action-sports-club/mobile-classes.webp", alt: "Mobile classes section of the Action Sports Club website", caption: "Mobile — classes", width: 390, height: 2410 }
    ],
    /* Case study: rendered below the showcase in the project view (#case-study).
       Facts only from the original case study. Club contact details never go in the footer. */
    caseStudy: {
      title: "Match the room, the neighbourhood, or the workout?",
      lede: "Three complete website directions for a boutique studio in Teşvikiye, built, compared and narrowed to one recommendation.",
      disclaimer: "This is Hediyeh Khodashenas's design proposal for a prospective client, not the studio's official site.",
      decision: {
        title: "Build Direction A, with two refinements.",
        score: "32",
        outOf: "35",
        label: "Direction A · Dark industrial",
        text: "A won on honesty and differentiation. Its dark, teal-accented system is the studio's own interior, so the one real photo fits without retouching, and visitors see the same room when they walk in.",
        refinementsLabel: "Before Figma refinement, A borrows two things from the alternatives",
        refinements: [
          "A short photo band above the headline on mobile (from B and C).",
          "A more compact class list on mobile (from B)."
        ],
        others: [
          { key: "C", score: "30", text: "A close second: the strongest energy and mobile first screen, but too close to big-box and HIIT-chain styling for a premium Teşvikiye client." },
          { key: "B", score: "26", text: "The most “Nişantaşı” look, but it has to warm a dark industrial photo into something the room is not, and it blends in with nearby pilates studios." }
        ]
      },
      compareAside: "One real studio photo, three treatments.",
      compare: [
        { src: "assets/work/action-sports-club/case-study/compare-desktop-hero-A-B-C.webp", width: 2400, height: 486, caption: "Desktop first screen · A, B, C", alt: "The three desktop hero screens side by side: A on near-black with a wide heavy headline, teal accents and a framed studio photo; B on cream with a serif headline and the photo in an arch; C on black with a giant condensed headline over a teal duotone photo and a round 5.0 rating sticker." },
        { src: "assets/work/action-sports-club/case-study/compare-mobile-hero-A-B-C.webp", width: 1250, height: 844, caption: "Mobile first screen · A, B, C", alt: "The three mobile hero screens side by side: A dark with a teal WhatsApp button and the 5.0 rating card, B cream with an arch photo above a serif headline, C black with a teal duotone photo, rating sticker and stacked condensed headline. Each has a sticky WhatsApp booking bar." }
      ],
      directions: [
        {
          key: "A", name: "Dark industrial", score: "32", recommended: true,
          idea: "Show the real room: a premium, moody training studio in Teşvikiye.",
          swatches: ["#0A0B0C", "#22D3E2"],
          facts: [
            ["Palette", "Near-black #0A0B0C, charcoal, concrete gray, electric teal #22D3E2 from the ropes and kettlebells, off-white type."],
            ["Type", "Archivo (wide, heavy display) + Hanken Grotesk body + JetBrains Mono labels."],
            ["Photo", "The one real studio photo, untouched, in a framed card with today's hours."],
            ["Voice", "Formal “siz”, short and confident."],
            ["Borrows from", "Third Space (sell the space with dark interior photography), Psycle (booking always one tap away)."]
          ],
          desktop: { src: "assets/work/action-sports-club/case-study/A-dark-industrial--desktop-hero.webp", width: 1440, height: 900, alt: "Direction A desktop hero: near-black page, wide white headline “Nişantaşı'nda pilates ve fonksiyonel antrenman” with “pilates” in teal, WhatsApp and phone buttons, a 5.0 Google rating, and the studio photo in a framed card with today's hours." },
          mobile: { src: "assets/work/action-sports-club/case-study/A-dark-industrial--mobile-hero.webp", width: 585, height: 1266, alt: "Direction A mobile hero: dark screen with the wide headline, a full-width teal WhatsApp button, a phone button, the 5.0 rating card, and a sticky WhatsApp bar at the bottom." },
          screens: [
            { name: "Hero", image: "desktop", kept: "Copy on the left, framed photo card with a live “Bugün” hours chip on the right.", dropped: ["Full-bleed photo with overlaid text: the 600×800 source goes soft at 1440 px and the wall texture fights the text.", "Type-only hero with the photo lower: loses the proof that this is a real room."] },
            { name: "Dersler", src: "assets/work/action-sports-club/case-study/A-dark-industrial--desktop-dersler.webp", width: 1200, height: 1118, alt: "Direction A classes section: “Altı disiplin. Tek stüdyo.” above six dark cards with line glyphs and focus chips for Reformer Pilates, Functional Training, HIIT Cardio, Bootcamp, Cycling and Yoga.", kept: "Six cards with line glyphs and a focus chip.", dropped: ["Tabs per class: hides five of the six.", "Horizontal scroller: hides four of six on desktop."] },
            { name: "İletişim", src: "assets/work/action-sports-club/case-study/A-dark-industrial--desktop-iletisim.webp", width: 1200, height: 1232, alt: "Direction A location section: a dark contact card with address, opening hours and contact rows beside a drawn street map with a teal pin, then a closing booking call to action.", kept: "Contact card plus a drawn map that loads Google Maps only on tap.", dropped: ["Always-on Google embed: heavy third-party load before anyone asks for it.", "No map: location is a selling point."] }
          ]
        },
        {
          key: "B", name: "Light editorial", score: "26",
          idea: "Read like a Nişantaşı lifestyle magazine: calm, warm, pilates-first.",
          swatches: ["#F4EFE7", "#E9E0D2", "#1F1B17", "#2C5A5C"],
          facts: [
            ["Palette", "Cream #F4EFE7, sand #E9E0D2, ink #1F1B17, petrol #2C5A5C accent, clay stars."],
            ["Type", "Instrument Serif (with italic accents) + Instrument Sans body."],
            ["Photo", "Same photo, warmed toward sepia and set in an arch frame."],
            ["Voice", "Formal “siz”, softer: “size uyan saatte”."],
            ["Borrows from", "Urban Health Pilates (warm, Turkish-first premium), Freya Nişantaşı (serif plus a soft palette for credibility)."]
          ],
          desktop: { src: "assets/work/action-sports-club/case-study/B-light-editorial--desktop-hero.webp", width: 1440, height: 900, alt: "Direction B desktop hero: cream page with a serif headline, “pilates” in petrol italic, dark WhatsApp and outlined phone buttons, a two-cell rating and hours ticket, and the studio photo in a tall arch frame." },
          mobile: { src: "assets/work/action-sports-club/case-study/B-light-editorial--mobile-hero.webp", width: 585, height: 1266, alt: "Direction B mobile hero: cream screen with the arch-framed photo above a serif headline, a dark WhatsApp button, an outlined phone button and a sticky booking bar." },
          screens: [
            { name: "Hero", image: "desktop", kept: "Serif headline on the left, tall arch photo on the right, Google and today's hours in a two-cell “ticket”.", dropped: ["Centered headline with the photo full width below: pushes the CTA down.", "Magazine cover with the photo full bleed: the dark photo fights the cream palette."] },
            { name: "Dersler", src: "assets/work/action-sports-club/case-study/B-light-editorial--desktop-dersler.webp", width: 1200, height: 1163, alt: "Direction B classes section: a numbered serif list from 01 Reformer Pilates to 06 Yoga, each with a one-line description and a small focus tag, on cream.", kept: "Numbered menu list: number, name, one line, focus tag.", dropped: ["2×3 cards with a photo per class: we have no class photos and will not use stock.", "Accordion: hides the descriptions."] },
            { name: "İletişim", src: "assets/work/action-sports-club/case-study/B-light-editorial--desktop-iletisim.webp", width: 1200, height: 1312, alt: "Direction B location section in a letter layout: the address in large serif, an hours table and contact lines on the left, a sand-coloured drawn map on the right.", kept: "“Letter” layout: address in large serif, hours table, contact lines, sand map.", dropped: ["Centered card: weak hierarchy.", "Contact merged into the footer: hours get buried."] }
          ]
        },
        {
          key: "C", name: "Athletic poster", score: "30",
          idea: "A training poster: big condensed type, colour blocks, maximum energy.",
          swatches: ["#0A0A0A", "#F7F7F4", "#19D3E0"],
          facts: [
            ["Palette", "Black #0A0A0A, bone white #F7F7F4, solid teal #19D3E0 fields."],
            ["Type", "Big Shoulders Display (condensed, 900) + Space Grotesk body."],
            ["Photo", "Same photo as a black-and-teal duotone, which hides its low resolution."],
            ["Voice", "Informal “sen”: “Gel. Çalış. Hazır çık.”"],
            ["Borrows from", "Psycle (marquee strip, one hot accent), Barry's (repeated first-class CTA, big uppercase headline)."]
          ],
          desktop: { src: "assets/work/action-sports-club/case-study/C-athletic-poster--desktop-hero.webp", width: 1440, height: 900, alt: "Direction C desktop hero: black page with a giant stacked condensed headline, “pilates” in teal, the photo as a teal duotone on the right half, a rotated round 5.0 rating sticker and square teal and white buttons." },
          mobile: { src: "assets/work/action-sports-club/case-study/C-athletic-poster--mobile-hero.webp", width: 585, height: 1266, alt: "Direction C mobile hero: the teal duotone photo and 5.0 sticker on top, a teal location label, the stacked condensed headline and a full-width teal WhatsApp bar." },
          screens: [
            { name: "Hero", image: "desktop", kept: "Giant stacked headline on black, duotone photo on the right half, rotated 5.0 rating sticker.", dropped: ["Full-bleed duotone with overlaid headline: unreadable on mobile.", "Headline-only poster with marquee: no proof of the space."] },
            { name: "Dersler", src: "assets/work/action-sports-club/case-study/C-athletic-poster--desktop-dersler.webp", width: 1200, height: 1069, alt: "Direction C classes section: a colour-block grid of teal, black and white tiles with huge condensed class names, from Reformer Pilates to Yoga.", kept: "Colour-block tile grid (teal / black / white) with huge class names.", dropped: ["Giant marquee of class names: no descriptions.", "Weekly schedule board: needs a timetable, and we will not invent one."] },
            { name: "İletişim", src: "assets/work/action-sports-club/case-study/C-athletic-poster--desktop-iletisim.webp", width: 1200, height: 960, alt: "Direction C location section: opening hours as a large scoreboard with the weekday row in teal, a dark drawn map, and a four-cell contact row underneath.", kept: "Hours as a scoreboard (today highlighted), dark map, four-cell contact row.", dropped: ["Single address poster: no hours.", "Split map and hours: same content, less punch."] }
          ]
        }
      ],
      screensNote: "Each direction's kept variations were built in full. The dropped ones were sketched and rejected for the reasons given.",
      problem: {
        facts: [
          ["Business", "Boutique reformer pilates and functional training studio, Hüsrev Gerede Cd. No:84/1, Teşvikiye."],
          ["Proof it already has", "Google 5.0 from 283 reviews (12 Nov 2026), plus an active Instagram, @action.sportsclub."],
          ["What is missing", "No website. Classes, hours and how to book are spread across Instagram, the Google listing and directory pages."],
          ["How people book today", "Phone or WhatsApp, with reservation required in advance."],
          ["Competition seen", "A search for “Nişantaşı reformer pilates stüdyo” on 13 Nov 2026 returned five nearby studios with their own sites (Urban Health, V'Seras, Freya, 6 Pilates, Stylelife). Action Sports Club did not appear."]
        ],
        job: "Turn a Google or Instagram visitor into a WhatsApp message in one tap.",
        jobDetail: "To do that the site has to explain the six disciplines, show the room, prove quality with the rating, and make hours and location obvious. It must never invent prices, timetables, trainers or testimonials."
      },
      benchmarks: {
        method: "Loaded in headless Chrome at 1440 and 390 px on 13 Nov 2026.",
        headers: ["Site", "What we saw", "Booking", "Takeaway for ASC"],
        keys: ["seen", "booking", "lesson"],
        rows: [
          { name: "Urban Health Pilates", where: "Teşvikiye", href: "https://urbanhealthpilates.com/", seen: "Sand background, all-monospace type, full-screen intro video before the site", booking: "“Rezervasyon yap” plus a floating WhatsApp button", lesson: "Locals respond to warm, Turkish-first premium. Never gate the offer behind an intro." },
          { name: "Freya Nişantaşı", where: "Nişantaşı", href: "https://freyanisantasi.com/", seen: "Lora serif with Manrope, green on white, real studio photo under a dark overlay", booking: "“Randevu al” button and a phone number", lesson: "A serif reads as care. A template layout and heavy overlay flatten the photo." },
          { name: "Beezone Studio", where: "Nişantaşı", href: "https://www.beezonestudio.com/", seen: "English-only, Helvetica caps, black-and-white stock photos", booking: "Contact form only; no tel or WhatsApp link found", lesson: "Monochrome looks premium cheaply. English-only and form-only lose local bookings." },
          { name: "MACFit", where: "", href: "https://www.macfit.com/", seen: "Barlow caps, red CTA, campaign hero “Burada kaybetmek yok!”", booking: "“Bize katıl” leading to membership sales", lesson: "The big-box look ASC must not resemble." },
          { name: "Psycle London", where: "", href: "https://www.psyclelondon.com/", seen: "Dark charcoal, lime accent, marquee strip, action photography", booking: "BUY and BOOK always in the header, full width on mobile", lesson: "Booking one tap away; class names as big tiles." },
          { name: "Third Space London", where: "", href: "https://www.thirdspace.london/", seen: "GT Sectra serif, dark interiors with light installations", booking: "“Join us” plus an enquiry form", lesson: "Sell the space, not models: exactly ASC's situation with one room photo." },
          { name: "Barry's", where: "", href: "https://www.barrys.com/", seen: "Antenna caps over a red-lit studio, “what to expect” section", booking: "“Book your first class” repeated in header, mid-page and footer", lesson: "One repeated first-step CTA, and reassurance for newcomers." },
          { name: "Equinox", where: "", href: "https://www.equinox.com/", seen: "Black, restrained, a two-CTA header; the hero was a Black Friday campaign that day", booking: "“Visit a club” or “Join today”", lesson: "Restraint and two clear actions." }
        ],
        notReviewed: "Not reviewed: 6 Pilates (HTTP 500 on both pages tried), V'Seras Studio (connection closed), Heartcore London (blocked by Cloudflare), and 1Rebel (only a location chooser loaded)."
      },
      brainstorm: {
        who: "Teşvikiye and Nişantaşı residents and office workers who train before work (06:00) or after it (until 22:00), split between pilates seekers and strength or HIIT seekers.",
        hmw: [
          "show it is premium without a single invented claim?",
          "make booking one tap on a phone?",
          "speak to pilates and functional-training clients on one page?",
          "make one 600×800 photo carry a whole site?"
        ],
        kept: [
          "WhatsApp as the primary CTA everywhere",
          "Live “today's hours / open now” from the published hours",
          "5.0 / 283 as the only proof, linked to Google",
          "A click-to-load map",
          "A sticky mobile booking bar",
          "One schema.org ExerciseGym block for local search"
        ],
        dropped: [
          ["Class timetable, pricing or packages, and trainer bios", "no verified data"],
          ["Review quotes", "not allowed to fabricate, and copying them needs consent"],
          ["Stock photos of people", "would misrepresent the studio"],
          ["A booking form", "the studio books by phone"]
        ],
        question: "Should the site match the room (dark), the neighbourhood (light, editorial) or the workout (loud)?"
      },
      evaluation: {
        note: "Scores are the designer's judgement after building all three directions, not user-test results.",
        criteria: [
          ["Clarity of offer", 5, 5, 4],
          ["Reservation CTA", 5, 4, 5],
          ["Local premium feel", 4, 5, 2],
          ["Mobile first screen", 4, 4, 5],
          ["Trust and proof", 5, 4, 5],
          ["Distinct from local rivals", 4, 2, 5],
          ["Works with one real photo", 5, 2, 4]
        ],
        totals: [32, 26, 30],
        measures: {
          title: "Measured on the builds: mobile page length",
          rows: [["A", 8090], ["B", 7000], ["C", 6960]],
          classTitle: "Class section alone, on mobile",
          classRows: [["A", 2410], ["B", 1700]],
          note: "That gap is why A borrows B's compact list."
        }
      },
      solution: {
        why: [
          "The photo is used as it is, so the site promises exactly the room people walk into.",
          "Teal comes from the studio's own ropes and kettlebells, so the brand colour is real.",
          "Dark and teal stands apart from the cream and green pilates sites around Teşvikiye.",
          "WhatsApp, phone, the 5.0 rating and today's hours are all on the first screen.",
          "It already exists in HTML and Figma, so refinement is fast."
        ],
        needs: [
          "On mobile the photo sits below the fold; add a short photo band above the headline.",
          "Six cards make a long mobile scroll; use B's numbered list layout below 720 px.",
          "It leans gym more than pilates; keep Reformer Pilates first and in the headline."
        ],
        how: "A visitor from Google or Instagram sees what the studio is (pilates and functional training in Nişantaşı), proof (5.0 from 283 reviews), when it is open (live hours) and how to book (one WhatsApp tap), all before scrolling. Every fact on the page comes from the public listings in the brief."
      }
    }
  },
{
    slug: "nihan-cafe-mutfak",
    title: "Nihan Cafe & Mutfak",
    category: "digital",
    context: "Website design",
    year: "2026",
    role: "UI/UX & visual design",
    summary: "A one-page front door for a neighbourhood café-kitchen in Bostancı, Istanbul, handing off to its existing menu.",
    scope: ["Website design", "UI/UX", "Visual design", "Responsive"],
    media: [
      { src: "assets/work/nihan-cafe-mutfak/home.webp", alt: "Nihan Cafe & Mutfak homepage: “Ev mutfağı, Bostancı’da.” beside an arched storefront photograph, an open-now chip, a 5.0 rating from 136 Google reviews, and call, directions and menu buttons.", caption: "Homepage", width: 1440, height: 797 },
      { src: "assets/work/nihan-cafe-mutfak/gunun.webp", alt: "Today’s menu section, Günün Menüsü, inviting a call to hear the day’s dishes.", caption: "Today's menu", width: 1440, height: 309 },
      { src: "assets/work/nihan-cafe-mutfak/menu.webp", alt: "Menu highlights section with category tabs and dated prices from 16.11.2026, including Nihan Kahvaltı, Menemen and Peynirli Poğaça, and a link to the full menu.", caption: "Menu", width: 1440, height: 938 },
      { src: "assets/work/nihan-cafe-mutfak/siparis.webp", alt: "Orders and catering section covering group events, home food and börek orders, and special-occasion cakes, with call and WhatsApp actions.", caption: "Orders", width: 1440, height: 525 },
      { src: "assets/work/nihan-cafe-mutfak/hakkimizda.webp", alt: "About section quoting the owner’s line “aklım yiyemediklerimde kaldı”, a side-angle storefront photograph, and the 5.0 Google rating from 136 reviews.", caption: "About", width: 1440, height: 649 },
      { src: "assets/work/nihan-cafe-mutfak/iletisim.webp", alt: "Location and hours: Mehmet Şevki Paşa Caddesi No: 2/D, a week’s opening hours, a click-to-load map, and the café’s own contact details.", caption: "Location", width: 1440, height: 1043 },
      { src: "assets/work/nihan-cafe-mutfak/mobile-home.webp", alt: "Mobile homepage of the Nihan Cafe & Mutfak website, with the storefront photograph, headline, open-now chip, rating, and three action tiles for call, directions and menu.", caption: "Home", width: 390, height: 844 },
      { src: "assets/work/nihan-cafe-mutfak/mobile-gunun.webp", alt: "Mobile today’s menu section, Günün Menüsü.", caption: "Today's menu", width: 390, height: 556 },
      { src: "assets/work/nihan-cafe-mutfak/mobile-menu.webp", alt: "Mobile menu highlights with category tabs and dated prices.", caption: "Menu", width: 390, height: 1212 },
      { src: "assets/work/nihan-cafe-mutfak/mobile-siparis.webp", alt: "Mobile orders and catering section with call and WhatsApp actions.", caption: "Orders", width: 390, height: 911 },
      { src: "assets/work/nihan-cafe-mutfak/mobile-hakkimizda.webp", alt: "Mobile about section with the owner’s quote, a storefront photograph and the Google rating.", caption: "About", width: 390, height: 1045 },
      { src: "assets/work/nihan-cafe-mutfak/mobile-iletisim.webp", alt: "Mobile location and hours, with a click-to-load map and the café’s own contact details.", caption: "Location", width: 390, height: 1434 },
    ],
    caseStudy: {
      title: "A good menu with no front door",
      lede: "Three complete website directions for a Bostancı café-kitchen, built, compared and narrowed to one recommendation.",
      disclaimer: "This is Hediyeh Khodashenas's design proposal for a prospective client, not the café's official site.",
      decision: {
        title: "Build Direction A (Ev defteri — warm editorial), with three refinements from C.",
        score: "33",
        outOf: "40",
        label: "Direction A · Ev defteri",
        text: "A scored 33 out of 40. It was strongest on feeling like Nihan (home kitchen, woman-owned, script sign) and on handing off to the existing menu at nihancafe.com.",
        refinementsLabel: "Before going further, A borrows three things from C",
        refinements: [
          "A mobile status bar.",
          "Three action tiles.",
          "A compact price list for drinks."
        ],
        others: [
          { key: "C", score: "32", text: "Mahalle panosu, a close second at 32. It scored highest on the mobile first screen and on a scannable, dated price list." },
          { key: "B", score: "28", text: "Vitrin scored 28. It was strongest on making the food appetising with real photos, but weakest on continuity with the existing menu site." }
        ]
      },
      compare: [
        { src: "assets/work/nihan-cafe-mutfak/case-study/compare-desktop-hero-A-B-C.webp", width: 3396, height: 781, caption: "Desktop first screen · A, B, C", alt: "The three desktop first screens side by side: A Ev defteri, a warm paper page with a serif headline and an arched storefront photograph; B Vitrin, a dark page of product photographs; C Mahalle panosu, a bright information-first layout with a day’s-menu card and three action tiles." },
        { src: "assets/work/nihan-cafe-mutfak/case-study/compare-mobile-hero-A-B-C.webp", width: 1776, height: 1299, caption: "Mobile first screen · A, B, C", alt: "The three mobile first screens side by side for directions A, B and C." }
      ],
      directions: [
        {
          key: "A", name: "Ev defteri", score: "33", recommended: true,
          idea: "Ev defteri — warm editorial.",
          swatches: ["#F6EFE4", "#7A3E22"],
          facts: [
            ["Palette", "Paper #F6EFE4, brown #7A3E22 (extending the menu site’s #783F23), olive for the open state."],
            ["Type", "Fraunces + DM Sans + Caveat."],
            ["Hand-off", "Designed to continue into the existing menu at nihancafe.com."]
          ],
          desktop: { src: "assets/work/nihan-cafe-mutfak/case-study/A-ev-defteri--desktop-hero.webp", width: 1600, height: 800, alt: "Direction A desktop hero: a warm paper page, Fraunces headline “Ev mutfağı, Bostancı’da.”, open-now and 5.0 rating chips, and an arched photograph of the café’s glass front." },
          mobile: { src: "assets/work/nihan-cafe-mutfak/case-study/A-ev-defteri--mobile-hero.webp", width: 780, height: 1716, alt: "Direction A mobile hero: the storefront photograph, the same headline, open-now and rating chips, and three action tiles." },
          screens: [
            { name: "Hero", image: "desktop" },
            { name: "Menü", src: "assets/work/nihan-cafe-mutfak/case-study/A-ev-defteri--desktop-menu.webp", width: 1600, height: 1041, alt: "Direction A menu highlights: category tabs and a dated selection of dishes with prices, plus a link to the full menu." },
            { name: "İletişim", src: "assets/work/nihan-cafe-mutfak/case-study/A-ev-defteri--desktop-iletisim.webp", width: 1600, height: 952, alt: "Direction A location section with the address, a week of hours and a click-to-load map." }
          ]
        },
        {
          key: "B", name: "Vitrin", score: "28",
          idea: "Dark and photo-led.",
          swatches: ["#1C1D1B", "#C9A46A"],
          facts: [
            ["Palette", "Slate #1C1D1B, brass #C9A46A."],
            ["Type", "Bodoni Moda + Manrope."],
            ["Photo", "Slate product photos as a seamless mosaic."]
          ],
          desktop: { src: "assets/work/nihan-cafe-mutfak/case-study/B-vitrin--desktop-hero.webp", width: 1600, height: 908, alt: "Direction B desktop hero: a dark page with a large serif headline and a mosaic of the café’s product photographs." },
          mobile: { src: "assets/work/nihan-cafe-mutfak/case-study/B-vitrin--mobile-hero.webp", width: 780, height: 1733, alt: "Direction B mobile hero: a dark, photo-led first screen." },
          screens: [
            { name: "Hero", image: "desktop" },
            { name: "Menü", src: "assets/work/nihan-cafe-mutfak/case-study/B-vitrin--desktop-menu.webp", width: 1600, height: 2362, alt: "Direction B menu section on a dark ground, built from the café’s product photographs." },
            { name: "İletişim", src: "assets/work/nihan-cafe-mutfak/case-study/B-vitrin--desktop-iletisim.webp", width: 1600, height: 1075, alt: "Direction B location and hours on the dark slate palette." }
          ]
        },
        {
          key: "C", name: "Mahalle panosu", score: "32",
          idea: "Practical, information first.",
          swatches: ["#1F5E4A", "#D9472B", "#E8B43A"],
          facts: [
            ["Palette", "Tile white, green #1F5E4A, tomato #D9472B, mustard #E8B43A."],
            ["Type", "Bricolage Grotesque + Public Sans + Caveat chalk."]
          ],
          desktop: { src: "assets/work/nihan-cafe-mutfak/case-study/C-mahalle-panosu--desktop-hero.webp", width: 1600, height: 662, alt: "Direction C desktop hero: a bright information-first layout with a day’s-menu card, three action tiles, and a compact first screen." },
          mobile: { src: "assets/work/nihan-cafe-mutfak/case-study/C-mahalle-panosu--mobile-hero.webp", width: 780, height: 1733, alt: "Direction C mobile hero: status information, a day’s-menu price and three action tiles on the first screen." },
          screens: [
            { name: "Hero", image: "desktop" },
            { name: "Menü", src: "assets/work/nihan-cafe-mutfak/case-study/C-mahalle-panosu--desktop-menu.webp", width: 1600, height: 975, alt: "Direction C menu section, a compact dated price list." },
            { name: "İletişim", src: "assets/work/nihan-cafe-mutfak/case-study/C-mahalle-panosu--desktop-iletisim.webp", width: 1600, height: 764, alt: "Direction C location and hours." }
          ]
        }
      ],
      problem: {
        facts: [
          ["Business", "Nihan Cafe & Mutfak, a woman-owned neighbourhood café-kitchen in Bostancı, Kadıköy (Mehmet Şevki Paşa Cd. No:2/d)."],
          ["Proof it already has", "Google 5.0 from 136 reviews (25 Nov 2026) and an active Instagram, @nihan_cafe."],
          ["Current site", "nihancafe.com is a new menu-only page (prices dated 16.11.2026) with no hours, map, rating, Instagram link, order or catering information, or structured data. The root URL lands on /menu."],
          ["The opportunity", "The new page is the front door that hands off to the existing menu."]
        ],
        job: "Turn a Google or Instagram visitor into a visit, a call, or an order.",
        jobDetail: "The one-page home has to answer whether it is open now, where it is, and how to order a cake or a tray of börek, then send the visitor on to the existing menu at nihancafe.com."
      },
      benchmarks: {
        method: "Reviewed Wednesday 25 Nov 2026 in headless Chrome at 1440×900 and 390×844, plus a full-page capture. Only what was observed is recorded; there are no performance measurements here.",
        headers: ["Site", "What we saw", "Takeaway"],
        keys: ["seen", "lesson"],
        rows: [
          { name: "nihancafe.com", where: "the café’s own menu", href: "https://nihancafe.com/menu", seen: "Sand and paper palette, brown accent, Georgia italic wordmark; a searchable menu of about 120 items with dated prices. Well built on mobile. No hours, map, Instagram, rating, or ordering information.", lesson: "The menu is solved and should be linked, not rebuilt. The new page is the front door: hours, place, proof, orders." },
          { name: "Çiya Sofrası", where: "Kadıköy", href: "https://www.ciya.com.tr/", seen: "A fixed-width table layout on olive, Verdana, image navigation. Not responsive at 390 px. “Günün menüsü” is a top-level idea.", lesson: "Even a famous Kadıköy kitchen relies on reputation more than its site. Story plus food categories is a natural structure; “günün menüsü” belongs near the top." },
          { name: "Kırıntı", where: "Istanbul", href: "https://www.kirinti.com.tr/", seen: "Strong retro identity, gold display type, off-white paper, a three-slide hero carousel. Readable on mobile, with a tel: link and no WhatsApp.", lesson: "A nostalgic Turkish voice can make a café memorable, but a carousel hides content and illustrations can outrank the food." },
          { name: "Pigro Coffee", where: "Bostancı", href: "https://www.pigrocoffee.com/", seen: "Black page, caps headings. On 25 Nov 2026 the logo and most section images failed to load. No tel: or WhatsApp; content is about the chain, not the Bostancı shop.", lesson: "The local bar is low: a fast page whose images always load already stands out. Avoid caps-only dark templates." },
          { name: "Kronotrop", where: "Istanbul", href: "https://www.kronotrop.com.tr/", seen: "Warm grey, strong product photography on plain backgrounds, e-commerce first. An app-update banner sat in the H1 on load, followed by a cookie modal.", lesson: "Consistent product photography on one background makes a grid look premium, but a pop-up stack buries the offer." },
          { name: "Ottolenghi", where: "London", href: "https://ottolenghi.co.uk/", seen: "White page, a pinned “Book a table” CTA, and a hero that promotes catering and group dining. A cookie banner covered the lower half on mobile.", lesson: "Catering and group orders deserve a first-screen slot. Top-down food photography suits deli-style dishes." },
          { name: "Tartine", where: "San Francisco", href: "https://tartinebakery.com/", seen: "Typewriter-like monospaced type, an ochre order button, and its own blocks for special-order cakes. A cookie banner covered most of the first screen.", lesson: "Special-order cakes as their own block matches Nihan’s yaş pasta and bayram orders." },
          { name: "GAIL’s Bakery", where: "London", href: "https://gailsbread.co.uk/", seen: "A clean grotesk with a handwritten script accent, cream ground, and occasion-led merchandising (catering, gifts). Readable on mobile.", lesson: "A single handwritten accent humanises a clean type system, a good fit for the script “Nihan” wordmark; occasion-led merchandising is a useful pattern." }
        ],
        notReviewed: "Failed to load on 25 Nov 2026: Kantin (HTTP 500), Baylan Pastanesi, Van Kahvaltı Evi and Mangerie (connection closed), Lokanta Maya (robot challenge), Privato Cafe (a domain-sale page), Honey & Co (Cloudflare 403).",
        after: "Of the Turkish café sites tried besides nihancafe.com, most were broken, unresponsive or blocked. Nobody in the local set showed today’s hours, a map and a call button together on the first screen. Cookie walls, pop-ups and carousels covered the offer on four of the sites reviewed — none of that belongs on this page."
      },
      evaluation: {
        note: "Scores are the designer's judgement after building all three directions, not user-test results.",
        criteria: [
          ["Mobile first screen answers open / where / call", 4, 3, 5],
          ["Feels like Nihan (home kitchen, woman-owned, script sign)", 5, 3, 3],
          ["Makes the food appetising with real photos", 4, 5, 3],
          ["Continuity with nihancafe.com/menu (hand-off)", 5, 2, 2],
          ["Orders and catering visibility", 4, 5, 4],
          ["Menu scanability with dated prices", 4, 3, 5],
          ["Distinct from local benchmarks", 3, 4, 5],
          ["Easy to maintain when prices change", 4, 3, 5]
        ],
        totals: [33, 28, 32],
        measures: {
          title: "Measured on the builds: desktop page length",
          rows: [["A", 4256], ["B", 6461], ["C", 3336]],
          classTitle: "Mobile page length",
          classRows: [["A", 6147], ["B", 7051], ["C", 5826]],
          note: "A with every menu tab expanded measured 14,667 px on mobile — why tabs were kept."
        }
      },
      solution: {
        why: [
          "A scored highest (33/40), including 5 for feeling like Nihan and 5 for handing off to the existing menu.",
          "The brown #7A3E22 extends the menu site’s #783F23, so the front door and the menu can feel like one place.",
          "Menu tabs were kept because expanding every tab measured 14,667 px on mobile."
        ],
        needs: [
          "Permission to use the Google-listing and nihancafe.com photographs.",
          "Confirm WhatsApp on the 0544 number, the email, and the Getir and Uber Eats listings.",
          "A real logo file."
        ],
        how: "A visitor from Google or Instagram sees what the café is (a home-style kitchen in Bostancı), whether it is open, the 5.0 rating from 136 reviews, where it is, and how to call or order, then is sent on to the existing menu at nihancafe.com. Every fact on the page comes from the public listings and the café’s own menu, dated 16.11.2026, in the brief."
      }
    }
  },
{
    slug: "speaksynq",
    title: "Speaksynq",
    category: "digital",
    context: "Collabry",
    year: "2024",
    role: "Product Manager",
    summary: "A Collabry app I worked on as Product Manager.",
    scope: ["UI/UX", "Product & market analysis", "App logo", "Social content"],
    media: [
      {"src": "assets/work/speaksynq/web/a-01.webp", "alt": "Speaksynq web screen: Landing · Welcome", "caption": "Landing · Welcome", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop", "hot": [0.4319, 0.72, 0.1361, 0.0533]},
      {"src": "assets/work/speaksynq/web/a-02.webp", "alt": "Speaksynq web screen: How it works · 1 Listen", "caption": "How it works · 1 Listen", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-03.webp", "alt": "Speaksynq web screen: How it works · 2 Your turn", "caption": "How it works · 2 Your turn", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-04.webp", "alt": "Speaksynq web screen: How it works · 3 Your score", "caption": "How it works · 3 Your score", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-05.webp", "alt": "Speaksynq web screen: Microphone · Primer", "caption": "Microphone · Primer", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop", "hot": [0.426, 0.6367, 0.1479, 0.0533]},
      {"src": "assets/work/speaksynq/web/a-06.webp", "alt": "Speaksynq web screen: Microphone · Chrome prompt", "caption": "Microphone · Chrome prompt", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-07.webp", "alt": "Speaksynq web screen: Microphone · Denied (re-enable)", "caption": "Microphone · Denied (re-enable)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-08.webp", "alt": "Speaksynq web screen: First sentence · Listen", "caption": "First sentence · Listen", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-09.webp", "alt": "Speaksynq web screen: First sentence · Your turn", "caption": "First sentence · Your turn", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-10.webp", "alt": "Speaksynq web screen: First sentence · You’re speaking", "caption": "First sentence · You’re speaking", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-11.webp", "alt": "Speaksynq web screen: First sentence · Pass → practice", "caption": "First sentence · Pass → practice", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-12.webp", "alt": "Speaksynq web screen: Listen · Playing (word 2)", "caption": "Listen · Playing (word 2)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-13.webp", "alt": "Speaksynq web screen: Listen · Playing (word 5)", "caption": "Listen · Playing (word 5)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-14.webp", "alt": "Speaksynq web screen: Listen · Paused", "caption": "Listen · Paused", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-15.webp", "alt": "Speaksynq web screen: Your turn · Listening for you", "caption": "Your turn · Listening for you", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-16.webp", "alt": "Speaksynq web screen: Recording · You’re speaking (live level)", "caption": "Recording · You’re speaking (live level)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-17.webp", "alt": "Speaksynq web screen: Recording · Auto-stop on silence", "caption": "Recording · Auto-stop on silence", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-18.webp", "alt": "Speaksynq web screen: Analysing", "caption": "Analysing", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-19.webp", "alt": "Speaksynq web screen: Score · Reveal (counting)", "caption": "Score · Reveal (counting)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-20.webp", "alt": "Speaksynq web screen: Score · Reveal (final)", "caption": "Score · Reveal (final)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-21.webp", "alt": "Speaksynq web screen: Feedback · Almost (72)", "caption": "Feedback · Almost (72)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop", "hot": [0.266, 0.8644, 0.1306, 0.0533]},
      {"src": "assets/work/speaksynq/web/a-22.webp", "alt": "Speaksynq web screen: Try again · Your turn (once more)", "caption": "Try again · Your turn (once more)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-23.webp", "alt": "Speaksynq web screen: Feedback · Great", "caption": "Feedback · Great", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop", "hot": [0.266, 0.8644, 0.1306, 0.0533]},
      {"src": "assets/work/speaksynq/web/a-24.webp", "alt": "Speaksynq web screen: Listen again · Replay", "caption": "Listen again · Replay", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-25.webp", "alt": "Speaksynq web screen: Shortcuts sheet (?)", "caption": "Shortcuts sheet (?)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-26.webp", "alt": "Speaksynq web screen: Queue rail expanded (Q)", "caption": "Queue rail expanded (Q)", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/a-27.webp", "alt": "Speaksynq web screen: Session summary", "caption": "Session summary", "width": 1440, "height": 900, "group": "Web", "row": "A · Full journey · onboarding → mic → first sentence → practice loop"},
      {"src": "assets/work/speaksynq/web/b-01.webp", "alt": "Speaksynq web screen: Logged out · D → Sign in", "caption": "Logged out · D → Sign in", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-02.webp", "alt": "Speaksynq web screen: Signed in", "caption": "Signed in", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-03.webp", "alt": "Speaksynq web screen: Checking your plan", "caption": "Checking your plan", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-04.webp", "alt": "Speaksynq web screen: Free → Paywall", "caption": "Free → Paywall", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report", "hot": [0.3563, 0.69, 0.2875, 0.0533]},
      {"src": "assets/work/speaksynq/web/b-05.webp", "alt": "Speaksynq web screen: Paywall · Monthly", "caption": "Paywall · Monthly", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report", "hot": [0.3563, 0.69, 0.2875, 0.0533]},
      {"src": "assets/work/speaksynq/web/b-06.webp", "alt": "Speaksynq web screen: Payment · Processing", "caption": "Payment · Processing", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-07.webp", "alt": "Speaksynq web screen: Payment · Success", "caption": "Payment · Success", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-08.webp", "alt": "Speaksynq web screen: Report drawer · Words (Premium)", "caption": "Report drawer · Words (Premium)", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-09.webp", "alt": "Speaksynq web screen: Report drawer · Sounds", "caption": "Report drawer · Sounds", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-10.webp", "alt": "Speaksynq web screen: Word detail · “thought”", "caption": "Word detail · “thought”", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-11.webp", "alt": "Speaksynq web screen: Practice this sound · /θ/", "caption": "Practice this sound · /θ/", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/b-12.webp", "alt": "Speaksynq web screen: Report · Full page", "caption": "Report · Full page", "width": 1440, "height": 900, "group": "Web", "row": "B · Report · logged out → sign in → plan check → paywall → report"},
      {"src": "assets/work/speaksynq/web/c-01.webp", "alt": "Speaksynq web screen: Feedback · Almost (72)", "caption": "Feedback · Almost (72)", "width": 1440, "height": 900, "group": "Web", "row": "C · Report · logged in (Free) → plan check → paywall → checkout states", "hot": [0.266, 0.8644, 0.1306, 0.0533]},
      {"src": "assets/work/speaksynq/web/c-02.webp", "alt": "Speaksynq web screen: Checking your plan", "caption": "Checking your plan", "width": 1440, "height": 900, "group": "Web", "row": "C · Report · logged in (Free) → plan check → paywall → checkout states"},
      {"src": "assets/work/speaksynq/web/c-03.webp", "alt": "Speaksynq web screen: Free → Paywall", "caption": "Free → Paywall", "width": 1440, "height": 900, "group": "Web", "row": "C · Report · logged in (Free) → plan check → paywall → checkout states", "hot": [0.3563, 0.69, 0.2875, 0.0533]},
      {"src": "assets/work/speaksynq/web/c-04.webp", "alt": "Speaksynq web screen: Payment · Processing", "caption": "Payment · Processing", "width": 1440, "height": 900, "group": "Web", "row": "C · Report · logged in (Free) → plan check → paywall → checkout states"},
      {"src": "assets/work/speaksynq/web/c-05.webp", "alt": "Speaksynq web screen: Payment · Failed", "caption": "Payment · Failed", "width": 1440, "height": 900, "group": "Web", "row": "C · Report · logged in (Free) → plan check → paywall → checkout states"},
      {"src": "assets/work/speaksynq/web/c-06.webp", "alt": "Speaksynq web screen: Payment · Cancelled", "caption": "Payment · Cancelled", "width": 1440, "height": 900, "group": "Web", "row": "C · Report · logged in (Free) → plan check → paywall → checkout states"},
      {"src": "assets/work/speaksynq/web/d-01.webp", "alt": "Speaksynq web screen: Listen · Playing (word 2)", "caption": "Listen · Playing (word 2)", "width": 1440, "height": 900, "group": "Web", "row": "D · Avatar menu & settings"},
      {"src": "assets/work/speaksynq/web/d-02.webp", "alt": "Speaksynq web screen: Settings · Subscription (Free)", "caption": "Settings · Subscription (Free)", "width": 1440, "height": 900, "group": "Web", "row": "D · Avatar menu & settings", "hot": [0.3007, 0.3878, 0.1299, 0.0533]},
      {"src": "assets/work/speaksynq/web/d-03.webp", "alt": "Speaksynq web screen: Settings · Notifications", "caption": "Settings · Notifications", "width": 1440, "height": 900, "group": "Web", "row": "D · Avatar menu & settings"},
      {"src": "assets/work/speaksynq/web/d-04.webp", "alt": "Speaksynq web screen: Settings · Appearance", "caption": "Settings · Appearance", "width": 1440, "height": 900, "group": "Web", "row": "D · Avatar menu & settings"},
      {"src": "assets/work/speaksynq/web/d-05.webp", "alt": "Speaksynq web screen: Settings · Privacy", "caption": "Settings · Privacy", "width": 1440, "height": 900, "group": "Web", "row": "D · Avatar menu & settings"},
      {"src": "assets/work/speaksynq/web/d-06.webp", "alt": "Speaksynq web screen: Settings · Delete account", "caption": "Settings · Delete account", "width": 1440, "height": 900, "group": "Web", "row": "D · Avatar menu & settings"},
      {"src": "assets/work/speaksynq/web/d-07.webp", "alt": "Speaksynq web screen: Premium gate (Free)", "caption": "Premium gate (Free)", "width": 1440, "height": 900, "group": "Web", "row": "D · Avatar menu & settings", "hot": [0.3563, 0.69, 0.2875, 0.0533]},
      {"src": "assets/work/speaksynq/web/e-01.webp", "alt": "Speaksynq web screen: Progress · Dashboard", "caption": "Progress · Dashboard", "width": 1440, "height": 1440, "group": "Web", "row": "E · Progress & My Content", "hot": [0.3646, 0.741, 0.0764, 0.0333]},
      {"src": "assets/work/speaksynq/web/e-02.webp", "alt": "Speaksynq web screen: History · Sorted by score", "caption": "History · Sorted by score", "width": 1440, "height": 900, "group": "Web", "row": "E · Progress & My Content"},
      {"src": "assets/work/speaksynq/web/e-03.webp", "alt": "Speaksynq web screen: Session detail", "caption": "Session detail", "width": 1440, "height": 900, "group": "Web", "row": "E · Progress & My Content"},
      {"src": "assets/work/speaksynq/web/e-04.webp", "alt": "Speaksynq web screen: Library · Grid", "caption": "Library · Grid", "width": 1440, "height": 900, "group": "Web", "row": "E · Progress & My Content", "hot": [0.7972, 0.1244, 0.1194, 0.0533]},
      {"src": "assets/work/speaksynq/web/e-05.webp", "alt": "Speaksynq web screen: Paste a link", "caption": "Paste a link", "width": 1440, "height": 900, "group": "Web", "row": "E · Progress & My Content", "hot": [0.3563, 0.5878, 0.2875, 0.0533]},
      {"src": "assets/work/speaksynq/web/e-06.webp", "alt": "Speaksynq web screen: Link · Preview", "caption": "Link · Preview", "width": 1440, "height": 900, "group": "Web", "row": "E · Progress & My Content"},
      {"src": "assets/work/speaksynq/web/e-07.webp", "alt": "Speaksynq web screen: Processing", "caption": "Processing", "width": 1440, "height": 900, "group": "Web", "row": "E · Progress & My Content"},
      {"src": "assets/work/speaksynq/web/e-08.webp", "alt": "Speaksynq web screen: Segment editor", "caption": "Segment editor", "width": 1440, "height": 900, "group": "Web", "row": "E · Progress & My Content"},
      {"src": "assets/work/speaksynq/web/e-09.webp", "alt": "Speaksynq web screen: Practise My Content", "caption": "Practise My Content", "width": 1440, "height": 900, "group": "Web", "row": "E · Progress & My Content"},
      {"src": "assets/work/speaksynq/mobile/m0-01.webp", "alt": "Speaksynq mobile screen: Welcome", "caption": "Welcome", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)", "hot": [0.0814, 0.8662, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m0-02.webp", "alt": "Speaksynq mobile screen: How it works · 1 Listen", "caption": "How it works · 1 Listen", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)"},
      {"src": "assets/work/speaksynq/mobile/m0-03.webp", "alt": "Speaksynq mobile screen: How it works · 2 Your turn", "caption": "How it works · 2 Your turn", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)"},
      {"src": "assets/work/speaksynq/mobile/m0-04.webp", "alt": "Speaksynq mobile screen: How it works · 3 Your score", "caption": "How it works · 3 Your score", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)", "hot": [0.0814, 0.8662, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m0-05.webp", "alt": "Speaksynq mobile screen: Microphone · Primer", "caption": "Microphone · Primer", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)", "hot": [0.0814, 0.8662, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m0-06.webp", "alt": "Speaksynq mobile screen: Microphone · System dialog", "caption": "Microphone · System dialog", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)", "hot": [0.0814, 0.8662, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m0-07.webp", "alt": "Speaksynq mobile screen: Microphone · Denied", "caption": "Microphone · Denied", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)", "hot": [0.0814, 0.8662, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m0-08.webp", "alt": "Speaksynq mobile screen: First sentence · Listen", "caption": "First sentence · Listen", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)"},
      {"src": "assets/work/speaksynq/mobile/m0-09.webp", "alt": "Speaksynq mobile screen: First sentence · Your turn", "caption": "First sentence · Your turn", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)"},
      {"src": "assets/work/speaksynq/mobile/m0-10.webp", "alt": "Speaksynq mobile screen: First sentence · You’re speaking", "caption": "First sentence · You’re speaking", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)"},
      {"src": "assets/work/speaksynq/mobile/m0-11.webp", "alt": "Speaksynq mobile screen: First sentence · Pass → practice", "caption": "First sentence · Pass → practice", "width": 393, "height": 852, "group": "Mobile", "row": "Onboarding (simplified)"},
      {"src": "assets/work/speaksynq/mobile/m1-01.webp", "alt": "Speaksynq mobile screen: Onboarding · Mic check (pass → first sentence starts)", "caption": "Onboarding · Mic check (pass → first sentence starts)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-02.webp", "alt": "Speaksynq mobile screen: Listen · Audio loading", "caption": "Listen · Audio loading", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-03.webp", "alt": "Speaksynq mobile screen: Listen · Playing (word 2)", "caption": "Listen · Playing (word 2)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-04.webp", "alt": "Speaksynq mobile screen: Listen · Playing (word 5)", "caption": "Listen · Playing (word 5)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-05.webp", "alt": "Speaksynq mobile screen: Your turn · Mic appears", "caption": "Your turn · Mic appears", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-06.webp", "alt": "Speaksynq mobile screen: Your turn · Listening for you", "caption": "Your turn · Listening for you", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-07.webp", "alt": "Speaksynq mobile screen: Recording · You’re speaking", "caption": "Recording · You’re speaking", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-08.webp", "alt": "Speaksynq mobile screen: Recording · Letter missed (thrown)", "caption": "Recording · Letter missed (thrown)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-09.webp", "alt": "Speaksynq mobile screen: Silence · Auto-stop", "caption": "Silence · Auto-stop", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-10.webp", "alt": "Speaksynq mobile screen: Analysing", "caption": "Analysing", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-11.webp", "alt": "Speaksynq mobile screen: Reveal · Start (0)", "caption": "Reveal · Start (0)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-12.webp", "alt": "Speaksynq mobile screen: Reveal · Counting (54)", "caption": "Reveal · Counting (54)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-13.webp", "alt": "Speaksynq mobile screen: Reveal · Final (91)", "caption": "Reveal · Final (91)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-14.webp", "alt": "Speaksynq mobile screen: Feedback · Great (91)", "caption": "Feedback · Great (91)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback", "hot": [0.0814, 0.7512, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m1-15.webp", "alt": "Speaksynq mobile screen: Try again · Your turn (once more)", "caption": "Try again · Your turn (once more)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m1-16.webp", "alt": "Speaksynq mobile screen: Listen again · Replay", "caption": "Listen again · Replay", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 1 · Mic check → practice → score → feedback"},
      {"src": "assets/work/speaksynq/mobile/m2-01.webp", "alt": "Speaksynq mobile screen: Sign-in sheet · Default", "caption": "Sign-in sheet · Default", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 2 · Detailed Report · logged out → sign in → paywall → report"},
      {"src": "assets/work/speaksynq/mobile/m2-02.webp", "alt": "Speaksynq mobile screen: Apple · Signing in", "caption": "Apple · Signing in", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 2 · Detailed Report · logged out → sign in → paywall → report"},
      {"src": "assets/work/speaksynq/mobile/m2-03.webp", "alt": "Speaksynq mobile screen: Paywall · Yearly (trial)", "caption": "Paywall · Yearly (trial)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 2 · Detailed Report · logged out → sign in → paywall → report", "hot": [0.0814, 0.7512, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m2-04.webp", "alt": "Speaksynq mobile screen: Purchase · Processing", "caption": "Purchase · Processing", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 2 · Detailed Report · logged out → sign in → paywall → report"},
      {"src": "assets/work/speaksynq/mobile/m2-05.webp", "alt": "Speaksynq mobile screen: Purchase · Success", "caption": "Purchase · Success", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 2 · Detailed Report · logged out → sign in → paywall → report", "hot": [0.0814, 0.8216, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m2-06.webp", "alt": "Speaksynq mobile screen: Report · Words", "caption": "Report · Words", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 2 · Detailed Report · logged out → sign in → paywall → report"},
      {"src": "assets/work/speaksynq/mobile/m2-07.webp", "alt": "Speaksynq mobile screen: Purchase · Cancelled", "caption": "Purchase · Cancelled", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 2 · Detailed Report · logged out → sign in → paywall → report", "hot": [0.0814, 0.7512, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m3-01.webp", "alt": "Speaksynq mobile screen: Feedback · Fair (72) · letters", "caption": "Feedback · Fair (72) · letters", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 3 · Detailed Report · logged in, Free", "hot": [0.0814, 0.7512, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m3-02.webp", "alt": "Speaksynq mobile screen: Checking premium", "caption": "Checking premium", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 3 · Detailed Report · logged in, Free"},
      {"src": "assets/work/speaksynq/mobile/m3-03.webp", "alt": "Speaksynq mobile screen: Paywall · Monthly", "caption": "Paywall · Monthly", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 3 · Detailed Report · logged in, Free", "hot": [0.0814, 0.7512, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m4-01.webp", "alt": "Speaksynq mobile screen: Avatar states (on practice)", "caption": "Avatar states (on practice)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content"},
      {"src": "assets/work/speaksynq/mobile/m4-02.webp", "alt": "Speaksynq mobile screen: Progress · Overview", "caption": "Progress · Overview", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content"},
      {"src": "assets/work/speaksynq/mobile/m4-03.webp", "alt": "Speaksynq mobile screen: Activity · Bars & heatmap", "caption": "Activity · Bars & heatmap", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content"},
      {"src": "assets/work/speaksynq/mobile/m4-04.webp", "alt": "Speaksynq mobile screen: History", "caption": "History", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content"},
      {"src": "assets/work/speaksynq/mobile/m4-05.webp", "alt": "Speaksynq mobile screen: Session detail", "caption": "Session detail", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content", "hot": [0.0814, 0.7934, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m4-06.webp", "alt": "Speaksynq mobile screen: Weakest sounds", "caption": "Weakest sounds", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content"},
      {"src": "assets/work/speaksynq/mobile/m4-07.webp", "alt": "Speaksynq mobile screen: Premium gate (Free user)", "caption": "Premium gate (Free user)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content", "hot": [0.0814, 0.7934, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m4-08.webp", "alt": "Speaksynq mobile screen: Paywall · Feature gate (My Content)", "caption": "Paywall · Feature gate (My Content)", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content", "hot": [0.0814, 0.7512, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/mobile/m4-09.webp", "alt": "Speaksynq mobile screen: Subscription · Free", "caption": "Subscription · Free", "width": 393, "height": 852, "group": "Mobile", "row": "Flow 4 · Avatar → account, progress, My Content", "hot": [0.0814, 0.3873, 0.8372, 0.0657]},
      {"src": "assets/work/speaksynq/system/foundations.webp", "alt": "Speaksynq design system foundations: colour tokens, type scale, spacing, radius and motion tokens", "caption": "Foundations", "width": 2200, "height": 1830, "group": "Design system", "row": "Foundations & colour", "kind": "board"},
      {"src": "assets/work/speaksynq/system/color-dark-light.webp", "alt": "Semantic colour tokens in dark and light mode, with contrast ratios", "caption": "Colour · Dark vs Light", "width": 1660, "height": 1440, "group": "Design system", "row": "Foundations & colour", "kind": "board"},
      {"src": "assets/work/speaksynq/system/button.webp", "alt": "Speaksynq component: Button", "caption": "Button", "width": 746, "height": 120, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/orb.webp", "alt": "Speaksynq component: Orb", "caption": "Orb", "width": 616, "height": 184, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/word-token.webp", "alt": "Speaksynq component: Word Token", "caption": "Word Token", "width": 644, "height": 184, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/score.webp", "alt": "Speaksynq component: Score", "caption": "Score", "width": 712, "height": 408, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/tip.webp", "alt": "Speaksynq component: Tip", "caption": "Tip", "width": 489, "height": 412, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/list-row.webp", "alt": "Speaksynq component: List Row", "caption": "List Row", "width": 329, "height": 56, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/sound-chip.webp", "alt": "Speaksynq component: Sound Chip", "caption": "Sound Chip", "width": 226, "height": 100, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/audio-pill.webp", "alt": "Speaksynq component: Audio Pill", "caption": "Audio Pill", "width": 274, "height": 100, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/level-bars.webp", "alt": "Speaksynq component: Level Bars", "caption": "Level Bars", "width": 405, "height": 231, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/set-ring.webp", "alt": "Speaksynq component: Set Ring", "caption": "Set Ring", "width": 464, "height": 252, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/wave-strip.webp", "alt": "Speaksynq component: Wave Strip", "caption": "Wave Strip", "width": 409, "height": 560, "group": "Design system", "row": "Components", "kind": "component"},
      {"src": "assets/work/speaksynq/system/information-architecture.webp", "alt": "Information architecture map of the Speaksynq app", "caption": "Information architecture & navigation", "width": 1600, "height": 1038, "group": "System design", "row": "Architecture & flows", "kind": "board"},
      {"src": "assets/work/speaksynq/system/user-journey.webp", "alt": "User journey diagram with the main flows and decision points", "caption": "User journey · main flows", "width": 1600, "height": 1464, "group": "System design", "row": "Architecture & flows", "kind": "board"}
    ]
  },
{
    slug: "citi-piti-terzi",
    title: "Çıtı Pıtı Terzi",
    category: "visual",
    context: "Logo design",
    year: "2026",
    role: "Logo & visual identity",
    summary: "A logo and visual identity for a neighbourhood tailor in Beşiktaş, built around the name çıtı pıtı.",
    scope: ["Logo design", "Visual identity", "Brand system", "Website design"],
    showcase: "page",
    media: [
      { src: "assets/work/citi-piti-terzi/logo/F2-lockup-light.svg", alt: "Çıtı Pıtı Terzi lockup on cream: the wordmark with needle-shaped ı letters and the line Terzi · Zafer Usta · Beşiktaş.", caption: "Lockup · light", width: 1200, height: 554, group: "Logo", row: "Lockup", kind: "component" },
      { src: "assets/work/citi-piti-terzi/logo/F2-lockup-dark.svg", alt: "Çıtı Pıtı Terzi lockup on ink: cream wordmark, pink needle letters, and the Beşiktaş sub-line.", caption: "Lockup · dark", width: 1200, height: 554, group: "Logo", row: "Lockup", kind: "component" },
      { src: "assets/work/citi-piti-terzi/logo/F2-icon-light.svg", alt: "Çıtı Pıtı Terzi icon on cream: a needle threaded through its eye, set in a pink arched window shape.", caption: "Icon · light", width: 560, height: 560, group: "Logo", row: "Icon", kind: "component" },
      { src: "assets/work/citi-piti-terzi/logo/F2-icon-dark.svg", alt: "Çıtı Pıtı Terzi icon on ink: the arched pink window with a cream needle and thread.", caption: "Icon · dark", width: 560, height: 560, group: "Logo", row: "Icon", kind: "component" },
      { src: "assets/work/citi-piti-terzi/logo/F2-wordmark-light.svg", alt: "Çıtı Pıtı wordmark on cream, without the sub-line, showing the four needle-shaped ı letters.", caption: "Wordmark · light", width: 1200, height: 468, group: "Logo", row: "Wordmark", kind: "component" },
      { src: "assets/work/citi-piti-terzi/logo/F2-wordmark-dark.svg", alt: "Çıtı Pıtı wordmark on ink, without the sub-line.", caption: "Wordmark · dark", width: 1200, height: 468, group: "Logo", row: "Wordmark", kind: "component" },
      { src: "assets/work/citi-piti-terzi/directions/concept-sheet.webp", alt: "Sheet of seven logo concepts for Çıtı Pıtı Terzi, A to G, with the refined F2 mark on a dark panel labelled as the result of two refinement rounds.", caption: "Seven concepts and the F2 refinement", width: 2000, height: 1456, group: "Directions", row: "A–G", kind: "board" },
      { src: "assets/work/citi-piti-terzi/brand/sheet-F2.webp", alt: "Brand sheet for the final F2 mark: lockups on light and dark, the arched-window icon, 110 px avatar, 32 px favicon, and a 180 px-wide lockup.", caption: "F2 brand sheet", width: 1600, height: 900, group: "Brand", row: "System", kind: "board" },
      { src: "assets/work/citi-piti-terzi/applications/mock-F2.webp", alt: "Applied mock-ups of the F2 logo: a shop-window and hanging sign, a phone profile at 110 px, and a visiting card with the shop’s own address and phone number.", caption: "Window, profile and card", width: 2000, height: 844, group: "Applications", row: "Mock-ups", kind: "board" },
      { src: "assets/work/citi-piti-terzi/web/home.webp", alt: "Çıtı Pıtı Terzi website homepage: headline “Paçadan fermuara, her türlü tadilat.”, an open-now chip, a call button, the 5.0 rating from 547 Google reviews, and the logo in the nav.", caption: "Homepage", width: 1440, height: 821, group: "Web", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/web/hizmetler.webp", alt: "Services section of the Çıtı Pıtı Terzi website, set as icon cards.", caption: "Services", width: 1440, height: 567, group: "Web", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/web/atolye.webp", alt: "Atelier section with the line “Adı çıtı pıtı, işi titiz.” and a photograph of the workshop interior.", caption: "Atelier", width: 1440, height: 453, group: "Web", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/web/yorumlar.webp", alt: "Google ratings section showing 547 reviews with an average of 5.0, dated 3 December 2026, and score bars, with no review quotes.", caption: "Reviews", width: 1440, height: 429, group: "Web", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/web/iletisim.webp", alt: "Location and hours for the Beşiktaş shop, with a click-to-load map and the shop’s own phone number.", caption: "Location", width: 1440, height: 806, group: "Web", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/mobile/home.webp", alt: "Mobile homepage of the Çıtı Pıtı Terzi website, with the headline, open-now chip, rating and a sticky call bar.", caption: "Home", width: 390, height: 844, group: "Mobile", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/mobile/hizmetler.webp", alt: "Mobile services section of the Çıtı Pıtı Terzi website.", caption: "Services", width: 390, height: 958, group: "Mobile", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/mobile/atolye.webp", alt: "Mobile atelier section with the workshop photograph.", caption: "Atelier", width: 390, height: 820, group: "Mobile", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/mobile/yorumlar.webp", alt: "Mobile Google ratings section, 547 reviews averaging 5.0.", caption: "Reviews", width: 390, height: 708, group: "Mobile", row: "Pembe İğne" },
      { src: "assets/work/citi-piti-terzi/mobile/iletisim.webp", alt: "Mobile location and hours, with a click-to-load map.", caption: "Location", width: 390, height: 1502, group: "Mobile", row: "Pembe İğne" }
    ],
    caseStudy: {
      title: "A logo only this name can have",
      lede: "Seven logo directions and three website directions for a Beşiktaş neighbourhood tailor, built, compared and narrowed to one mark and one page.",
      disclaimer: "This is Hediyeh Khodashenas's design proposal for a prospective client, not the shop's official site.",
      decision: {
        title: "Build logo F “İğne Gözlü ı”, in its second refinement (F2).",
        score: "52",
        outOf: "60",
        label: "Logo F · İğne Gözlü ı",
        text: "F scored 52 out of 60 after two refinement rounds (49 before). The four dotless ı in ÇITI PITI become sewing needles, with thread running through the last eye. The matching site is Direction A, Pembe İğne, at 36 out of 40.",
        refinementsLabel: "Two rounds of refinement on F",
        refinements: [
          "Round 1 (F1): the first needles were straight-sided with a short conical tip and read as pencils; at 1.32× x-height the ı risked reading as “l”. They were shortened to 1.04× x-height, given a long curved taper that dips below the baseline, and a slimmer slotted eye, with the thread passing through the last eye.",
          "Round 2 (F2, final): the icon sits inside the shop’s arched window shape in vitrin pink, so the mark also carries the equity of concept E. A wordmark-only variant is used in the nav. The sub-line “TERZİ · ZAFER USTA · BEŞİKTAŞ” is used only above 240 px wide."
        ],
        others: [
          { key: "A", score: "45", text: "İplik Kuyruğu scored 45. Warm and legible, but it reads as café or bakery — Fraunces is widely used in food — and the stitch line vanishes under 200 px." },
          { key: "E", score: "45", text: "Vitrin Kemeri also scored 45. It has full continuity with the existing pink window lettering, but it is a tidy-up of that lettering, not a new idea, and the arch spacing is irregular at small sizes." }
        ]
      },
      compare: [
        { src: "assets/work/citi-piti-terzi/directions/concept-sheet.webp", width: 2000, height: 1456, caption: "Seven logo concepts, plus the F2 refinement", alt: "A sheet of seven logo concepts, A to G, with the refined F2 mark on a dark panel." }
      ],
      directions: [
        {
          key: "F", name: "İğne Gözlü ı", score: "52", recommended: true,
          idea: "The four dotless ı become sewing needles; thread runs through the last eye.",
          swatches: ["#D7336B", "#1E2433", "#F7F1E6"],
          facts: [
            ["Type", "Baloo 2 (800). Rounded, heavy and friendly, with stems wide enough to become needles, and a full Turkish character set."],
            ["Colours", "Ink #1E2433 with pink needles #D7336B. The final icon sits in vitrin pink, the colour cleaned from the existing window vinyl."],
            ["Why it was kept", "It uses the one thing only this name has; it is Turkish-specific; and it is playful in the same way as “çıtı pıtı”."]
          ],
          desktop: { src: "assets/work/citi-piti-terzi/case-study/sheet-F2.webp", width: 1600, height: 900, caption: "F2 brand sheet", alt: "Brand sheet for the final F2 mark, with lockups, the arched-window icon and small-size checks." }
        },
        {
          key: "A", name: "İplik Kuyruğu", score: "45",
          idea: "The ç’s cedilla becomes a pink thread that runs as a running stitch under the word and ends in a needle.",
          swatches: ["#1E2433", "#D7336B", "#F7F1E6"],
          facts: [
            ["Type", "Fraunces 640, SOFT 100, WONK."],
            ["Colours", "Ink #1E2433, pink #D7336B."],
            ["Why it was not chosen", "Warm and legible, but it reads as café or bakery, and the stitch line vanishes under 200 px."]
          ],
          desktop: { src: "assets/work/citi-piti-terzi/case-study/sheet-A.webp", width: 1600, height: 900, caption: "A brand sheet", alt: "Brand sheet for concept A, İplik Kuyruğu." }
        },
        {
          key: "E", name: "Vitrin Kemeri", score: "45",
          idea: "The existing arched pink window lettering, redrawn properly.",
          swatches: ["#D7336B", "#1E2433"],
          facts: [
            ["Type", "DM Serif Display."],
            ["Colours", "Pink and ink."],
            ["Why it was not chosen", "It scores 10 for continuity, but it is a tidy-up, not a new idea; arch text spacing is irregular at small sizes. Its window-arch equity was carried into the F2 icon."]
          ],
          desktop: { src: "assets/work/citi-piti-terzi/case-study/sheet-E.webp", width: 1600, height: 900, caption: "E brand sheet", alt: "Brand sheet for concept E, Vitrin Kemeri." }
        }
      ],
      problem: {
        facts: [
          ["Business", "Çıtı Pıtı Terzi Zafer Usta, a tailor at Türkali, İmamzade Sk. No:4/A, Beşiktaş, Istanbul."],
          ["Proof it already has", "Google 5.0 from 547 reviews (3 Dec 2026). No website (Google shows “Web sitesi ekleyin”), and no Instagram was found."],
          ["Existing identity", "The only identity is hot-pink vinyl lettering on the shop window: a serif arched “ÇITI PITI TERZİ”, then “ZAFER USTA” and the phone number. No logo, no symbol, no fascia sign."],
          ["The opportunity", "Every Istanbul tailor site reviewed uses the same fashion-house look (Didone italic, cream or black, scissors or monogram). The name “çıtı pıtı” (small, dainty, cute) is a gift no competitor has."]
        ],
        job: "Answer whether he is open, where exactly the shop is, whether he can do the job, and let the visitor call.",
        jobDetail: "A mobile-first, Turkish, one-page site, with a telephone call as the first action, a map that loads on request, and live open or closed hours."
      },
      benchmarks: {
        method: "Captured Thursday 3 Dec 2026, 10:25–10:30 (Europe/Istanbul) in headless Chrome at 1440×900 and 390×844. Only what was on the page is recorded.",
        headers: ["Site", "What we saw", "Takeaway"],
        keys: ["seen", "lesson"],
        rows: [
          { name: "Terzi Yaşar", where: "Kadıköy", href: "https://terziyasar.com/", seen: "Bodoni Moda headline on cream, owner portrait in an arch, Arayın / WhatsApp / Yol tarifi in a sticky mobile bar. Small scissors glyph plus a serif wordmark.", lesson: "A strong conversion pattern, but the same luxury-serif look as the others." },
          { name: "Terzi Kemal & Ayşe", where: "Üsküdar", href: "https://www.terzikemal.com/", seen: "Black hero with a sewing photograph, Georgia headline, gold WhatsApp button, a “K” monogram in a square.", lesson: "Content-rich and SEO-led; a dark-gold “atelier” cliché." },
          { name: "Çiçek Terzi", where: "Tuzla", href: "https://cicekterzidikimevi.com/", seen: "Cormorant Garamond headline with a plum italic, green WhatsApp as the primary CTA, eight service cards, a diamond badge.", lesson: "Clear services; a generic layout." },
          { name: "Türk Terzi", where: "Kartal", href: "https://turkterzi.com/", seen: "Black hero, Italiana headline, numbered nav, a mobile tab bar, a “TT” monogram in a circle. The page was 9,550 px tall.", lesson: "Fashion-house styling." },
          { name: "Henry Poole & Co", where: "Savile Row", href: "https://henrypoole.com/", seen: "A newsletter modal covers the hero on load; a centred serif wordmark with “Savile Row London”.", lesson: "A heritage wordmark works with two centuries of equity — it does not transfer to a neighbourhood shop." },
          { name: "Anderson & Sheppard", where: "London", href: "https://www.anderson-sheppard.co.uk/", seen: "A full-bleed photograph of the shop interior; wordmark in a black engraved-style bar.", lesson: "Showing the real interior is the strongest trust signal." },
          { name: "Alterations Maison", where: "London", href: "https://alterationsmaison.co.uk/", seen: "Cormorant headline, an “AM” monogram, no tel: link on the page, 11,128 px tall.", lesson: "Even an alterations-only business borrows the bespoke look; no phone link is a miss." },
          { name: "SOJO", where: "London", href: "https://www.sojo.uk/", seen: "Terracotta photograph, a white grotesk headline, a spaced-caps “SOJO” wordmark, a “Fix an item” CTA.", lesson: "Repair can be friendly and modern rather than luxurious — the closest in spirit to Çıtı Pıtı." }
        ],
        notReviewed: "Excluded on 3 Dec 2026: theseam.com (an unrelated US agribusiness), theseam.co.uk (a domain for sale), savvatailors.com (connection closed).",
        after: "Across the four Istanbul sites: Didone or Garamond italic headlines, cream or black, scissors or a monogram in a circle. All have tel: and WhatsApp links. None shows live open or closed status. Six of eight marks use a monogram or scissors, so both were avoided as the primary idea."
      },
      siteCompare: [
        { src: "assets/work/citi-piti-terzi/case-study/compare-desktop-hero-A-B-C.webp", width: 2400, height: 576, caption: "Desktop first screen · A, B, C", alt: "The three desktop website first screens: A Pembe İğne, a paper-and-pink page with the logo and an arched photograph; B Esnaf Mührü, a chair-blue hero with a round seal; C Mezura, a status-board hero with tape-measure cues." },
        { src: "assets/work/citi-piti-terzi/case-study/compare-mobile-hero-A-B-C.webp", width: 1290, height: 964, caption: "Mobile first screen · A, B, C", alt: "The three mobile website first screens for directions A, B and C." }
      ],
      siteDirections: [
        {
          key: "A", name: "Pembe İğne", score: "36", recommended: true,
          idea: "Paper and pink, carrying logo F: hero copy on the left, the shop photograph in an arched frame on the right.",
          swatches: ["#F7F1E6", "#D7336B", "#1E2433", "#C3CBB0"],
          facts: [
            ["Type", "Baloo 2 with DM Sans."],
            ["What it includes", "A live “Şu an açık” pill, a telephone CTA, 5,0 · 547 as proof, services as icon cards, a dark Atölye band, Google score bars (540 / 6 / 0 / 0 / 1), an hours table and a click-to-load map, plus a sticky mobile bar for Ara / Yol tarifi."]
          ],
          desktop: { src: "assets/work/citi-piti-terzi/case-study/A-pembe-igne--desktop-hero.webp", width: 1440, height: 900, alt: "Direction A desktop hero: paper and pink, the headline on the left, an arched workshop photograph on the right, and the F2 logo in the nav." },
          mobile: { src: "assets/work/citi-piti-terzi/case-study/A-pembe-igne--mobile-hero.webp", width: 780, height: 1688, alt: "Direction A mobile hero, with a sticky Ara / Yol tarifi bar." },
          screens: [
            { name: "Hero", image: "desktop" },
            { name: "Hizmetler", src: "assets/work/citi-piti-terzi/case-study/A-pembe-igne--desktop-hizmetler.webp", width: 1440, height: 565, alt: "Direction A services section, as icon cards." },
            { name: "İletişim", src: "assets/work/citi-piti-terzi/case-study/A-pembe-igne--desktop-iletisim.webp", width: 1440, height: 689, alt: "Direction A location and hours, with a click-to-load map." }
          ]
        },
        {
          key: "B", name: "Esnaf Mührü", score: "29",
          idea: "A chair-blue hero with the round seal of logo C at the centre.",
          swatches: ["#2C4A9A", "#C3CBB0", "#D7336B"],
          facts: [
            ["Type", "DM Serif Display headline, carrying logo C."],
            ["What it includes", "A numbered “tadilat defteri”, a postcard photograph, and a navy “esnaf kartı” with a large phone number."]
          ],
          desktop: { src: "assets/work/citi-piti-terzi/case-study/B-esnaf-muhru--desktop-hero.webp", width: 1440, height: 900, alt: "Direction B desktop hero: chair-blue, with the round shop seal centred." },
          mobile: { src: "assets/work/citi-piti-terzi/case-study/B-esnaf-muhru--mobile-hero.webp", width: 780, height: 1688, alt: "Direction B mobile hero, built around the round seal." },
          screens: [
            { name: "Hero", image: "desktop" },
            { name: "Hizmetler", src: "assets/work/citi-piti-terzi/case-study/B-esnaf-muhru--desktop-hizmetler.webp", width: 1440, height: 582, alt: "Direction B services, as a numbered ledger." },
            { name: "İletişim", src: "assets/work/citi-piti-terzi/case-study/B-esnaf-muhru--desktop-iletisim.webp", width: 1440, height: 558, alt: "Direction B contact, with a large phone number on a navy card." }
          ]
        },
        {
          key: "C", name: "Mezura", score: "34",
          idea: "A tape-measure ruler and a status-board first screen, carrying logo D.",
          swatches: ["#F2C230", "#1E2433", "#C99A3D"],
          facts: [
            ["Type", "Big Shoulders Display and DM Mono, carrying logo D."],
            ["What it includes", "Status tiles for open now / call / address / Google, centimetre-numbered service rows, and a seven-day hours strip. Direction A borrows the status tiles and the seven-day strip for mobile."]
          ],
          desktop: { src: "assets/work/citi-piti-terzi/case-study/C-mezura--desktop-hero.webp", width: 1440, height: 900, alt: "Direction C desktop hero: a status-board first screen with tape-measure cues." },
          mobile: { src: "assets/work/citi-piti-terzi/case-study/C-mezura--mobile-hero.webp", width: 780, height: 1688, alt: "Direction C mobile hero, with status tiles on the first screen." },
          screens: [
            { name: "Hero", image: "desktop" },
            { name: "Hizmetler", src: "assets/work/citi-piti-terzi/case-study/C-mezura--desktop-hizmetler.webp", width: 1440, height: 589, alt: "Direction C services, as centimetre-numbered rows." },
            { name: "İletişim", src: "assets/work/citi-piti-terzi/case-study/C-mezura--desktop-iletisim.webp", width: 1440, height: 530, alt: "Direction C hours and map, with a seven-day strip." }
          ]
        }
      ],
      evaluation: {
        note: "Scores are the designer's judgement after building the directions, not user-test results. The logo was scored out of 60 (six criteria, each out of 10). The website table below is out of 40 (eight criteria, each out of 5).",
        outOf: "40",
        directions: [
          { key: "A", name: "Pembe İğne" },
          { key: "B", name: "Esnaf Mührü" },
          { key: "C", name: "Mezura" }
        ],
        criteria: [
          ["Call speed on mobile", 5, 4, 5],
          ["Hours clarity", 4, 3, 5],
          ["Fits the shop", 5, 3, 3],
          ["Distinct from the Turkish template", 5, 3, 4],
          ["Logo integration", 5, 3, 3],
          ["Readability and accessibility", 4, 4, 4],
          ["Honest proof", 4, 4, 5],
          ["Easy to build and maintain", 4, 5, 5]
        ],
        totals: [36, 29, 34]
      },
      solution: {
        why: [
          "F uses the four dotless ı that only this name has, so the mark is Turkish-specific and as playful as “çıtı pıtı”.",
          "Two refinement rounds stopped the needles reading as pencils and stopped the ı reading as “l”; the F2 icon, set in the shop’s arched window, also carries concept E’s continuity with the existing pink lettering.",
          "Vitrin pembesi #D7336B is cleaned from the window vinyl, so people already know the shop by this pink; none of the tailor sites reviewed uses pink (they use gold, black or plum).",
          "Site A scored 36 out of 40 and carries logo F, with live hours, a telephone CTA and the 5.0 rating on the first screen. It borrows C’s status tiles and seven-day strip for mobile."
        ],
        needs: [
          "Permission to use the owner-uploaded interior photograph.",
          "Confirm the services list, the hours, and whether WhatsApp is in use on the 0532 number. No WhatsApp button is on any of the sites, because it is unverified.",
          "Refine F2 and site A in Figma at 1440 and 390, then build."
        ],
        how: "A visitor from Google sees a mark that could only belong to this name, whether the shop is open, the 5.0 rating from 547 reviews, where it is in Beşiktaş, and a single tap to call. Every fact on the page comes from the public listing, dated 3 December 2026, in the brief."
      }
    }
  }
];
