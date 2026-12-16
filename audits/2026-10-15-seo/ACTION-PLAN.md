# Arup Technologies — SEO and inquiry action plan

**Prepared:** 15 October 2026. See [FULL-AUDIT-REPORT.md](FULL-AUDIT-REPORT.md) for evidence and limits.

| Phase | Work | Done when | Dependency |
|---|---|---|---|
| 1 — Establish the lead path | Create one Google Calendar 30-minute appointment schedule, with Google Meet and a short booking form; provide its public booking URL. The one authorized contact-form test returned HTTP 200 and reached the business inbox on 15 October 2026. | A real booking can be made; a controlled form inquiry has been received. | Owner calendar setup and public booking URL |
| 2 — Clarify the offer | A focused AI/workflow page is in the local build with a free diagnostic request via WhatsApp. Add direct Calendar booking when its public URL exists. | Mobile/desktop visitor can find the offer, then book a real slot once the schedule is live; copy promises no guaranteed savings. | Owner Calendar schedule URL |
| 3 — Measure business outcomes | Local build now records accepted form submissions as `generate_lead` and WhatsApp/email/future calendar clicks as `contact_click`. Deploy, verify events in GA4, and maintain a confirmed-booking/attended/qualified-lead log. | Each lead can be traced from source to confirmed outcome without treating a click as a booking. | Deployment, GA4 verification, and calendar data |
| 4 — Check Search Console | Direct Page indexing detail confirms all six intended canonical routes indexed as of 9 October. Continue with Manual actions, Core Web Vitals, and page-query-country cuts. | Priority route index status and actual search intent are known. | Remaining GSC reports |
| 5 — Fix technical waste | Local build excludes `.htaccess` and supplies instant canonical HTML fallbacks for historical `/contact.html` and `/about.html`. Deploy it, remove the old exposed file from nginx, configure compression/cache headers, prefer server 301s, and diagnose Next prefetch 404s. | Headers/redirects and cross-route requests pass fresh live checks. | Hosting access; local build/test for frontend changes |
| 6 — Publish one strong intent page | The local build now contains `/ai-workflow-automation/`, grounded in the documented Content Studio role and a practical SaaS/automation/AI/custom decision guide. Deploy it, request indexing, and measure relevant impressions and inquiries. | Unique page answers buyer questions and receives measured relevant impressions and qualified conversations. | Deployment; Search Console URL inspection |
| 7 — Build corroborating proof | Expand selected project stories and useful service pages only where permissions, actual role and outcome evidence exist. | Visitors can verify relevant experience; new pages have distinct purpose. | Owner/client evidence and publication permissions |

## Free call — Impeccable shape brief

- **Audience and job:** An Indian founder or operations leader with a repetitive, slow or costly process wants to know whether an existing SaaS tool, lightweight automation, AI-assisted workflow, or no new technology is the sensible next move.
- **Offer:** “Free 30-minute operations diagnostic.” Discuss one workflow and its current tools and handoffs; leave with practical, prioritized options and a sensible first step. No guaranteed savings, software sale, or implementation promise.
- **Booking:** Google Calendar appointment schedule link, 30 minutes, Google Meet or phone, available in the visitor's timezone. Ask for name/email (Calendar defaults), business, the workflow they want to improve, and optionally current tools/time spent. Keep WhatsApp as a separate fallback.
- **Placement:** A focused Home founder-diagnostic CTA; a clear Contact option; and a dedicated AI/automation landing page after its evidence and search brief are complete. Preserve the broad Home offer and Work proof so website/marketing visitors are not forced into an operations-only funnel.
- **States:** Booking link opens a real schedule; unavailable booking link must not be presented as a working calendar CTA. Explain what to do if no slots are available. The form remains a separate project-inquiry route.
- **Measurement:** Distinguish calendar click, booked, attended, qualified, and won. Review booking context and sales objections before expanding keywords.

The owner selected Google Calendar on 15 October 2026. The booking URL and owner-controlled schedule have not yet been supplied. This is a concrete brief for review; it is not a claim that the offer is published.

The owner confirmed the schedule is not yet created. The dedicated AI/workflow search-intent research is in [INTENT-PAGE-BRIEF.md](INTENT-PAGE-BRIEF.md). The intent page is built locally but has not been published; its CTA requests the call through WhatsApp and says Arup will reply to arrange it. It does not claim instant calendar booking.

## Google Calendar setup for owner

1. On a desktop browser, open Google Calendar → **Create** → **Appointment schedule**.
2. Title: “Free 30-minute operations diagnostic”; duration: 30 minutes. Set realistic availability and buffer time.
3. Choose Google Meet (or phone) and add the offer description above.
4. Add two short booking-form questions: “What business do you run?” and “Which repetitive process would you like to improve?” Optionally ask current tools/time spent.
5. Save, then copy the **single booking page** link from Calendar's Booking pages section. Send that URL for the website CTA.

Google's current help: [create a schedule](https://support.google.com/calendar/answer/10729749), [share its booking link](https://support.google.com/calendar/answer/10733297), [plan limits](https://support.google.com/calendar/answer/16287038).

## Access and evidence to gather before implementation

1. **Search Console (highest value):** Windsor.ai now reads the verified `aruptechnologies.com` domain property's search performance and sitemap data. Inspect/export the remaining Page indexing, Core Web Vitals, Manual actions, and Links reports in Search Console. The connector does not expose these reports.
2. **Google Analytics:** The owner created a GA4 web stream with measurement ID `G-8Y19J6LX51`, deployed the build, and connected GA4 property `559094497` (`aruptechnologies`) in Windsor.ai. All six live HTML pages match the local export and contain the ID. An initial GA4 API read for 14–15 October returned no rows; run GA4's Test installation and Realtime checks, then allow data processing before drawing conclusions.
3. **Google Calendar:** Create the 30-minute appointment schedule under the intended business identity, then provide its public booking URL. Connecting the Calendar app can help inspect events and availability, but does not itself create the public appointment-schedule link.
4. **Inquiry verification:** The owner confirmed the labeled 15 October test reached `contact@aruptechnologies.com` inbox after the endpoint returned HTTP 200. This verifies one controlled delivery, not every future inquiry.
5. **Hosting and business evidence:** Provide nginx/hosting access for redirects and asset headers; provide factual process examples, client permissions, and any existing lead log for trustworthy intent pages and attribution. Do not share account passwords or API secrets in chat.
