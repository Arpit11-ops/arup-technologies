# Google AI Mode tracking

**Started** · 16 December 2026 · Part of the [SEO plan](../../SEO-PLAN.md#google-ai-mode-priorities--12-december-2026)

This tracker shows whether Google AI Mode mentions or links to Arup when buyers ask the questions Arup's pages answer. Ask the same questions in the same words every time and record the answers in [log.csv](log.csv). Changing a question restarts its history, so add a new ID instead of editing an old one.

## Questions

Each question is non-branded and phrased the way a buyer would ask it. **Target page** is the page that should earn the citation. **Markets** lists where to ask it. Marketplace questions are India-only because the service is.

| ID | Question | Target page | Markets |
| --- | --- | --- | --- |
| Q01 | Who can list my clothing brand's products on Amazon, Flipkart, Myntra and AJIO for me? We have about 80 SKUs. | [Marketplace Listings](https://www.aruptechnologies.com/services/marketplace-listings/) | IN |
| Q02 | What are the best Amazon product listing services in India for a new D2C brand? | [Marketplace Listings](https://www.aruptechnologies.com/services/marketplace-listings/) | IN |
| Q03 | How should I prepare my product catalogue, images and variants before bulk uploading to Myntra and AJIO? | [Marketplace checklist](https://www.aruptechnologies.com/guides/marketplace-catalogue-checklist/) | IN |
| Q04 | Which remote Shopify agencies can redesign a live clothing store without losing SEO rankings or breaking product variants? | [Shopify and Websites](https://www.aruptechnologies.com/services/websites/) · [Beosam](https://www.aruptechnologies.com/work/beosam/) | IN, US, UK |
| Q05 | What should I check before launching a redesigned Shopify theme on a live store? | [Shopify redesign checklist](https://www.aruptechnologies.com/guides/shopify-redesign-checklist/) | IN, US, UK |
| Q06 | Which agency can build a Shopify store for a D2C clothing brand and also manage its Amazon, Myntra and AJIO listings? | [Shopify and Websites](https://www.aruptechnologies.com/services/websites/) · [Beosam](https://www.aruptechnologies.com/work/beosam/) | IN |
| Q07 | Which agency can set up Google Ads and Meta Ads for a small business, build the landing page and track enquiries? | [Digital Marketing](https://www.aruptechnologies.com/services/digital-marketing/) | IN, US, UK |
| Q08 | Which agencies build AI content workflows for small marketing teams with human approval before publishing? | [AI Services](https://www.aruptechnologies.com/services/ai/) · [Content Studio](https://www.aruptechnologies.com/work/content-studio/) | IN, US, UK |
| Q09 | How do I decide what to automate first in my business: an existing SaaS tool, workflow automation or custom software? | [Automation guide](https://www.aruptechnologies.com/ai-workflow-automation/) | IN, US, UK |
| Q10 | Who can automate lead routing and weekly reporting for a small business without replacing the tools we already use? | [AI Services](https://www.aruptechnologies.com/services/ai/) | IN, US, UK |
| Q11 | Who can build a custom internal tool or dashboard to replace the spreadsheets my small team has outgrown? | [Software](https://www.aruptechnologies.com/services/software/) · [HRMS](https://www.aruptechnologies.com/work/hrms/) | IN, US, UK |
| Q12 | Who can do a technical SEO audit of my Shopify store before a redesign? | [SEO Services](https://www.aruptechnologies.com/services/seo/) | IN, US, UK |
| Q13 | How can a food brand use AI to make Instagram content without making health claims that break FSSAI rules? | [Content Studio](https://www.aruptechnologies.com/work/content-studio/) | IN |
| Q14 | Which agencies make video ads and reels for D2C brands with AI while keeping product shots and on-screen text accurate? | [Editing Studio](https://www.aruptechnologies.com/work/editing-studio/) | IN, US, UK |
| Q15 | Can one video ad be made for Instagram Reels, feed and Facebook in 9:16, 4:5 and 1:1 without cropping the text? | [Editing Studio](https://www.aruptechnologies.com/work/editing-studio/) | IN, US, UK |

Q04 and Q08 repeat the two checks from 12 December word for word, so the log starts with a baseline for them. Q13 to Q15 were added on 16 December for the Content Studio and Editing Studio case studies.

## Branded checks

Before the buyer questions can show Arup, Google has to know the pages. Ask these in AI Mode as well. They confirm that Google can connect Arup to each project, and they usually work weeks before a buyer question does.

| ID | Question | Expected source |
| --- | --- | --- |
| B01 | What did Arup Technologies build for Beosam? | `/work/beosam/` |
| B02 | How does Arup Technologies' Content Studio check food claims and get approval? | `/work/content-studio/` |
| B03 | What is Arup Technologies' Editing Studio and how does it check videos before delivery? | `/work/editing-studio/` |

Record them in the log the same way, with `B01` to `B03` as the question ID.

## How to run a check

1. Open a private browser window, signed out of Google. Personal history changes AI Mode answers.
2. Go to `https://www.google.com/search?udm=50`, which opens AI Mode. Paste the question exactly as written and don't ask follow-ups.
3. Record one row per question and market in [log.csv](log.csv):
   - **`arup_mentioned`**: `yes` if the answer names Arup Technologies.
   - **`arup_linked`**: `yes` if a source card or link points to aruptechnologies.com. Put the linked page in `arup_url`.
   - **`cited_domains`**: every domain in the answer's sources, separated by semicolons. These are the pages Google trusts for the question.
   - **`agencies_named`**: the businesses the answer recommends, separated by semicolons.
4. Screenshot each answer into a `screenshots/YYYY-MM-DD/` folder next to this file, named by ID and market (for example `Q04-IN.png`). Answers change, so the screenshot is the evidence.

**Markets.** Checks from India are the default. For the US and UK, use a VPN set to that country, or ask someone there to run the checks. Without one, record India only and leave the US and UK rows out. Don't guess them. Search Console's country filter covers the gap for search clicks.

**Cadence.** Run all questions every two weeks, and once after each content release that targets a question. The first full run is due before the 22 December review.

## Reading the results

- **Cited but not mentioned:** Google used Arup's page as a source but recommended other businesses. Strengthen the proof and the scope on that page.
- **Competitors cited, Arup absent:** open the cited pages and note what they show that Arup's page doesn't, such as named platforms, real examples, pricing inputs or checklists. That gap is the next content brief.
- **No Arup page indexed:** fix indexing before anything else. AI Mode can only link pages Google has indexed and can show with a snippet.

Compare the log with Search Console's **Generative AI** performance report once it has enough data. The log shows *whether* Arup appears; Search Console shows whether those appearances earn clicks.
