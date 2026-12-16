# Arup Technologies Studio Design

## Purpose

Arup is a founder-led digital studio for Indian businesses. Lead with real work, make the delivery process easy to understand, and help a prospective client request a free call or send a project brief.

Atlas informed the page hierarchy, portfolio interactions, scroll choreography, and lead flow. Arup uses its own ember palette, Satoshi type, project imagery, diagrams, copy, and component shapes.

## Foundations

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#F9F9F9` | Main canvas and light text |
| Ink | `#151515` | Headings and primary text |
| Muted | `#53514F` | Supporting text on paper |
| Ember | `#EA5B2E` | Primary actions, progress, and active signals |
| Light ember | `#FA8D6A` | Accent text on dark surfaces |
| Dark surface | `#171615` | Process, closing statements, and footer |

Satoshi 500 carries most display type. Satoshi 700 and 900 distinguish labels, controls, and supporting titles. Use a content width of 1180px with responsive gutters. Portfolio hero media can extend beyond the content width. Keep the reading surface quiet and reserve dark panels for a change of pace.

## Routes and components

| Route | Content |
| --- | --- |
| `/` | Device gallery, clients, work, services, process, founder, care, FAQ, and lead CTA |
| `/work/` | Category filters with desktop and mobile project imagery |
| `/work/<project>/` | Actual scope, project media, and a project or service link |
| `/services/` | Capabilities with hover and keyboard previews, plus the delivery promise |
| `/services/<service>/` | Fit, deliverables, process, evidence, FAQs, and enquiry |
| `/how-we-work/` | Scroll-drawn milestones and the deliverables at each phase |
| `/about/` | Founder involvement, how the studio works, tools, and post-launch help |
| `/contact/` | Free-call request, direct email, and a project brief |

Use the same dock, project folders, button styles, focus rings, section spacing, and closing components across routes. Use confirmed project facts and real screens. Label archived captures and sanitized software data where the project source warrants it. Link only to verified live work.

## Individual service pages

