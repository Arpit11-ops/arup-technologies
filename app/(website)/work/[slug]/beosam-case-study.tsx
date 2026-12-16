import Link from "next/link";
import { BEOSAM_AJIO_URL } from "@/lib/work";
import { buyerGuideHref } from "@/lib/buyer-guides";
import { StudioDetails } from "../../studio-inner";
import { studioServiceHref } from "../../studio-links";

// Public case-study copy. Describe what was checked and how; never publish client figures.

export const BEOSAM_TITLE = "Beosam Shopify Redesign & Marketplace Case Study | Arup Technologies";
export const BEOSAM_DESCRIPTION =
  "How Arup rebuilt a live menswear Shopify store, kept its checkout working at launch, built a cart that needs no app, and carried the catalogue to Amazon, Myntra and AJIO.";
export const BEOSAM_INTRO =
  "A new Shopify storefront for a premium Indian menswear brand, launched on a live store without breaking its checkout, carried across Amazon, Myntra and AJIO, and maintained by Arup since launch.";

export const BEOSAM_FAQS = [
  {
    question: "Did the redesign affect Beosam’s search rankings?",
    answer:
      "The redesign replaced the theme and left the product catalogue alone, so product and collection addresses did not change. New collection pages were published before launch, so no navigation link pointed to a missing page.",
  },
  {
    question: "How did the Shiprocket checkout keep working?",
    answer:
      "Arup carried Shiprocket’s checkout code into the new theme exactly as the agency wrote it and tested the full path from bag to checkout on a filled cart before going live.",
  },
  {
    question: "Why build a cart instead of using a cart app?",
    answer:
      "A cart built into the theme matches the design, loads with the page and needs no outside app to stay working. Beosam’s checkout provider still handles payment.",
  },
  {
    question: "How are colours, sizes and size charts handled?",
    answer:
      "Colours and sizes come from Shopify’s own product data. Size measurements are stored once and shared across products, so one correction updates every product that uses it. Marketplace sheets are rebuilt from the same data.",
  },
] as const;

