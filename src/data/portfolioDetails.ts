import { products as SUITE } from "./suiteProducts";

/* ------------------------------------------------------------------
   Rich per-product content for /platform pages.
   Facts come from Budgetree's own product pages (budgetree.in) and the
   sales team's confirmed figures. Keep claims here verifiable.
------------------------------------------------------------------- */

export type Stat = { value: string; label: string };
export type UseCase = { title: string; desc: string; tag?: string };
export type Faq = { q: string; a: string };

export type OfferingDetails = {
  stats?: Stat[];
  useCases?: UseCase[];
  capabilities?: string[];
  /** product-specific FAQs; falls back to the category FAQs */
  faqs?: Faq[];
};

/* Loyalty program types Budgetree runs (from the old LoyaltyX page) */
export const PROGRAM_TYPES = [
  "Channel Loyalty",
  "Shared Loyalty",
  "Dealer Education",
  "Dealer Loyalty",
  "Dealer Incentives",
  "Earn & Burn",
  "Festive Rewards",
  "Gamified Rewards",
  "Hybrid & Virtual Events",
  "In-store Sales Training",
  "In-store Promotions",
  "Influencer Loyalty",
  "Product Launch",
  "Product Sampling",
  "Partner Training",
  "Paid Loyalty",
  "Partner Payout",
  "Perks Rewards",
  "Retailer Loyalty",
  "Referral Rewards",
  "Reseller Programs",
  "Sales Incentives",
  "Store Manager Programs",
  "Scratch Card Campaigns",
  "Trade Loyalty",
];

export const INDUSTRY_LIST = [
  "BFSI & Fintech",
  "Retail & E-commerce",
  "Travel & Hospitality",
  "Healthcare & Pharma",
  "Education & EdTech",
  "Oil & Gas",
  "Automotive",
  "IT, BPO & SaaS",
  "Consumer Goods",
  "Real Estate & Infrastructure",
];

const LOYALTY_FAQ: Faq[] = [
  {
    q: "How do points get credited?",
    a: "Points are triggered by invoices synced from your ERP or DMS, QR scans on packs, invoice uploads, UPI payments or any event you send through the API. The engine credits cashback, points or incentives instantly.",
  },
  {
    q: "What can members redeem their points for?",
    a: "Everything on the Redemption Portal - gift cards of 500+ brands, merchandise up to two- and four-wheelers, flights, hotels, digital gold and silver, bill payments, recharges and UPI cash.",
  },
  {
    q: "Do members need to download an app?",
    a: "No. Members can use a branded app, a mobile web portal or WhatsApp. If you already have an app, the experience plugs in through our SDK.",
  },
  {
    q: "How long does it take to launch?",
    a: "Program design, configuration and launch typically run in days, not weeks. Complex multi-tier programs with ERP integration take a little longer and are planned with you upfront.",
  },
];

const API_FAQ: Faq[] = [
  {
    q: "Is there a sandbox?",
    a: "Yes. You get sandbox credentials and documentation first, so your team can test orders, webhooks and error handling before going live.",
  },
  {
    q: "How are requests secured?",
    a: "API keys, signed requests with key rotation, IP allowlisting, encryption in transit and audit logs on every call.",
  },
  {
    q: "Do you notify us when status changes?",
    a: "Webhooks fire for every state change - initiated, delivered, failed and redeemed - so your systems stay in sync without polling.",
  },
  {
    q: "Who supports our integration?",
    a: "An integration desk reviews your flows during UAT, and enterprise rollouts get a dedicated solution engineer.",
  },
];

const BUILD_FAQ: Faq[] = [
  {
    q: "Who owns the product once it is built?",
    a: "You do. Budgetree works as your technology partner and developer - you run the service under your brand.",
  },
  {
    q: "Do you build from scratch every time?",
    a: "No. Most fintech integrations - bill payments, recharge, travel, gift cards, payouts - are ready-built, which cuts time and cost significantly.",
  },
  {
    q: "Can you help with hosting and security?",
    a: "Yes, if you need it. We can arrange Indian cloud hosting, VAPT security testing and certifications, and gift card supply for your app.",
  },
  {
    q: "Which platforms do you build for?",
    a: "Android, iOS and web, including cross-platform builds with React Native and Flutter, plus admin and back-office panels.",
  },
];

