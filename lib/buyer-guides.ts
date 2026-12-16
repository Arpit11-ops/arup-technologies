export const buyerGuideHref = (slug: string) => `/guides/${slug}/`;

export const BUYER_GUIDES = [
  {
    slug: "marketplace-catalogue-checklist",
    serviceSlug: "marketplace-listings",
    serviceLabel: "Explore marketplace listing services",
    title: "Marketplace product listing checklist",
    description: "Prepare product data, SKUs, variants and photos for Amazon India, Flipkart, Myntra and AJIO. Use a small test batch to catch issues before a bulk upload.",
    proofHref: "/work/beosam/#marketplace-listings",
    proofLabel: "See Beosam’s marketplace work",
    offer: {
      heading: "Need help preparing your catalogue?",
      body: "Tell us your target marketplaces, approximate SKU count and whether you need a new upload or corrections to existing listings.",
    },
    sections: [
      {
        title: "Build a master catalogue",
        items: [
          "Give each sellable variation a unique SKU. For example, TS-INK-M and TS-INK-L identify two sizes of the same ink-coloured shirt. Use the same identifiers in your source catalogue so you can reconcile uploads later.",
          "Record the product name, brand, category, material, colour, size, price, approved copy and image references together. Keep size measurements and the customer-facing size chart in sync.",
          "Link an approved main image and supporting photos to the correct variation. Check that every photograph shows the colour and product named on the listing.",
        ],
      },
      {
        title: "Map fields to each marketplace",
        items: [
          "Open the current category template or listing flow for each channel. Map your product data to the required fields and check category, brand and identifier requirements before preparing the full batch.",
          "Check whether Amazon already has the exact product in its catalogue before creating a new ASIN. Where a new listing is needed, use the listing flow or the file format for that category.",
          "Confirm which colours and sizes belong in one variation group. Keep a separate worksheet for each marketplace so a field or category correction on one channel can be made independently.",
        ],
      },
      {
        title: "Upload a test batch and check it live",
        items: [
          "Start with a representative style that has several sizes or colours. Check the upload results for rejected attributes, missing images and duplicated SKUs before expanding to the rest of the range.",
          "Open the public product page once it is approved. Select each variant and verify that its image, price, availability and size match the source catalogue.",
          "Keep a tracker with SKU, marketplace, submitted date, status, issue or next action, and live URL. Use the tracker to distinguish items you can correct from those awaiting platform review.",
        ],
      },
    ],
    sources: [{ label: "Amazon India listing guide", href: "https://sell.amazon.in/sell-online/list-your-products" }],
  },
  {
    slug: "shopify-redesign-checklist",
    serviceSlug: "websites",
    serviceLabel: "Explore Shopify development services",
    title: "Shopify store redesign checklist",
    description: "Plan a Shopify redesign around the catalogue, mobile shopping, SEO, checkout and launch checks. Use this checklist before replacing your live theme.",
    proofHref: "/work/beosam/",
    proofLabel: "See Beosam’s Shopify redesign",
    offer: {
      heading: "Planning a Shopify redesign?",
      body: "Share your store URL, the shopping flow that needs work and the integrations you rely on. We’ll help scope the redesign and launch checks.",
    },
    sections: [
      {
        title: "Audit the store before changing the theme",
        items: [
          "List your top products, collections and landing pages from analytics and Search Console. Save their URLs and note which pages bring search visits or sales.",
          "Document the checkout, payment and shipping integrations you use, along with app blocks, analytics and any theme customizations your team depends on.",
          "Duplicate the current theme and use an unpublished preview for the redesign. Record how you would restore the previous theme and who will approve publication.",
        ],
      },
      {
        title: "Test the shopping journey on a phone",
        items: [
          "Open a collection, use a filter, find a product through search, and select a size or colour. Check that each variant updates the right photo, price and availability.",
          "Add an item to the cart, change the quantity, and test an out-of-stock product. Check how a customer finds size guidance, delivery information and return information.",
          "Plan an approved test order for the payment and checkout setup you actually use. Verify shipping options, totals and order confirmation. Keep the live payment flow available to customers during testing.",
        ],
      },
      {
        title: "Protect search visibility at launch",
        items: [
          "Keep important product, collection and landing URLs where possible. Map each changed URL to its closest replacement and test the redirects before promoting the new links.",
          "Check page titles, canonicals, product availability, sitemap access and tracking on key pages. Revisit the highest-traffic URLs immediately after the theme is published.",
          "Retest the live checkout and monitor product-page errors, organic landing pages and completed checkout activity. Agree in advance who can switch back to the previous theme if a critical journey fails.",
        ],
      },
    ],
    sources: [
      { label: "Shopify theme previews", href: "https://help.shopify.com/en/manual/online-store/themes/adding-themes" },
      { label: "Shopify URL redirects", href: "https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect" },
      { label: "Shopify test orders", href: "https://help.shopify.com/en/manual/checkout-settings/test-orders" },
    ],
  },
];
