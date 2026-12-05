import {
  BarChart3,
  Boxes,
  Brush,
  Building2,
  Cloud,
  Code2,
  Gift,
  Globe2,
  Headphones,
  KeyRound,
  Layers,
  LayoutDashboard,
  Mail,
  Megaphone,
  MessageCircle,
  Package,
  PenTool,
  QrCode,
  Receipt,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Wallet,
  Webhook,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* Service pages served at the old budgetree.in short URLs
   (/supergift, /corporate-gifts, /digital-qr, /gift-card-api,
   /digital-marketing, /software-services).
   Content is taken from the live budgetree.in pages and Budgetree's own decks.
   Numbers are limited to the company-confirmed figures. */

export type Service = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  accent: string;
  desc: string;
  icon: LucideIcon;
  /** palette tone used by shared page parts */
  tone: "acc" | "jade" | "grape" | "honey" | "azure";
  /** two hex colours for the page's gradient accents */
  hue: [string, string];
  badges: string[];
  stats: Array<{ value: string; label: string }>;
  features: Array<{ icon: LucideIcon; title: string; desc: string }>;
  useCases: Array<{ title: string; desc: string }>;
  steps: Array<{ title: string; desc: string }>;
  faqs: Array<{ q: string; a: string }>;
  related: Array<{ label: string; href: string }>;
  /** short name for the CTA ("Plan your … programme") */
  cta: string;
};

export const SUPERGIFT_BRANDS = [
  "Flipkart",
  "Myntra",
  "Zomato",
  "District",
  "Cleartrip",
  "PVR",
  "Kalyan Jewellers",
  "Mokobara",
  "Barbeque Nation",
  "ABS",
  "Pizza Hut",
  "Taco Bell",
  "Subway",
  "Punjab Grill",
  "Toscano",
  "Polar Bear",
  "Sterling",
  "The Bear House",
  "The Postcard Hotel",
];