const HR_FAQ: Faq[] = [
  {
    q: "Can employees redeem rewards on anything they like?",
    a: "Employees redeem incentives on everything the Redemption Portal offers - gift cards of 500+ brands, merchandise, travel, gold and more.",
  },
  {
    q: "Does it handle payroll too?",
    a: "Yes. Attendance and leave flow into payroll, and salaries are disbursed through Payouts from your own current account.",
  },
  {
    q: "Is it suitable for a small team?",
    a: "Yes. The HRMS is used by SMEs and enterprises alike, and you can start with the modules you need.",
  },
];

const GIFT_FAQ: Faq[] = [
  {
    q: "Do you deliver across India?",
    a: "Yes. We deliver to each recipient's address across serviceable pin codes, or send digital gifts by email, SMS or WhatsApp.",
  },
  {
    q: "Can gifts carry our branding?",
    a: "Yes. Your logo and message on products, packaging and digital cards.",
  },
  {
    q: "Will we get a GST invoice?",
    a: "Yes - one GST invoice for the whole order, with consolidated reporting.",
  },
];

const SOFTWARE_FAQ: Faq[] = [
  {
    q: "Does it connect with our loyalty programs and payouts?",
    a: "Yes. Targets, schemes and incentives feed straight into channel loyalty, and rewards or commissions can be paid through Payouts.",
  },
  {
    q: "Will it work with our existing ERP or DMS?",
    a: "Yes. Modules sync through APIs, so stock, orders and invoices stay consistent across systems.",
  },
  {
    q: "Do field apps work offline?",
    a: "Yes. Visits and orders are captured offline and sync automatically once the device is back online.",
  },
  {
    q: "Can modules be customised to our process?",
    a: "Yes. Our in-house team configures workflows, approvals and reports to the way your teams already work.",
  },
];

export const CATEGORY_FAQS: Record<string, Faq[]> = {
  loyalty: LOYALTY_FAQ,
  rewards: [
    LOYALTY_FAQ[1],
    {
      q: "How do rewards reach recipients?",
      a: "As points linked to email or phone, unique codes, personalised reward links by SMS or email, UPI cash, or inside your own app through our SDK.",
    },
    {
      q: "How do we get started?",
      a: "Complete KYC, load your wallet and send rewards with one click or through automation. Recipients need no sign-up to claim a reward link.",
    },
  ],
  payments: [
    {
      q: "Do funds sit in a Budgetree wallet?",
      a: "No. Payouts run on Connected Banking from your own current account with our banking partners, including RBL Bank and slice.",
    },
    {
      q: "What if we do not bank with your partners?",
      a: "We help you open a current account with a partner bank on a reference model, which makes opening faster.",
    },
    {
      q: "Which payment modes are supported?",
      a: "IMPS, NEFT, RTGS and UPI, via API or bulk file upload, with Bharat Connect bill payments on the same platform.",
    },
  ],
  apis: API_FAQ,
  development: BUILD_FAQ,
  "sales-distribution": SOFTWARE_FAQ,
  "supply-chain": SOFTWARE_FAQ,
  hr: HR_FAQ,
  gifting: GIFT_FAQ,
};