export function BeosamCaseStudy() {
  return (
    <>
      <StudioDetails label="The brief" title="A live store, rebuilt without a pause.">
        <p>Beosam’s previous Shopify theme no longer matched the brand or the way its customers shop. The store was already taking orders, and checkout ran through Shiprocket and Fastrr, set up by a separate agency inside the live theme.</p>
        <p>The new site had to carry that checkout over intact, show every colour and size correctly, and switch over without a gap in sales.</p>
      </StudioDetails>

      <StudioDetails label="Design and build" title="A custom Shopify storefront.">
        <ul>
          <li><h3>Five collections with their own identity</h3><p>Signature, Motion, Court, Escapes and Rest each have a colour, banner and landing page, and the same five appear in the navigation, the filters and the homepage.</p></li>
          <li><h3>A custom theme across the store</h3><p>Homepage, shop, collection, search, product, cart, story, contact, returns and policy pages, designed and built by Arup rather than adapted from a theme template.</p></li>
          <li><h3>Filters shoppers can combine</h3><p>Garment type is a multi-select filter, so a shopper can pick polos and T-shirts together and still narrow by collection, size and price. Out-of-stock products are kept out of shop, search and recommendations.</p></li>
          <li><h3>Variants that read clearly</h3><p>Each product card shows its colour, price and swatches, with a quick-add sheet for choosing a size. On a phone, the first tap opens the product, with no hover state in the way.</p></li>
          <li><h3>Size charts from one source</h3><p>Measurements are stored once and shared across products, then shown in centimetres or inches. Correcting one measurement updates every product that uses it.</p></li>
          <li><h3>Editable without a developer</h3><p>Every image in the theme editor comes from the store’s own media library, so Beosam’s team can change campaign images themselves.</p></li>
        </ul>
        <Link href={studioServiceHref("websites")}>Explore Shopify development</Link>
      </StudioDetails>

      <StudioDetails label="Cart" title="A bag that needs no cart app.">
        <p>Arup built the bag into the theme. Shoppers can change quantities, remove an item with a few seconds to undo, and see the store’s gift offers update as the bag total changes. Quick add and the product page open the same drawer.</p>
        <p>Because the bag is part of the theme, Beosam switched off the third-party cart app it had been using. There is one less app to load on every page and one less outside dependency to keep working. Checkout still hands off to Shiprocket and Fastrr, exactly as before.</p>
      </StudioDetails>

      <StudioDetails label="Launch" title="How the launch protected a live store.">
        <p>Arup built and tested everything on an unpublished copy of the theme. The live store kept trading until the switch.</p>
        <ol>
          <li><h3>Keep the checkout working</h3><p>Shiprocket’s checkout code was carried into the new theme untouched and copied into Arup’s source, so a later rebuild cannot remove it. Before publishing, Arup tested the full path from bag to Fastrr’s Buy Now on a filled cart.</p></li>
          <li><h3>Keep a way back</h3><p>The previous theme stays in the store, unpublished, as an instant rollback.</p></li>
          <li><h3>Check every internal link</h3><p>Every product, collection, filter, sort, search and policy link was tested. Each broken link was traced to its cause and fixed before publishing.</p></li>
          <li><h3>Audit the catalogue data, not only the design</h3><p>Arup checked every product’s data and found items filed under the wrong garment type, products missing a colour option and products in no collection. Each would have broken a filter or a collection page, so they were fixed in the store admin.</p></li>
          <li><h3>Test like a shopper</h3><p>Every page type was checked on phone and laptop for broken images, sideways scrolling and heading structure. Reviews were confirmed on product pages, and Shopify’s own Theme Check passed with no errors.</p></li>
          <li><h3>Protect search visibility</h3><p>The redesign replaced the theme and left the product catalogue alone, so product and collection addresses stayed where search engines already knew them. New collection pages were published before launch, so every navigation link worked on day one.</p></li>
        </ol>
        <Link href={buyerGuideHref("shopify-redesign-checklist")}>Use the Shopify redesign checklist</Link>
      </StudioDetails>

      <StudioDetails id="marketplace-listings" label="Marketplaces" title="From Shopify to marketplace listings.">
        <p>The same catalogue was carried to India’s marketplaces, with Shopify kept as the single source of product data.</p>
        <ul>
          <li><h3>Amazon</h3><p>Arup checked every live Shopify variant directly against Amazon to confirm each one was listed and matched, then audited the listings themselves.</p></li>
          <li><h3>Myntra and AJIO</h3><p>Arup prepared the onboarding documents, listings and catalogue sheets, then corrected the rows that marketplace quality checks rejected. When the Shopify size charts changed, the marketplace sheets were rebuilt from live store data and verified before upload.</p></li>
        </ul>
        <a href={BEOSAM_AJIO_URL} target="_blank" rel="noopener noreferrer">View Beosam on AJIO ↗</a>
        <Link href={studioServiceHref("marketplace-listings")}>Explore marketplace listing services</Link>
        <Link href={buyerGuideHref("marketplace-catalogue-checklist")}>Use the marketplace catalogue checklist</Link>
      </StudioDetails>

      <StudioDetails label="After launch" title="Maintenance and operations software.">
        <p>Arup maintains the store on an ongoing basis, shipping changes such as offers, testimonials, return-policy updates and new collections. Each change is tested on a preview theme first, and a backup of the live files is kept before it goes out.</p>
        <p>Arup also built Beosam a sign-in protected operations dashboard. It compares Shopify stock with the warehouse system, tracks sales, dispatch and counter sales, follows influencer gift parcels, and shows the products team which colours sell. It refreshes itself from Shopify and Shiprocket, and each team member sees the pages their role allows.</p>
        <Link href={studioServiceHref("software")}>Explore custom software and internal tools</Link>
      </StudioDetails>

      <StudioDetails label="Questions" title="What buyers ask about this project.">
        {BEOSAM_FAQS.map(({ question, answer }) => (
          <details key={question} name="beosam-questions"><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </StudioDetails>
    </>
  );
}