export const SERVICES: Service[] = [
  {
    slug: "supergift",
    tone: "azure",
    name: "SuperGift Card",
    eyebrow: "Budgetree · SuperGift",
    title: "One gift,",
    accent: "many brands.",
    desc: "One multi-brand gift card that your people spend across shopping, food, travel, jewellery, entertainment and more - so they choose what they actually want.",
    icon: Gift,
    hue: ["#9CA3AF", "#F5F5F5"],
    badges: ["Physical & digital", "Pan-India redemption", "No GST applicable"],
    stats: [
      { value: "19+", label: "partner brands on one card" },
      { value: "Pan-India", label: "all serviceable pin codes" },
      { value: "1", label: "dashboard for every transaction" },
    ],
    features: [
      { icon: Gift, title: "One gift, many brands", desc: "One card, many partner brands. Recipients pick what they want - no wrong gifts." },
      { icon: Headphones, title: "Dedicated support", desc: "Our team is with you from onboarding to redemption, every step of the way." },
      { icon: Receipt, title: "Tax efficient", desc: "No GST applicable on SuperGift, which makes it a smarter gifting choice for businesses." },
      { icon: LayoutDashboard, title: "Unified reporting", desc: "Issuance, redemption and balances in one dashboard - full visibility, no reconciliation headache." },
    ],
    useCases: [
      { title: "HR & employee rewards", desc: "Diwali, birthdays, work anniversaries and spot awards with one card everyone values." },
      { title: "Sales & channel incentives", desc: "Reward dealers, distributors and field teams for hitting scheme targets." },
      { title: "Vendor & procurement engagement", desc: "Thank suppliers and partners with a gift that suits every recipient." },
      { title: "Marketing promotions", desc: "Contest prizes, launch giveaways and customer campaigns." },
    ],
    steps: [
      { title: "Talk to us", desc: "Share your occasion, audience and budget." },
      { title: "Choose denominations", desc: "Pick values and physical or digital format." },
      { title: "We fulfil", desc: "Codes and PINs go out by email, or cards are dispatched." },
      { title: "Track everything", desc: "Issuance, redemption and balance in one report." },
    ],
    faqs: [
      { q: "What is a SuperGift?", a: "SuperGift is a single, multi-brand gift card that lets recipients choose from partner brands across shopping, food, travel, wellness and more - all in one card." },
      { q: "Which brands can the SuperGift be used at?", a: "SuperGift is accepted at leading brands including Flipkart, Myntra, Zomato, District, Cleartrip, PVR, Kalyan Jewellers and many more across categories." },
      { q: "Is there GST on SuperGift?", a: "No. SuperGift is tax-efficient - there is no GST applicable, which makes it a smarter gifting choice for businesses." },
      { q: "Is SuperGift valid across India?", a: "Yes. SuperGift is valid across all serviceable pin codes in India, for both physical and digital redemption." },
      { q: "What use cases does SuperGift support?", a: "HR and employee rewards, sales and channel incentives, vendor and procurement engagement, and marketing promotions. One card, every use case." },
      { q: "Can I get consolidated reports?", a: "Yes. The reporting dashboard shows issuance, redemption and balance across all transactions in one place." },
      { q: "Do you offer physical and digital SuperGifts?", a: "Yes. SuperGift comes in both physical and digital formats, so you can gift the way that suits your programme." },
      { q: "How do I redeem my SuperGift?", a: "Open the partner brand's website or app, go to My Profile, select Saved Cards & Wallets (or Saved Credit/Debit & Gift Cards), add your gift card code and PIN, and apply it at checkout." },
      { q: "Where do I find my SuperGift code and PIN?", a: "Your code and PIN are shared by email when the card is issued. If you haven't received them, contact support@budgetree.in." },
      { q: "How do I get started?", a: "Book a call with our team. We walk you through onboarding, denominations and fulfilment end to end." },
    ],
    related: [
      { label: "Corporate Gifts", href: "/corporate-gifts" },
      { label: "Festive Gifting", href: "/platform/gifting/festive-gifting" },
      { label: "Gift Card API", href: "/gift-card-api" },
    ],
    cta: "SuperGift",
  },
  {
    slug: "corporate-gifts",
    tone: "honey",
    name: "Corporate Gifts",
    eyebrow: "Corporate gifting",
    title: "Corporate gifting,",
    accent: "all from one place.",
    desc: "Gift cards from 500+ brands, festive hampers, merchandise, gadgets and experiences. Bulk orders, your branding and pan-India delivery, without juggling a dozen vendors.",
    icon: Package,
    hue: ["#F59E0B", "#EC4899"],
    badges: ["500+ gift card brands", "Bulk orders", "Pan-India delivery"],
    stats: [
      { value: "500+", label: "gift card brands" },
      { value: "250+", label: "enterprises served" },
      { value: "Since 2019", label: "in corporate gifting" },
    ],
    features: [
      { icon: Gift, title: "Gift cards from 500+ brands", desc: "Fashion, food & groceries, shopping, travel, electronics and more - your teams choose." },
      { icon: Package, title: "Festive hampers & sweets", desc: "Curated Diwali and festival hampers, sweet boxes and dry fruit gifts." },
      { icon: Smartphone, title: "Merchandise & gadgets", desc: "Electronics, home appliances, home decor, mobiles, laptops - even two- and four-wheelers." },
      { icon: Sparkles, title: "Dining & experiences", desc: "Dining, luxury and experience gifts for milestones that deserve more." },
      { icon: PenTool, title: "Your branding", desc: "Customised greetings, branded packaging and flexible denominations." },
      { icon: BarChart3, title: "Tracking & reports", desc: "Delivery tracking, order status and a single invoice trail for finance." },
    ],
    useCases: [
      { title: "Festive gifting", desc: "Diwali, New Year, Holi and regional festivals for the whole company." },
      { title: "Employee milestones", desc: "Joining kits, birthdays, anniversaries and long-service awards." },
      { title: "Channel partners", desc: "Dealer meets, scheme achievers and distributor appreciation." },
      { title: "Client appreciation", desc: "Premium gifts for key accounts and event guests." },
    ],
    steps: [
      { title: "Share the brief", desc: "Occasion, recipients, budget and timeline." },
      { title: "Get a curated quote", desc: "Gift cards, hampers or merchandise options with branding." },
      { title: "Approve & order", desc: "Bulk order with recipient list and addresses." },
      { title: "We deliver", desc: "Digital codes instantly, physical gifts dispatched pan-India." },
    ],
    faqs: [
      { q: "What can we gift through Budgetree?", a: "Gift cards from 500+ brands, the SuperGift multi-brand card, festive hampers and sweets, branded merchandise, electronics and gadgets, experiences, and even two- and four-wheelers for big incentive schemes." },
      { q: "Do you handle bulk orders?", a: "Yes. Share a recipient list and we handle issuance, packaging and delivery for the full order." },
      { q: "Can gifts carry our branding?", a: "Yes - customised greetings, branded packaging and co-branded cards are available." },
      { q: "Do you deliver across India?", a: "Yes. Digital gift cards go out by email or SMS, and physical gifts are delivered pan-India." },
    ],
    related: [
      { label: "SuperGift Card", href: "/supergift" },
      { label: "Festive Gifting", href: "/platform/gifting/festive-gifting" },
      { label: "Bikes, Cars & Big Rewards", href: "/platform/gifting/vehicle-rewards" },
    ],
    cta: "gifting",
  },
  {
    slug: "digital-qr",
    tone: "jade",
    name: "Digital QR",
    eyebrow: "QR cashback",
    title: "Cashback on your products,",
    accent: "straight to UPI.",
    desc: "Put a QR on the pack, label or counter. Customers, retailers and mechanics scan, verify and get cashback to their bank account - no app to download.",
    icon: QrCode,
    hue: ["#10B981", "#3ED4E0"],
    badges: ["No app needed", "Paid from your bank account", "RBI compliant flow"],
    stats: [
      { value: "10M+", label: "rewards delivered" },
      { value: "250+", label: "enterprises" },
      { value: "UPI", label: "instant cashback rail" },
    ],
    features: [
      { icon: Zap, title: "Instant cashback", desc: "Reward the purchase the moment the QR is scanned and verified." },
      { icon: Layers, title: "Multi-reward options", desc: "Cashback, gift cards, vouchers and other digital rewards." },
      { icon: QrCode, title: "Unique, one-time codes", desc: "Every QR works once, which stops duplicate and fraudulent claims." },
      { icon: ShieldCheck, title: "Secure & compliant", desc: "Payouts from your own bank account with an audit-ready trail." },
      { icon: BarChart3, title: "Analytics dashboard", desc: "Scans, redemptions, regions and ROI, live." },
      { icon: Globe2, title: "Omnichannel", desc: "Works on packs, in stores, at events and across partner ecosystems." },
    ],
    useCases: [
      { title: "FMCG & consumer products", desc: "Cashback inside the pack to drive trial and repeat purchase." },
      { title: "Paints, cables & building materials", desc: "Scan-and-earn for painters, electricians and contractors." },
      { title: "Agri inputs & cattle feed", desc: "Bag-tag QRs that reward farmers and retailers." },
      { title: "Lubricants & auto parts", desc: "Mechanic loyalty paid instantly to UPI." },
    ],
    steps: [
      { title: "Set the rules", desc: "Cashback value, products, regions and budget caps." },
      { title: "Print the QRs", desc: "Unique codes for packs, labels, tags or counters." },
      { title: "Customers scan", desc: "Verify with mobile number, get cashback to UPI." },
      { title: "Track performance", desc: "Redemptions and spend in one dashboard." },
    ],
    faqs: [
      { q: "Do customers need to download an app?", a: "No. They scan the QR with any phone camera or UPI app, verify, and receive the cashback." },
      { q: "Whose account does the cashback come from?", a: "Cashback is paid out through your own bank account via Budgetree's payout rails, so funds stay with you until a claim is made." },
      { q: "Can one QR be claimed twice?", a: "No. Each code is unique and single-use." },
      { q: "Can we give gift cards instead of cash?", a: "Yes. You can reward with cashback, gift cards, vouchers or points." },
    ],
    related: [
      { label: "QR Cashtoken", href: "/platform/rewards/qr-cashtoken" },
      { label: "UPI Rewards", href: "/platform/rewards/upi-rewards" },
      { label: "Retailer Loyalty", href: "/platform/loyalty/retailer-loyalty" },
    ],
    cta: "QR cashback",
  },
  {
    slug: "gift-card-api",
    tone: "azure",
    name: "Gift Card API",
    eyebrow: "Developer-first API",
    title: "500+ gift card brands.",
    accent: "One secure API.",
    desc: "Issue, deliver and track digital gift cards from India's leading brands through a single REST API - built for loyalty platforms, HR tech, fintech apps and gifting portals.",
    icon: Boxes,
    hue: ["#2563EB", "#8B5CF6"],
    badges: ["REST + webhooks", "Sandbox access", "White-label ready"],
    stats: [
      { value: "500+", label: "gift card brands" },
      { value: "8", label: "catalogue categories" },
      { value: "1", label: "integration instead of many vendors" },
    ],
    features: [
      { icon: Store, title: "One brand catalogue", desc: "Fashion, food, entertainment, travel, electronics and more through one unified API." },
      { icon: Zap, title: "Real-time issuance", desc: "Generate and deliver gift cards by email, SMS or inside your own app." },
      { icon: Wallet, title: "Flexible denominations", desc: "Fixed or custom values with limits, expiry rules and campaign budgets." },
      { icon: Webhook, title: "Webhooks & events", desc: "Issuance, redemption, failure and balance updates as they happen." },
      { icon: KeyRound, title: "Enterprise security", desc: "OAuth 2.0, API keys, IP allowlisting, encryption in transit and audit logs." },
      { icon: Brush, title: "White-label ready", desc: "Your brand on the experience, Budgetree handles fulfilment behind the scenes." },
    ],
    useCases: [
      { title: "Employee rewards", desc: "Milestone, performance and festival rewards from your HRMS." },
      { title: "Corporate gifting portals", desc: "Client appreciation and channel incentives at scale." },
      { title: "Loyalty & cashback", desc: "Let members redeem points for brand gift cards instantly." },
      { title: "Fintech & marketplaces", desc: "Gift cards as perks, referral rewards or cashback alternatives." },
    ],
    steps: [
      { title: "Discover & plan", desc: "Review the catalogue, flows, limits and compliance needs." },
      { title: "Integrate", desc: "Sandbox credentials, REST APIs and webhook testing." },
      { title: "Launch", desc: "Production keys, monitoring and a pilot campaign." },
      { title: "Optimise", desc: "Redemption analytics, seasonal catalogue refresh." },
    ],
    faqs: [
      { q: "What does the API cover?", a: "Catalogue browse, single and bulk orders, order status and delivery tracking, balance and redemption status, plus reconciliation and settlement reports." },
      { q: "Is there a sandbox?", a: "Yes. You get sandbox credentials and documentation to test orders, webhooks and error handling before going live." },
      { q: "Which categories are in the catalogue?", a: "Fashion & lifestyle, food & dining, entertainment, travel & hotels, electronics, health & wellness, e-commerce, and fuel & mobility." },
      { q: "Can we white-label it?", a: "Yes. The experience can carry your brand while Budgetree handles fulfilment." },
    ],
    related: [
      { label: "API documentation", href: "/developers/docs" },
      { label: "Travel API", href: "/platform/apis/travel-api" },
      { label: "Launch your reward store", href: "/platform/rewards/reward-store" },
    ],
    cta: "Gift Card API",
  },
  {
    slug: "digital-marketing",
    tone: "honey",
    name: "Digital Marketing",
    eyebrow: "Digital marketing services",
    title: "Marketing that brings",
    accent: "measurable growth.",
    desc: "SEO, social media, performance ads, content, email and analytics - planned and run by one team, and linked to rewards when a campaign needs an incentive.",
    icon: Megaphone,
    hue: ["#F97316", "#EF4444"],
    badges: ["SEO", "Performance ads", "Social & content"],
    stats: [
      { value: "6", label: "core marketing services" },
      { value: "1", label: "team from plan to report" },
      { value: "Rewards", label: "built into campaigns when needed" },
    ],
    features: [
      { icon: Search, title: "Search engine optimisation", desc: "Keyword research, on-page and off-page SEO, technical audits, local SEO and Google Business Profile." },
      { icon: Users, title: "Social media marketing", desc: "Strategy, content, community management, paid social and influencer partnerships." },
      { icon: Megaphone, title: "Pay-per-click advertising", desc: "Google and Meta ads, keyword bidding, ad copy testing and landing page optimisation." },
      { icon: PenTool, title: "Content marketing", desc: "Content strategy, blogs, video, infographics and distribution." },
      { icon: Mail, title: "Email marketing", desc: "Campaigns, newsletters, automated sequences and segmentation." },
      { icon: BarChart3, title: "Analytics & reporting", desc: "Analytics setup, dashboards, conversion tracking and attribution." },
    ],
    useCases: [
      { title: "Lead generation", desc: "Paid and organic funnels that bring qualified B2B and B2C leads." },
      { title: "Product launches", desc: "Launch campaigns with contests and instant rewards." },
      { title: "Brand visibility", desc: "SEO and social presence that compounds month on month." },
      { title: "Customer retention", desc: "Email and WhatsApp journeys paired with loyalty." },
    ],
    steps: [
      { title: "Audit & strategy", desc: "Review your channels, audience and goals." },
      { title: "Build", desc: "Content, creatives, pages and campaign setup." },
      { title: "Launch & optimise", desc: "Run, test and improve continuously." },
      { title: "Report", desc: "Clear dashboards tied to leads and revenue." },
    ],
    faqs: [
      { q: "Which services do you offer?", a: "SEO, social media marketing, pay-per-click advertising, content marketing, email marketing and marketing analytics." },
      { q: "Can campaigns include rewards?", a: "Yes. Contests, referral rewards and instant cashback can be built into a campaign using Budgetree's rewards platform." },
      { q: "Do you work with small businesses?", a: "Yes. Plans are scoped to your goals and budget." },
    ],
    related: [
      { label: "UPI Rewards", href: "/platform/rewards/upi-rewards" },
      { label: "Customer Loyalty", href: "/platform/loyalty/customer-loyalty" },
      { label: "Software Services", href: "/software-services" },
    ],
    cta: "marketing",
  },
  {
    slug: "software-services",
    tone: "grape",
    name: "Software Services",
    eyebrow: "Software services",
    title: "Software that powers",
    accent: "your business.",
    desc: "APIs, web and mobile apps, cloud infrastructure, SaaS platforms and system integrations - built by Budgetree's in-house development team, as your technology partner.",
    icon: Wrench,
    hue: ["#8B5CF6", "#2563EB"],
    badges: ["In-house team", "Web & mobile", "Ready integrations"],
    stats: [
      { value: "In-house", label: "development team" },
      { value: "ISO 27001", label: "certified information security" },
      { value: "Since 2019", label: "building fintech products" },
    ],
    features: [
      { icon: Code2, title: "API development & integration", desc: "REST APIs, payment gateway, CRM and ERP integrations, webhooks and documentation." },
      { icon: Smartphone, title: "Custom web & mobile apps", desc: "Web apps and Android/iOS apps, from design to QA." },
      { icon: Cloud, title: "Cloud & deployment", desc: "Cloud architecture, CI/CD, monitoring and backups, with Indian cloud hosting available." },
      { icon: Building2, title: "SaaS platform development", desc: "Multi-tenant architecture, subscriptions, billing and user management." },
      { icon: Layers, title: "System integration", desc: "Legacy modernisation, data migration and workflow automation." },
      { icon: MessageCircle, title: "Technical consulting", desc: "Architecture reviews, stack choices and performance tuning." },
    ],
    useCases: [
      { title: "Fintech apps", desc: "Bill payments, recharge, money transfer, wallets, travel and gift cards." },
      { title: "Business software", desc: "FSA, CRM, ERP, inventory and order management." },
      { title: "Loyalty & rewards platforms", desc: "Custom reward engines and redemption portals." },
      { title: "Anything to your scope", desc: "Custom software built around your process." },
    ],
    steps: [
      { title: "Scope", desc: "Workshop your requirements and agree the plan." },
      { title: "Design & build", desc: "Regular demos on a staging environment." },
      { title: "Launch", desc: "Tested, secured (VAPT available) and documented." },
      { title: "Support", desc: "Maintenance, hosting and upgrades as needed." },
    ],
    faqs: [
      { q: "Who builds the software?", a: "Budgetree's in-house development team. We work as your technology partner and developer; you run the service." },
      { q: "Can you help with hosting and security?", a: "Yes. We can arrange Indian cloud hosting, VAPT security testing and certifications for your product." },
      { q: "Do you have ready integrations?", a: "Most common integrations - payments, payouts, bill payments, travel, gift cards and verification - are already built, which shortens delivery." },
    ],
    related: [
      { label: "Launch your fintech app", href: "/platform/development/fintech-app" },
      { label: "Custom software", href: "/platform/development/custom-software" },
      { label: "CRM", href: "/platform/sales-distribution/crm" },
    ],
    cta: "build",
  },
];

export const serviceTagline = (s: Service) => `${s.title} ${s.accent}`;

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

