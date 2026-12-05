/** @type {import('next').NextConfig} */

/* SEO continuity with the old budgetree.in
   - Pages that existed on the old site keep their exact URL (rewrites below),
     so Google sees the same address with better content.
   - Old product URLs whose product has moved to a new home 301 to it,
     which passes link equity.
   - Short slugs used during the revamp 301 to the original blog URLs. */

const SERVICE_SLUGS = "supergift|corporate-gifts|digital-qr|digital-marketing|software-services|gift-card-api";

const nextConfig = {
  reactStrictMode: true,
  // gift card brand logos (Budgetree's catalogue assets) are optimised and
  // served from our own domain by the Next image optimiser
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn2.gyftr.com", pathname: "/common/logo/**" },
      { protocol: "https", hostname: "assets.myhubble.money", pathname: "/brand-assets/**" },
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/**" },
    ],
  },
  async redirects() {
    return [
      // pricing page retired - send visitors to a tailored quote
      { source: "/pricing", destination: "/demo", permanent: true },
      // www -> apex
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.budgetree.in" }],
        destination: "https://budgetree.in/:path*",
        permanent: true,
      },
      // Old budgetree.in product pages -> new product homes
      { source: "/product-loyaltyx", destination: "/platform/loyalty/loyaltyx", permanent: true },
      { source: "/product-reward", destination: "/platform/rewards/rewardx", permanent: true },
      { source: "/product-upireward", destination: "/platform/rewards/upi-rewards", permanent: true },
      { source: "/product-payout", destination: "/platform/payments/payouts", permanent: true },
      { source: "/product-bill-payment", destination: "/platform/payments/bill-payments", permanent: true },
      // Revamp-era product URLs -> new product homes
      { source: "/products/suite/sales-force-automation", destination: "/platform/sales-distribution/sales-force-automation", permanent: true },
      { source: "/products/suite/target-management", destination: "/platform/sales-distribution/target-management", permanent: true },
      { source: "/products/suite/scheme-and-offers", destination: "/platform/sales-distribution/scheme-and-offers", permanent: true },
      { source: "/products/suite/pricing-management", destination: "/platform/sales-distribution/pricing-management", permanent: true },
      { source: "/products/suite/incentive-management", destination: "/platform/sales-distribution/incentive-management", permanent: true },
      { source: "/products/suite/warehouse-management", destination: "/platform/supply-chain/warehouse-management", permanent: true },
      { source: "/products/suite/order-management", destination: "/platform/supply-chain/order-management", permanent: true },
      { source: "/products/suite/product-information-management", destination: "/platform/supply-chain/product-information-management", permanent: true },
      { source: "/products/suite/inventory-management", destination: "/platform/supply-chain/inventory-management", permanent: true },
      { source: "/products/suite", destination: "/platform", permanent: true },
      { source: "/products", destination: "/platform", permanent: true },
      { source: "/products/loyaltyx", destination: "/platform/loyalty/loyaltyx", permanent: true },
      { source: "/products/rewardx", destination: "/platform/rewards/rewardx", permanent: true },
      { source: "/products/upi-rewards", destination: "/platform/rewards/upi-rewards", permanent: true },
      { source: "/products/payouts", destination: "/platform/payments/payouts", permanent: true },
      { source: "/products/bill-payments", destination: "/platform/payments/bill-payments", permanent: true },
      // Product lines regrouped (Dec 2026): Business Software + Management Suite
      // became Sales & Distribution and Supply Chain & ERP
      { source: "/platform/business-software", destination: "/platform/sales-distribution", permanent: true },
      { source: "/platform/business-software/:slug(fsa|crm)", destination: "/platform/sales-distribution/:slug", permanent: true },
      { source: "/platform/business-software/:slug(erp|inventory-management|order-management)", destination: "/platform/supply-chain/:slug", permanent: true },
      { source: "/platform/management-suite", destination: "/platform/supply-chain", permanent: true },
      { source: "/platform/management-suite/:slug(sales-force-automation|target-management|scheme-and-offers|pricing-management|incentive-management)", destination: "/platform/sales-distribution/:slug", permanent: true },
      { source: "/platform/management-suite/:slug(warehouse-management|order-management|inventory-management|product-information-management)", destination: "/platform/supply-chain/:slug", permanent: true },
      // Services and legal live on their old short URLs
      { source: `/services/:slug(${SERVICE_SLUGS})`, destination: "/:slug", permanent: true },
      { source: "/legal/privacy-policy", destination: "/privacypolicy", permanent: true },
      { source: "/legal/terms-conditions", destination: "/termsconditions", permanent: true },
      { source: "/legal/refund-policy", destination: "/refundpolicy", permanent: true },
      { source: "/legal/disclaimer", destination: "/disclaimer", permanent: true },
      // Duplicate short routes -> one canonical page each
      { source: "/current-account", destination: "/platform/payments/payouts", permanent: true },
      { source: "/neo-plus/:path*", destination: "/platform/payments/payouts", permanent: true },
      { source: "/payout-links", destination: "/platform/payments/payouts", permanent: true },
      { source: "/integration", destination: "/developers/integration", permanent: true },
      { source: "/api-reference", destination: "/developers/api-reference", permanent: true },
      { source: "/docs", destination: "/developers/docs", permanent: true },
      // Blog: old post that was folded into a newer one
      { source: "/blog/redemption-portal-for-d2c-brands", destination: "/blog/redemption-portal-loyalty-rewards", permanent: true },
      // Blog: revamp short slugs -> original budgetree.in slugs
      { source: "/blog/what-is-a-payout-for-businesses", destination: "/blog/payout", permanent: true },
      { source: "/blog/launch-upi-cashback-on-brand-products", destination: "/blog/upi-cashback-loyalty-programs-india", permanent: true },
      { source: "/blog/dealer-loyalty-programs-drive-sales", destination: "/blog/dealer-loayalty-program", permanent: true },
      { source: "/blog/smart-incentives-for-hybrid-teams", destination: "/blog/smart-incentives-for-hybrid-teams-2026", permanent: true },
      { source: "/blog/supergift-diwali-corporate-gifting", destination: "/blog/super-gift-card-diwali-gifting", permanent: true },
      { source: "/blog/imps-vs-neft-vs-rtgs", destination: "/blog/imps-vs-neft-vs-rtgs-difference-limits-charges-which-one-is-best", permanent: true },
      { source: "/blog/why-budgetree-top-loyalty-upi-qr", destination: "/blog/why-budgetree-is-a-top-loyalty-company-in-india-with-upi-cashback-qr-cashback-loyalty", permanent: true },
      { source: "/blog/best-loyalty-program-company-india", destination: "/blog/looking-for-the-best-loyalty-program-company-in-india-discover-why-budgetree-is-dominating-the-market-with-instant-upi-rewards-automated-corporate-gifting-and-the-ultimate-rest-based-gift-card-api", permanent: true },
      { source: "/blog/loyalty-in-india-trends", destination: "/blog/loyalty-in-india-trends-and-top-loyalty-programs", permanent: true },
      { source: "/blog/employee-engagement-rewards-simplified", destination: "/blog/employee-engagement-rewards-simplified-budgetree", permanent: true },
      { source: "/blog/budgetree-insights-corporate-gifting-2025", destination: "/blog/budgetree-insights-vol-13-corporate-gifting-incentives", permanent: true },
      { source: "/blog/automobile-upi-rewards", destination: "/blog/driving-customer-loyalty-automobile-upi-rewards", permanent: true },
      { source: "/blog/stress-free-workspaces-employee-wellbeing", destination: "/blog/stress-free-workspaces-loyalty-employee-wellbeing", permanent: true },
      { source: "/blog/healthcare-provider-loyalty", destination: "/blog/loyalty-program-healthcare-providers-budgetree", permanent: true },
      { source: "/blog/diwali-gifting-hr-dilemma", destination: "/blog/diwali-gifting-hr-dilemma-physical-vs-digital", permanent: true },
      { source: "/blog/omnichannel-loyalty-digital-in-store", destination: "/blog/omnichannel-loyalty-bridging-digital-in-store", permanent: true },
      { source: "/blog/future-of-corporate-gifting", destination: "/blog/future-of-corporate-gifting-budgetree", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: `/:slug(${SERVICE_SLUGS})`, destination: "/services/:slug" },
      { source: "/privacypolicy", destination: "/legal/privacy-policy" },
      { source: "/termsconditions", destination: "/legal/terms-conditions" },
      { source: "/refundpolicy", destination: "/legal/refund-policy" },
      { source: "/disclaimer", destination: "/legal/disclaimer" },
    ];
  },
};

module.exports = nextConfig;