Atlas uses Geist 500 for display headings and Inter 400 for body text. At 1280px its service headings measure about 82px, section headings 56px, and lead copy 20px. The reading surface opens with approximately 40px side insets and uses a dark process block to interrupt the light page. [Idea & Strategy](https://atlasuiuxdesign.com/en/services/idea-strategy/) · [Development](https://atlasuiuxdesign.com/en/services/development/)

Arup uses Satoshi 500 with an 82px heading and 56px section titles at that width. Set body copy in Satoshi 400, use 700 for short opening statements and actions, and keep 12px monospace labels in deep ember on paper. Anchor the hero and sections to the left. Use 20–60px outer gutters and 66–118px section padding. Move supporting imagery into the examples section. Give the process a charcoal grid with light text and ember step markers, then return to paper for deliverables and FAQs.

## Motion

| Surface | Behavior |
| --- | --- |
| First desktop visit | One session-scoped curtain sequence of about 1.7 seconds. Input dismisses it. |
| Hero | Staggered 600ms entrance, one pass of service words settling on “digital project,” and a desktop gallery that moves automatically and grows each card toward the centre. The desktop gallery pauses on hover, focus, explicit pause, and while out of view. Phones use native swipe and arrow controls. |
| Scrolling | Desktop Lenis with `lerp: 0.14`, native mobile touch scrolling, and a linear reading progress bar |
| Portfolio | Three independently animated project previews. Pointer and keyboard focus open the folders. |
| Services | Reveal a representative image within the active service row. Keep the service title, description, and destination usable at all sizes. |
| Process | The ember path draws and rewinds with viewport position. Milestones respond when the tip reaches them. |
| Post-launch | Illustrate care and acquisition workflows with representative states. Motion pauses outside the viewport. |
| Closing gallery | Loop the curved project strip automatically while it is visible. The freestanding Arup mark floats independently. Pause both with the gallery control and keep the strip static for reduced motion. |
| FAQ | Single-open native details, with a 450ms expansion where supported |

Use `cubic-bezier(.16, 1, .3, 1)` as the primary reveal easing. Use transforms and opacity for decorative motion. Keep static states legible under reduced motion, on touch, and if JavaScript is unavailable. Navigation, enquiry, and project links need keyboard access and visible focus.

End the home gallery with a rounded paper edge over the charcoal footer. Keep studio links, contact, the free-call button, and back-to-top together above the oversized dotted ARUP wordmark.

## Portfolio photography

Set devices in places where the work would be used. The NoMoreChemFear tablet sits on a bench in a teaching lab. The Content Studio laptop sits at an e-commerce operations desk beside a dispatch area. Use the original published project screens as overlays and keep their position tied to the photo when the layout crops it. Use the same scene in the hero, closing gallery and front portfolio card. The side cards can show additional project views. On narrow phones, use the 600px WebP photo and a smaller screen asset.

The Atlas hero review found a one-pass typed sequence and a gallery that moves at roughly 100 CSS pixels per second at the observed desktop width. Cards fill the vertical space near the centre and shorten toward the edges. Twelve sampled AVIFs were 261 × 368 pixels and roughly 4–10 KB each. The cards use real-world settings, full-bleed photos and close framing around the device. [Atlas hero reference](https://atlasuiuxdesign.com/en/)

Arup’s first row uses seven projects. The built-in ImageGen tool produced an office monitor scene for Arup’s sanitised HRMS screen and a hand-held tablet scene for the JKuber site. Both use full-size and smaller phone assets.

<details>
<summary>Hero gallery ImageGen prompts</summary>

```text
Create a new photorealistic editorial image for Arup Technologies’ portfolio carousel. Vertical 4:5 environmental close portrait, a wide monitor on a very real HR coordinator's desk in a busy contemporary Indian business office, daylight from tall side windows with a sliver of corridor and a colleague far behind softened out of focus, ordinary printer and a few blank folders visible at edges. Navy and cool cream tonal palette with an understated warm element. Natural layered daylight, material details, unobtrusive imperfections, real workspace feel. Medium close crop: modern narrow-bezel matte dark desktop display fills 82-88% width, entire screen front-facing and centered 50% horizontally and approximately 49% vertically. Active blank uniform light gray 16:9 material without text for the actual HR software screenshot to be placed later. All four inner screen edges should be parallel to picture edges or very nearly so. Believable desk, monitor stand, air at top and bottom, no object covers any screen area. No logos, text, vignette, deliberate commercial studio setup, watermarks or fake UI.
```

```text
Create an original photorealistic portfolio mockup background shot in a real working small Indian business office during late morning. Portrait 4:5 image: a person's hands naturally hold a slim dark graphite TABLET in LANDSCAPE just above a textured wood desk, a real street and warm leafy green-blue daylight visible out of focus through the office window behind, hints of a ledger and a little everyday desk clutter near the edge. Hand grips on bezel are anatomically realistic and the thumb does not cover the display. The tablet is the clear focal point, filling 82–88% of frame width, entire tablet centered horizontally and the flat active rectangle centered at 51% height. Face the camera directly with horizontal and vertical active edges, a blank uniform neutral light gray 16:9 display for a website screenshot to be overlaid later. Natural shadows on hands, not glossy advertising surfaces. Restrained daylight highlights, neutral sand and charcoal color, real photograph texture, a hand-held candid work moment. No words, logo, third hand, irrelevant props or watermarks.
```

</details>

The built-in ImageGen tool made the fictional environments. The original NoMoreChemFear site capture and Content Studio dashboard artwork supply the screen content. The software service page uses Arup’s existing sanitised HR management dashboard.

<details>
<summary>ImageGen prompts</summary>

```text
Generate an authentic candid environmental photo, vertical 4:5 for an education portfolio website tile, taken inside a REAL IN-USE secondary school chemistry teaching laboratory in Gurgaon, India on an ordinary afternoon. A thin dark-slate landscape tablet, supported upright on its folding case on a lightly scratched speckled white lab bench. We can see the actual room behind it: a long row of lab benches and blue stools going into depth, a side row of large sash windows with daylight and slightly blown highlights, and an out-of-focus teacher preparing glassware in the far background with their back to us. A capped sample bottle, exercise sheets with no legible marks and a pencil sit at the bench edge, none touches the screen. Camera position square to the tablet screen, accurate device materials; blank pale neutral active display, horizontal 16:9 rectangle centered on the image midway down with visible thin bezel on all sides. Tablet screen fills about 82–86% of the photograph width. Keep the entire tablet visible and live depth around it. Real ambient room lighting, one unretouched-looking editorial image, vivid but natural pale gray/slate/blue-green color, light texture, believable wear and contact shadows. The app screenshot is composited later, so the screen itself must be featureless. No seamless photo backdrop, no empty decorative wall, no dramatic studio lighting, no watermark.
```

```text
Generate an authentic candid environmental photo for an agency portfolio tile, portrait 4:5. A real working e-commerce operations desk in a small independent packaged-food company’s busy office, in the front room attached to its dispatch area. Through the interior glass behind the desk, see shelves of archived brown shipping boxes, vertical filing trays, a blurred coworker passing with papers, end-of-day light from big street-facing windows, green courtyard leaves grayed by the glass. An open slim graphite LAPTOP is sitting on the old wood-grain workstation among a small stack of blank packing slips, a pencil, an unlabeled kraft sample pouch to the side and a cable plugged into its side. Show the device prominently and full, keyboard and entire screen in frame. Camera almost straight on to laptop screen, horizontal display edges, neutral featureless gray active area 16:9, approximately 82–88% of picture width, centered x50%, y48%. Screen is empty for our real dashboard overlay. Daylight only, slightly imperfect believable workplace, textured ordinary surfaces, an unposed in-progress workday image, no decorative spotlight, no cycled background colors, no art display set, no branding, no legible text, no watermark. Keep a little room on both sides. The workstation is in use, not arranged for a show-room photograph.
```

</details>

## Lead flow and agency commitments

- Make a free discovery call the primary action. The button opens a prefilled WhatsApp request, and Arup confirms the time there.
- Keep the project brief available for prospects who prefer to share context in writing. State what the first conversation covers and ask for the minimum useful information.
- Put proof next to services, using cases such as Beosam for storefront and marketplace work. Explain what gets delivered at each step and who owns the handover.
- Offer ongoing site care and growth work as scoped follow-on engagements. Use maintenance, analytics, search, and campaign examples to explain the work before a sales conversation.