export const DETAILS: Record<string, OfferingDetails> = {
  /* ---------------- Loyalty ---------------- */
  "channel-loyalty": {
    capabilities: ["QR-based validation", "Invoice upload rewards", "Tiered programs", "Channel analytics", "ONDC-ready", "Multi-level rewards"],
    useCases: [
      { title: "Secondary sales push", desc: "Reward distributors and stockists for sell-through, not just sell-in.", tag: "Distribution" },
      { title: "New SKU launch", desc: "Bonus points on new products to get them onto every shelf fast.", tag: "Launch" },
      { title: "Festive schemes", desc: "Time-bound multipliers and slabs during peak seasons.", tag: "Seasonal" },
      { title: "Partner training", desc: "Reward completed trainings and certifications across the channel.", tag: "Enablement" },
    ],
  },
  "dealer-loyalty": {
    capabilities: ["Performance incentives", "Cashback", "Milestones", "Target campaigns", "UPI-linked payouts", "Real-time distribution"],
    useCases: [
      { title: "Target achievement", desc: "Monthly and quarterly targets with visible progress and instant rewards.", tag: "Sales" },
      { title: "Dealer education", desc: "Reward dealers for completing product and sales trainings.", tag: "Training" },
      { title: "Bumper contests", desc: "Two-wheelers, gold and travel for top performers.", tag: "Contest" },
      { title: "Payment discipline", desc: "Points for on-time payments to improve collections.", tag: "Finance" },
    ],
  },
  "retailer-loyalty": {
    capabilities: ["Instant UPI cashback", "Digital membership", "Referral campaigns", "Festive campaigns", "Personalised offers", "Vernacular app"],
    useCases: [
      { title: "Counter push", desc: "Retailers recommend your brand when every sale earns them cash.", tag: "Sell-out" },
      { title: "Scratch card campaigns", desc: "Instant-win scratch cards on QR scans.", tag: "Engagement" },
      { title: "Store manager programs", desc: "Rewards for store managers who hit display and stock goals.", tag: "Retail" },
      { title: "Repeat purchase", desc: "Streak bonuses for consistent monthly purchases.", tag: "Retention" },
    ],
  },
  "influencer-loyalty": {
    capabilities: ["Referral tracking", "Cashback rewards", "Campaign analytics", "Influencer payout automation", "KYC onboarding", "Coupon & QR scans"],
    useCases: [
      { title: "Painter & contractor programs", desc: "Points on every pack used on site, redeemable instantly.", tag: "Paints" },
      { title: "Plumber & electrician meets", desc: "Attendance and skill programs with rewards.", tag: "Building" },
      { title: "Mechanic loyalty", desc: "Reward mechanics who recommend your parts and lubricants.", tag: "Auto" },
      { title: "Architect engagement", desc: "Recognise specifiers who bring your brand into projects.", tag: "Specifiers" },
    ],
  },
  "customer-loyalty": {
    capabilities: ["Rewards on every payment", "Instant cashback", "Gift card redemption", "Referral bonuses", "Partner benefits", "Tiered membership"],
    useCases: [
      { title: "Travel benefits", desc: "Airport transfers, lounge access, priority check-ins and airport dining.", tag: "Travel" },
      { title: "Lifestyle & dining", desc: "Dining deals, digital vouchers, spa and shopping offers.", tag: "Lifestyle" },
      { title: "Health & wellness", desc: "Doctor on call, pharmacy, fitness centres and coaching.", tag: "Wellness" },
      { title: "Digital perks", desc: "Streaming, gaming and online shopping benefits.", tag: "Digital" },
    ],
  },

  /* ---------------- Rewards ---------------- */
  "reward-store": {
    stats: [
      { value: "500+", label: "Gift card brands" },
      { value: "SDK + API", label: "Plug into any app" },
      { value: "₹0", label: "Setup cost" },
    ],
    capabilities: ["Gift cards", "Merchandise", "Flights", "Hotels", "Gold & silver", "Bill payments", "Recharge", "Experiences", "Two- & four-wheelers"],
    useCases: [
      { title: "Bank & NBFC reward points", desc: "Let customers burn points inside your app instead of a third-party site.", tag: "BFSI" },
      { title: "HRMS integrations", desc: "Employees redeem incentives without leaving your HR platform.", tag: "HR tech" },
      { title: "Gaming & EdTech wallets", desc: "Turn in-app coins into real rewards.", tag: "Apps" },
      { title: "Community platforms", desc: "An embedded store for members and creators.", tag: "Community" },
    ],
  },
  "self-serve-portal": {
    stats: [
      { value: "500+", label: "Brands" },
      { value: "24/7", label: "Order any time" },
      { value: "1", label: "GST invoice per order" },
    ],
    capabilities: ["Single-brand cards", "Multi-brand cards", "Reward codes", "Reward links", "Scheduled sends", "Order history"],
    useCases: [
      { title: "Festive gifting", desc: "Send Diwali or New Year cards to the whole company in minutes.", tag: "HR" },
      { title: "Client appreciation", desc: "Thank key accounts with a card of their choice.", tag: "Sales" },
      { title: "Contest winners", desc: "Instant prizes for campaigns and contests.", tag: "Marketing" },
      { title: "Survey incentives", desc: "Micro-rewards for feedback and research panels.", tag: "Research" },
    ],
  },
  "qr-cashtoken": {
    stats: [
      { value: "<5s", label: "Reward delivery" },
      { value: "99.9%", label: "Success rate" },
      { value: "RBI", label: "Compliant flows" },
    ],
    capabilities: ["QR per product or amount", "Bulk transfers", "Campaign dashboard", "Webhooks", "TDS handling", "Audit trails"],
    useCases: [
      { title: "Customer cashback", desc: "Instant UPI cashback on purchases, repeat buys and category spends.", tag: "Retail & D2C" },
      { title: "Channel incentives", desc: "Pay distributors, dealers and retailers directly on scan.", tag: "Distribution" },
      { title: "Referral bonuses", desc: "Real-time payouts when a referred friend signs up or buys.", tag: "Growth" },
      { title: "Survey rewards", desc: "Micro-rewards for NPS, reviews and feedback.", tag: "Engagement" },
    ],
  },
  rewardx: {
    stats: [
      { value: "500+", label: "Gift card brands" },
      { value: "1-tap", label: "Spot awards for managers" },
      { value: "0", label: "Sign-ups needed to claim" },
    ],
    capabilities: ["Reward points", "Reward codes", "Reward links", "UPI cash", "HRMS sync", "Branded templates", "TDS-ready reports", "Live dashboard"],
    useCases: [
      { title: "Spot awards", desc: "Managers recognise great work the same day, in one click.", tag: "HR" },
      { title: "Milestones", desc: "Birthdays, anniversaries and onboarding gifts sent automatically.", tag: "HR" },
      { title: "Sales contests", desc: "Instant prizes for top performers in any campaign.", tag: "Sales" },
      { title: "Customer delight", desc: "Thank customers for reviews, referrals and renewals.", tag: "Marketing" },
    ],
  },
  loyaltyx: {
    capabilities: ["Tiered programs", "Coalition points", "Paid memberships", "Web, Android & iOS SDKs", "Webhooks", "White-label", "Cohort dashboards"],
    useCases: [
      { title: "Bank & card rewards", desc: "Points on spends with redemption tuned per customer.", tag: "BFSI" },
      { title: "Retail membership", desc: "Tiers and perks that bring shoppers back.", tag: "Retail" },
      { title: "Paid loyalty", desc: "Premium memberships with exclusive benefits.", tag: "Subscription" },
    ],
  },
  "upi-rewards": {
    stats: [
      { value: "Seconds", label: "Cash to bank" },
      { value: "₹0", label: "App cost for recipients" },
      { value: "24x7", label: "Including holidays" },
    ],
    capabilities: ["Claim links", "SMS & WhatsApp delivery", "QR at events", "Per-link limits & expiry", "TDS handling", "Audit trails", "Auto reconciliation"],
    useCases: [
      { title: "Customer cashback", desc: "Instant UPI cashback on purchases and repeat buys.", tag: "Retail & D2C" },
      { title: "Referral bonuses", desc: "Real-time payouts when a referred friend signs up.", tag: "Growth" },
      { title: "Event & survey rewards", desc: "Cash for attendance, NPS and feedback.", tag: "Engagement" },
    ],
  },
  "siripay-reward-card": {
    capabilities: ["Load from bank", "500+ brands", "Discounted gift cards", "Digital card"],
  },
  "card-issuance": {
    capabilities: ["Brand gift cards", "Closed-loop cards", "Expense management", "PPI wallet functions"],
  },

  /* ---------------- Payments ---------------- */
  payouts: {
    capabilities: ["IMPS", "NEFT", "RTGS", "UPI", "Bulk upload", "Bharat Connect bills", "Maker-checker", "Auto-reconciliation"],
    useCases: [
      { title: "Vendor payouts", desc: "Pay suppliers, partners and freelancers with a vendor ledger and reconciliation.", tag: "GST compliant" },
      { title: "Salary & incentives", desc: "Salaries, bonuses and incentives straight to employee accounts.", tag: "HR" },
      { title: "Cashback payouts", desc: "Instant UPI or bank credits that lift engagement.", tag: "Marketing" },
      { title: "Referral commissions", desc: "Tiered commissions to agents, partners and affiliates.", tag: "Partners" },
      { title: "Expense reimbursements", desc: "Policy controls, bill uploads and a full audit trail.", tag: "Finance" },
      { title: "Loan disbursements", desc: "Credit approved loans instantly with KYC and audit trail.", tag: "Lending" },
    ],
  },
  "payment-gateway": {
    capabilities: ["UPI", "Cards", "Net banking", "Wallets", "Payment links", "QR"],
  },
  "bill-payments": {
    capabilities: ["Electricity", "Gas", "Water", "Broadband", "FASTag", "Insurance", "Loan EMI", "Bharat Connect"],
  },
  recharge: {
    capabilities: ["Prepaid mobile", "DTH", "Data cards", "Plan fetch"],
  },

  /* ---------------- APIs ---------------- */
  "gift-card-api": {
    stats: [
      { value: "500+", label: "Gift card brands" },
      { value: "<2s", label: "Average issuance" },
      { value: "24/7", label: "Developer support" },
    ],
    capabilities: ["Catalogue & brand discovery", "Single & bulk orders", "Order tracking", "Balance & redemption status", "Sandbox", "Reconciliation reports", "White-label ready"],
    useCases: [
      { title: "Employee rewards", desc: "Milestone, performance and festival rewards with choice-based cards.", tag: "HR" },
      { title: "Corporate gifting", desc: "B2B gifting portals, client appreciation and channel incentives.", tag: "B2B" },
      { title: "Loyalty & cashback", desc: "Convert loyalty points into brand gift cards.", tag: "Loyalty" },
      { title: "Fintech & marketplaces", desc: "Gift cards as perks, referral rewards or a cashback alternative.", tag: "Fintech" },
    ],
  },
  "travel-api": {
    stats: [
      { value: "6", label: "Travel APIs in one stack" },
      { value: "Points + pay", label: "Mix points and money" },
      { value: "Sandbox", label: "Test before you sign" },
    ],
    capabilities: ["Flights API", "Bus API", "Train API", "Hotels API", "Holiday packages API", "Experiences API", "Fare rules", "Cancellations & refunds", "Points + pay", "Booking webhooks"],
    useCases: [
      { title: "Redeem points on travel", desc: "Let members book flights, hotels and holidays with points.", tag: "Loyalty" },
      { title: "Travel in your super-app", desc: "Add buses, trains and flights to a payments app.", tag: "Fintech" },
      { title: "Incentive trips", desc: "Holiday packages and experiences for top performers.", tag: "Sales" },
      { title: "Corporate travel desk", desc: "Book and manage employee travel from one place.", tag: "Enterprise" },
    ],
  },
  "gold-silver-api": { capabilities: ["Live rates", "Buy", "Sell", "Gift", "Points to gold"] },
  "merchandise-api": { capabilities: ["Kitchenware", "Home", "Electronics", "Tech", "Two-wheelers", "Four-wheelers", "Order webhooks"] },
  "bbps-api": { capabilities: ["Bill fetch", "Bill pay", "Recharge", "DTH", "FASTag", "Auto refunds"] },
  "verification-apis": { capabilities: ["Aadhaar authentication", "PAN", "GST", "Penny drop", "Pennyless", "Employee verification"] },

  /* ---------------- Build ---------------- */
  "fintech-app": {
    capabilities: ["Bill payments", "Recharge", "Money transfer", "Travel & hotels", "Wallet-to-wallet", "Merchant transfers", "Settlement", "Reconciliation", "Gift cards", "Merchandise"],
    useCases: [
      { title: "Retailer assisted-commerce app", desc: "Let your retailer network offer bills, recharge and transfers to walk-in customers.", tag: "Distribution" },
      { title: "Co-operative bank super-app", desc: "Payments, travel and rewards for members under your brand.", tag: "Banking" },
      { title: "Brand wallet", desc: "A wallet with cashback and gift cards to keep customers in your ecosystem.", tag: "Consumer" },
    ],
  },
  "custom-app": {
    capabilities: ["iOS (Swift)", "Android (Kotlin)", "React Native", "Flutter", "Next.js web", "Admin panels", "Push notifications", "Analytics"],
  },
  "custom-software": {
    capabilities: ["API development", "System integration", "Legacy modernisation", "Data migration", "Workflow automation", "Cloud & DevOps", "SaaS platforms"],
  },
};

/* Management Suite details from the suite data (in.budgetree.in) */
const fmt = (x: { value: number; prefix?: string; suffix?: string; decimals?: number }) =>
  (x.prefix ?? "") + x.value.toFixed(x.decimals ?? 0) + (x.suffix ?? "");
for (const p of SUITE) {
  DETAILS[p.slug] = {
    stats: p.stats.slice(0, 3).map((x) => ({ value: fmt(x), label: x.label })),
    capabilities: [...p.features.slice(4).map((f) => f.title), ...p.benefits],
    faqs: p.faqs,
  };
}

export const getDetails = (slug: string): OfferingDetails => DETAILS[slug] ?? {};
