/* ------------------------------------------------------------------
   Fill in the values below, then deploy this folder to any static host.
   See SETUP.txt for where each value comes from.
------------------------------------------------------------------ */
window.CHECKOUT_CONFIG = {

  // ---- Bundle payment URL (variable amount) ----
  // ONE Zoho Checkout page configured with a variable / customer-decides
  // amount. The bundle total is appended as a URL parameter so the field
  // auto-populates when the customer arrives on Zoho's page.
  // Leave empty to hide the bundle row's pay button.
  // NOTE: the ?preview=true suffix is Zoho's preview mode — strip it
  // before going live so real payments process.
  bundlePaymentUrl: "https://zohosecurepay.com/checkout/zbh8b90-oh9jeo8hmkqgw/bundle-total-amount?preview=true",

  // URL parameter name Zoho's variable-amount page reads to pre-fill the
  // amount field. Try "amount" first; if Zoho doesn't pre-fill, inspect
  // the input on Zoho's page (right-click -> Inspect, look at the input's
  // `name` attribute) and set that here. Common alternatives:
  //   "amount", "item-amount", "item_amount", "price"
  bundleAmountParam: "amount",

  // ---- Zoho Forms (embedded on Page 1) ----
  // Public form URL. Submissions create Contacts in Zoho CRM via the
  // Zoho Forms -> Zoho CRM integration (see SETUP.txt step 1).
  zohoFormsUrl: "https://forms.zohopublic.com/markjoeneilsalasgm1/form/webform/formperma/Qwn0uZOO_aaZDbuCQOGl70VIvTfXcHhq6u2xkghhiyM",

  // ---- Listing volume tiers ----
  // Customer picks one of these at the top of the cart. Each product has
  // a different price per tier. Tier keys must match `tiers` below and
  // the `pricing` keys on each product.
  tiers: ["1-5", "6-20", "21-50", "50+"],
  defaultTier: "1-5",

  // ---- Products & Zoho Checkout payment links ----
  // Prices from "SECTION 1: PER-PROJECT CREATIVE PRICING" pricing sheet.
  // Each tier needs its own Zoho Checkout hosted page (Zoho Checkout
  // pages have fixed amounts, so one page per (sku, tier) combination).
  // Paste the hosted page URL into the matching tier's `paymentUrl`.
  // Until a tier's paymentUrl is set, the row still shows in the cart at
  // that tier's price but "Pay on Zoho" is disabled with a "Checkout
  // page not configured yet" note.
  //
  // Optional `image` field: a thumbnail URL shown at the top of each
  // product card. If omitted, the card falls back to a category-tinted
  // gradient placeholder with the product's first letter.
  //   image: "https://yourcdn.com/listing-optimization.jpg",
  products: [
    {
      sku: "listing_optimization_bronze",
      name: "Listing Optimization (Bronze)",
      pricing: {
        "1-5":   { price: 850, paymentUrl: "https://zohosecurepay.com/checkout/9ka5lyg-uxw0jnz7r6dubk/" },
        "6-20":  { price: 800, paymentUrl: "https://zohosecurepay.com/checkout/lp4erf2-13tgs2jd6qrrpz/" },
        "21-50": { price: 725, paymentUrl: "https://zohosecurepay.com/checkout/xg54t8h-c2dxlmy5v9uuy3/" },
        "50+":   { price: 650, paymentUrl: "https://zohosecurepay.com/checkout/5gsxfmw-k9xriymtg3aica/" },
      },
    },
    {
      sku: "listing_optimization_silver",
      name: "Listing Optimization (Silver)",
      pricing: {
        "1-5":   { price: 1300, paymentUrl: "https://zohosecurepay.com/checkout/1yg7a3l-dp3wzf5oumdhmg/" },
        "6-20":  { price: 1200, paymentUrl: "https://zohosecurepay.com/checkout/meas50c-75x1whfztp7pit/" },
        "21-50": { price: 1100, paymentUrl: "https://zohosecurepay.com/checkout/9cof4n9-3qzr2mt58ie7p8/" },
        "50+":   { price: 975,  paymentUrl: "https://zohosecurepay.com/checkout/fpjhbxo-sakuxw9mt0nobs/" },
      },
    },
    {
      sku: "listing_optimization_gold",
      name: "Listing Optimization (Gold)",
      pricing: {
        "1-5":   { price: 1800, paymentUrl: "https://zohosecurepay.com/checkout/ispukmb-fl89n7s061p8tj/" },
        "6-20":  { price: 1675, paymentUrl: "https://zohosecurepay.com/checkout/qz4yws3-k9xriymtgdn6ea/" },
        "21-50": { price: 1525, paymentUrl: "https://zohosecurepay.com/checkout/udcnaxy-1tf9mxrhkg31tx/" },
        "50+":   { price: 1350, paymentUrl: "https://zohosecurepay.com/checkout/d4vnj8e-1tf9mxrhkg31wx/" },
      },
    },
    {
      sku: "child_variation",
      name: "Child Variation (Add-On)",
      pricing: {
        "1-5":   { price: 300, paymentUrl: "" },
        "6-20":  { price: 275, paymentUrl: "" },
        "21-50": { price: 250, paymentUrl: "" },
        "50+":   { price: 225, paymentUrl: "" },
      },
    },
    {
      sku: "lo_image_creation",
      name: "LO Image Creation (Add-On)",
      pricing: {
        "1-5":   { price: 400, paymentUrl: "" },
        "6-20":  { price: 375, paymentUrl: "" },
        "21-50": { price: 350, paymentUrl: "" },
        "50+":   { price: 300, paymentUrl: "" },
      },
    },
    {
      sku: "a_plus_standard",
      name: "A+ Content (Standard)",
      pricing: {
        "1-5":   { price: 800, paymentUrl: "https://zohosecurepay.com/checkout/9cof4n9-3qzr2mt5s7gby8/" },
        "6-20":  { price: 750, paymentUrl: "https://zohosecurepay.com/checkout/9ka5lyg-qm80g9s5x6otr1/" },
        "21-50": { price: 675, paymentUrl: "https://zohosecurepay.com/checkout/meas50c-xalt7gn12esm5n/" },
        "50+":   { price: 600, paymentUrl: "https://zohosecurepay.com/checkout/meas50c-uxw0jnz7b9hfsk/" },
      },
    },
    {
      sku: "a_plus_premium",
      name: "A+ Content (Premium)",
      pricing: {
        "1-5":   { price: 1775, paymentUrl: "https://zohosecurepay.com/checkout/9ka5lyg-u4l3z6cehogb34/" },
        "6-20":  { price: 1650, paymentUrl: "https://zohosecurepay.com/checkout/b4u0pem-zsta8kr1i53657/" },
        "21-50": { price: 1500, paymentUrl: "https://zohosecurepay.com/checkout/b4u0pem-xalt7gn12es98n/" },
        "50+":   { price: 1325, paymentUrl: "https://zohosecurepay.com/checkout/9cof4n9-fl89n7s0awpzgj/" },
      },
    },
    {
      sku: "storefront_standard",
      name: "Storefront (Standard)",
      pricing: {
        "1-5":   { price: 1200, paymentUrl: "https://zohosecurepay.com/checkout/rcj4180-u4l3z6cehogvh4/" },
        "6-20":  { price: 1125, paymentUrl: "https://zohosecurepay.com/checkout/2pdszi1-qkbe7vfdptz349/" },
        "21-50": { price: 1025, paymentUrl: "https://zohosecurepay.com/checkout/ni5x24u-zsta8kr1i53ur7/" },
        "50+":   { price: 900,  paymentUrl: "https://zohosecurepay.com/checkout/06xtod8-xdtrhj5f1qlobi/" },
      },
    },
    {
      sku: "storefront_premium",
      name: "Storefront (Premium)",
      pricing: {
        "1-5":   { price: 2000, paymentUrl: "https://zohosecurepay.com/checkout/ni5x24u-75x1whfzrui26t/" },
        "6-20":  { price: 1850, paymentUrl: "https://zohosecurepay.com/checkout/75ljphz-fylusqtawcinkp/" },
        "21-50": { price: 1700, paymentUrl: "https://zohosecurepay.com/checkout/xg54t8h-qm80g9s5x6ohy1/" },
        "50+":   { price: 1500, paymentUrl: "https://zohosecurepay.com/checkout/ni5x24u-k9xriymt76wloa/" },
      },
    },
    // ---- SECTION 2: Product Page Bundles (LO + A+) ----
    {
      sku: "product_page_bronze",
      name: "Product Page Bronze (LO + A+)",
      pricing: {
        "1-5":   { price: 1475, paymentUrl: "" },
        "6-20":  { price: 1375, paymentUrl: "" },
        "21-50": { price: 1250, paymentUrl: "" },
        "50+":   { price: 1100, paymentUrl: "" },
      },
    },
    {
      sku: "product_page_silver",
      name: "Product Page Silver (LO + A+)",
      pricing: {
        "1-5":   { price: 1900, paymentUrl: "" },
        "6-20":  { price: 1775, paymentUrl: "" },
        "21-50": { price: 1625, paymentUrl: "" },
        "50+":   { price: 1425, paymentUrl: "" },
      },
    },
    {
      sku: "product_page_gold",
      name: "Product Page Gold (LO + A+)",
      pricing: {
        "1-5":   { price: 3425, paymentUrl: "" },
        "6-20":  { price: 3175, paymentUrl: "" },
        "21-50": { price: 2900, paymentUrl: "" },
        "50+":   { price: 2575, paymentUrl: "" },
      },
    },
    {
      sku: "lo_video",
      name: "LO Video (Standard)",
      pricing: {
        "1-5":   { price: 500, paymentUrl: "https://zohosecurepay.com/checkout/fpjhbxo-treh9lnsmyzlce/" },
        "6-20":  { price: 475, paymentUrl: "https://zohosecurepay.com/checkout/d4vnj8e-k9xriymtgdwjia/" },
        "21-50": { price: 425, paymentUrl: "https://zohosecurepay.com/checkout/smcfjdt-k9xriymtgdwjxa/" },
        "50+":   { price: 375, paymentUrl: "https://zohosecurepay.com/checkout/d4vnj8e-ygd30xu5zj1wcb/" },
      },
    },
    {
      sku: "keyword_videos_5pack",
      name: "Keyword Videos (Pack of 5)",
      pricing: {
        "1-5":   { price: 800, paymentUrl: "https://zohosecurepay.com/checkout/rcj4180-faivsn71pr2osr/" },
        "6-20":  { price: 750, paymentUrl: "https://zohosecurepay.com/checkout/9cof4n9-dwhca1ym8tjvt6/" },
        "21-50": { price: 675, paymentUrl: "https://zohosecurepay.com/checkout/meas50c-ygd30xu5zj1job/" },
        "50+":   { price: 600, paymentUrl: "https://zohosecurepay.com/checkout/qz4yws3-c2dxlmy5v3h383/" },
      },
    },
    {
      sku: "header_video",
      name: "Header Video (Performance)",
      pricing: {
        "1-5":   { price: 475, paymentUrl: "https://zohosecurepay.com/checkout/c19z7aq-kizvg8h7omse3o/" },
        "6-20":  { price: 450, paymentUrl: "https://zohosecurepay.com/checkout/3cfzepk-treh9lnsq5zdke/" },
        "21-50": { price: 400, paymentUrl: "https://zohosecurepay.com/checkout/318tjvp-qm80g9s5x6ocg1/" },
        "50+":   { price: 350, paymentUrl: "https://zohosecurepay.com/checkout/f4mn0cn-xalt7gn12es5ln/" },
      },
    },
    {
      sku: "ppc_video",
      name: "PPC Video (Standard)",
      pricing: {
        "1-5":   { price: 400, paymentUrl: "https://zohosecurepay.com/checkout/w9b5p8i-27fwvk4a5hgqw0/" },
        "6-20":  { price: 375, paymentUrl: "https://zohosecurepay.com/checkout/9cof4n9-dp3wzf5outchpg/" },
        "21-50": { price: 350, paymentUrl: "https://zohosecurepay.com/checkout/zdlkg6f-05lxyhrgnwc4ev/" },
        "50+":   { price: 300, paymentUrl: "https://zohosecurepay.com/checkout/qz4yws3-qm80g9s5kry6d1/" },
      },
    },
    {
      sku: "listing_translation",
      name: "Listing Translation (Per Language)",
      pricing: {
        "1-5":   { price: 350, paymentUrl: "https://zohosecurepay.com/checkout/9ka5lyg-qm80g9s5x6o5j1/" },
        "6-20":  { price: 325, paymentUrl: "https://zohosecurepay.com/checkout/xg54t8h-fl89n7s0awp0vj/" },
        "21-50": { price: 300, paymentUrl: "https://zohosecurepay.com/checkout/y5t7u8r-yuxsnwem3bz252/" },
        "50+":   { price: 275, paymentUrl: "https://zohosecurepay.com/checkout/318tjvp-zsta8kr1i53bv7/" },
      },
    },
    {
      sku: "account_setup",
      name: "Account Setup (One-Time)",
      pricing: {
        "1-5":   { price: 1500, paymentUrl: "https://zohosecurepay.com/checkout/1yg7a3l-onk4dlxwcjrniw/" },
        "6-20":  { price: 1400, paymentUrl: "https://zohosecurepay.com/checkout/qjcmh0a-c2dxlmy5pth2m3/" },
        "21-50": { price: 1275, paymentUrl: "https://zohosecurepay.com/checkout/75ljphz-treh9lnsq5zh8e/" },
        "50+":   { price: 1125, paymentUrl: "https://zohosecurepay.com/checkout/udcnaxy-yuxsnwem3bzsz2/" },
      },
    },
  ],

  // ---- SECTION 3: Creative Subscription Bundles ----
  // Recurring monthly creative work. Customer picks at most ONE bundle.
  // Single price (no listing-tier discount applies). monthlyRate is what
  // they pay every month; rolloverHours is the carry-over policy in
  // months; overageRate is $/hr for work beyond the bundle's allowance.
  subscriptions: [
    {
      sku: "creative_bundle_1",
      name: "Creative Bundle 1",
      monthlyRate: 5000,
      rollover: "1-month",
      overageRate: 125,
      paymentUrl: "",
    },
    {
      sku: "creative_bundle_2",
      name: "Creative Bundle 2",
      monthlyRate: 7500,
      rollover: "1-month",
      overageRate: 115,
      paymentUrl: "",
    },
    {
      sku: "creative_bundle_3",
      name: "Creative Bundle 3",
      monthlyRate: 10000,
      rollover: "2-month",
      overageRate: 100,
      paymentUrl: "",
    },
  ],

  // ---- Booking ----
  calendlyUrl: "https://calendar.app.google/Mjt693Z8kAuVcpNdA",
};
