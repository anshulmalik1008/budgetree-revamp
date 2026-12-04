import {
  AppWindow,
  Award,
  Banknote,
  Bike,
  Boxes,
  Braces,
  Briefcase,
  Building2,
  CalendarCheck,
  ClipboardList,
  Code2,
  Coins,
  Contact,
  CreditCard,
  Crown,
  Factory,
  Fingerprint,
  Gift,
  HandCoins,
  Handshake,
  HeartHandshake,
  Landmark,
  Layers,
  Megaphone,
  Package,
  PiggyBank,
  Plane,
  QrCode,
  Receipt,
  Rocket,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Wallet,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  Bell as SBell,
  Boxes as SBoxes,
  Calculator as SCalculator,
  CalendarClock as SCalendarClock,
  Camera as SCamera,
  ClipboardList as SClipboardList,
  Coins as SCoins,
  Database as SDatabase,
  FileCheck as SFileCheck,
  Gauge as SGauge,
  Gift as SGift,
  Image as SImage,
  IndianRupee as SIndianRupee,
  Layers as SLayers,
  LineChart as SLineChart,
  Lock as SLock,
  MapPin as SMapPin,
  Network as SNetwork,
  PackageCheck as SPackageCheck,
  Percent as SPercent,
  RefreshCw as SRefreshCw,
  RotateCcw as SRotateCcw,
  Route as SRoute,
  Scale as SScale,
  ScanBarcode as SScanBarcode,
  Share2 as SShare2,
  ShieldCheck as SShieldCheck,
  ShoppingCart as SShoppingCart,
  Siren as SSiren,
  Smartphone as SSmartphone,
  Sparkles as SSparkles,
  Store as SStore,
  Tags as STags,
  Target as STarget,
  Ticket as STicket,
  TrendingUp as STrendingUp,
  Trophy as STrophy,
  Truck as STruck,
  Users as SUsers,
  Wallet as SWallet,
  Warehouse as SWarehouse,
  Workflow as SWorkflow,
  Zap as SZap,
} from "lucide-react";
import { products as SUITE } from "./suiteProducts";

/* ------------------------------------------------------------------
   Budgetree portfolio - one source of truth for every product line.
   Grouped by the business job a client wants done (the way Razorpay
   and Juspay group theirs), not by internal product names.
   Used by: mega menu, homepage portfolio tabs, /platform pages, footer.
------------------------------------------------------------------- */

export type Tone = "acc" | "jade" | "grape" | "honey" | "azure";

export type Offering = {
  slug: string;
  name: string;
  /** one-liner shown in menus and cards */
  short: string;
  /** hero headline on the offering page */
  headline: string;
  desc: string;
  icon: LucideIcon;
  /** optional product badge - e.g. which Budgetree product powers it */
  poweredBy?: string;
  tag?: "New" | "Zero setup cost" | "SDK + API" | "Popular";
  features: Array<{ title: string; desc: string }>;
  who: string[];
  steps: Array<{ title: string; desc: string }>;
};

export type Category = {
  slug: string;
  /** menu group heading the line sits under */
  group: "Loyalty & Rewards" | "Payments & APIs" | "Business Software" | "Build";
  index: string;
  name: string;
  /** compact label for tight spots (orbit chips) */
  short: string;
  /** label used on the homepage tab: "Run channel loyalty" etc. */
  job: string;
  eyebrow: string;
  headline: string;
  desc: string;
  icon: LucideIcon;
  tone: Tone;
  chips: string[];
  /** Hubble-style "Use cases" shown in the menu, each linking to the best-fit product */
  useCases: Array<{ title: string; icon: LucideIcon; to: string }>;
  offerings: Offering[];
};

const STEPS_PLATFORM = [
  { title: "Discovery call", desc: "We map your channel, budget and goals in a 30-minute session." },
  { title: "Configure", desc: "Your branding, rules, catalogue and approvals set up by our team." },
  { title: "Go live", desc: "Launch on web, app, WhatsApp or inside your own app via SDK." },
  { title: "Measure", desc: "Live dashboards on participation, redemption and ROI." },
];

const STEPS_API = [
  { title: "Get sandbox keys", desc: "Test every endpoint with sample data before you sign." },
  { title: "Integrate", desc: "REST APIs, webhooks and ready SDKs - most teams finish in days." },
  { title: "UAT sign-off", desc: "Our integration desk reviews flows and edge cases with you." },
  { title: "Go live", desc: "Production keys, monitoring and a named support contact." },
];

const STEPS_BUILD = [
  { title: "Scope", desc: "Workshops to lock features, journeys and compliance needs." },
  { title: "Design", desc: "Clickable prototypes you can test with real users." },
  { title: "Build", desc: "Our in-house team ships in sprints, on ready-built integrations." },
  { title: "Launch & support", desc: "Hosting, security testing and post-launch care, as you need." },
];

/* Management Suite offerings come straight from the suite product data
   (same content as in.budgetree.in) so both stay in sync. */
const SUITE_SHORT: Record<string, string> = {
  "warehouse-management": "Manage warehouse operations",
  "sales-force-automation": "Empower your sales teams",
  "order-management": "Track orders from start to finish",
  "product-information-management": "Keep product data organised",
  "inventory-management": "Control stock across locations",
  "target-management": "Set and monitor team targets",
  "scheme-and-offers": "Manage promotions and schemes",
  "pricing-management": "Manage pricing with confidence",
  "incentive-management": "Reward sales performance",
};
const SUITE_NAME: Record<string, string> = { "order-management": "Order Management System" };
const SUITE_WHO: Record<string, string[]> = {
  "Supply chain": ["Manufacturers", "Distributors", "3PL & warehousing", "Retail chains"],
  "Sales execution": ["FMCG & FMCD", "Pharma", "Consumer durables", "Building materials"],
  "Commercial engine": ["Brands with channel networks", "FMCG", "Auto & lubricants", "Paints & building materials"],
};
const SUITE_ICONS: Record<string, LucideIcon> = {
  Bell: SBell,
  Boxes: SBoxes,
  Calculator: SCalculator,
  CalendarClock: SCalendarClock,
  Camera: SCamera,
  ClipboardList: SClipboardList,
  Coins: SCoins,
  Database: SDatabase,
  FileCheck: SFileCheck,
  Gauge: SGauge,
  Gift: SGift,
  Image: SImage,
  IndianRupee: SIndianRupee,
  Layers: SLayers,
  LineChart: SLineChart,
  Lock: SLock,
  MapPin: SMapPin,
  Network: SNetwork,
  PackageCheck: SPackageCheck,
  Percent: SPercent,
  RefreshCw: SRefreshCw,
  RotateCcw: SRotateCcw,
  Route: SRoute,
  Scale: SScale,
  ScanBarcode: SScanBarcode,
  Share2: SShare2,
  ShieldCheck: SShieldCheck,
  ShoppingCart: SShoppingCart,
  Siren: SSiren,
  Smartphone: SSmartphone,
  Sparkles: SSparkles,
  Store: SStore,
  Tags: STags,
  Target: STarget,
  Ticket: STicket,
  TrendingUp: STrendingUp,
  Trophy: STrophy,
  Truck: STruck,
  Users: SUsers,
  Wallet: SWallet,
  Warehouse: SWarehouse,
  Workflow: SWorkflow,
  Zap: SZap,
};
const icon = (n: string): LucideIcon => SUITE_ICONS[n] ?? Boxes;

const SUITE_OFFERINGS: Offering[] = SUITE.map((p) => ({
  slug: p.slug,
  name: SUITE_NAME[p.slug] ?? p.name,
  short: SUITE_SHORT[p.slug] ?? p.tagline,
  headline: `${p.headline.a} ${p.headline.em} ${p.headline.b}`,
  desc: p.description,
  icon: icon(p.icon),
  features: p.features.slice(0, 4).map((f) => ({ title: f.title, desc: f.text })),
  who: SUITE_WHO[p.category] ?? [],
  steps: p.steps.slice(0, 4).map((x) => ({ title: x.title, desc: x.text })),
}));

export const CATEGORIES: Category[] = [
  /* ============================ 01 LOYALTY ============================ */
  {
    slug: "loyalty",
    short: "Loyalty",
    group: "Loyalty & Rewards",
    index: "01",
    name: "Loyalty",
    job: "Run loyalty programs",
    eyebrow: "Channel & customer loyalty",
    headline: "Loyalty for everyone who sells, fits or buys your product.",
    desc: "Dealers, distributors, retailers, influencers and end customers - one platform to onboard them, run schemes, award points and let them redeem on 500+ brands.",
    icon: HeartHandshake,
    tone: "acc",
    chips: ["Dealers", "Retailers", "Influencers", "Customers", "Schemes", "Points"],
    useCases: [
      { title: "Dealer & distributor schemes", icon: Handshake, to: "dealer-loyalty" },
      { title: "Scan-and-earn for retailers", icon: QrCode, to: "retailer-loyalty" },
      { title: "Contractor & mechanic rewards", icon: Megaphone, to: "influencer-loyalty" },
      { title: "Customer points & tiers", icon: Crown, to: "customer-loyalty" },
      { title: "New product launch push", icon: Rocket, to: "channel-loyalty" },
      { title: "AI-picked rewards", icon: Sparkles, to: "loyaltyx" },
    ],
    offerings: [
      {
        slug: "channel-loyalty",
        name: "Channel Loyalty",
        short: "One program for your entire distribution chain",
        headline: "Every tier of your channel, on one loyalty program.",
        desc: "Run schemes for distributors, dealers and retailers from one console. Points accrue on secondary and tertiary sales and redeem on the Redemption Portal.",
        icon: Workflow,
        poweredBy: "VyapaarX",
        tag: "Popular",
        features: [
          { title: "Multi-tier hierarchy", desc: "Distributor, dealer, retailer and sub-retailer with their own rules." },
          { title: "Scheme engine", desc: "Slab, volume, SKU, period and target based schemes - no code." },
          { title: "Sales force automation", desc: "Field team visits, orders and onboarding in the same app." },
          { title: "Unified redemption", desc: "Gift cards, merchandise, travel, gold and UPI cash in one catalogue." },
        ],
        who: ["FMCG & FMCD", "Building materials", "Paints & adhesives", "Auto & lubricants", "Electricals"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "loyaltyx",
        name: "LoyaltyX",
        short: "AI-powered loyalty & redemption",
        headline: "Smart loyalty. Instant rewards.",
        desc: "AI-powered redemption tailored for every customer, every time - fully white-labeled for your brand. Launch tiered programs, coalition points or paid memberships: your app, your brand, our AI under the hood.",
        icon: Sparkles,
        features: [
          { title: "AI redemption picks", desc: "Models choose the reward most likely to bring each customer back." },
          { title: "Plug & play integration", desc: "API-ready setup with SDKs for web, Android and iOS. Go live in days." },
          { title: "Fully white-labeled", desc: "Your brand, rules and audiences - LoyaltyX stays invisible." },
          { title: "Dynamic rewards catalogue", desc: "A curated catalogue that re-ranks itself by season, region and behaviour." },
        ],
        who: ["BFSI & fintech", "Retail & D2C", "Consumer apps", "Channel programs"],
        steps: [
          { title: "Design tiers", desc: "Points, slabs and perks - visual builder, no code." },
          { title: "Connect events", desc: "Pipe in purchases via API, SDK or webhooks." },
          { title: "Let AI optimise", desc: "Redemption offers auto-tune per cohort." },
          { title: "Measure LTV", desc: "Cohort dashboards prove loyalty pays for itself." },
        ],
      },
      {
        slug: "dealer-loyalty",
        name: "Dealer Loyalty",
        short: "Reward dealers on purchase, targets and growth",
        headline: "Keep your dealers buying from you, not the next brand.",
        desc: "Points on every invoice, bonus on target achievement and tier upgrades that dealers actually chase - with GST-ready statements for your finance team.",
        icon: Handshake,
        poweredBy: "VyapaarX",
        features: [
          { title: "Invoice-linked points", desc: "Sync from your ERP or DMS - points post automatically." },
          { title: "Targets & tiers", desc: "Silver, Gold, Platinum with visible progress bars." },
          { title: "Dealer app", desc: "Branded app with statements, schemes and redemption." },
          { title: "Claims & approvals", desc: "Maker-checker approvals before any value goes out." },
        ],
        who: ["Manufacturers", "Brands with dealer networks", "Two-wheeler & auto OEMs"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "retailer-loyalty",
        name: "Retailer Loyalty",
        short: "Scan, earn and redeem for counter sellers",
        headline: "Win the shelf at lakhs of retail counters.",
        desc: "Retailers scan a QR on the pack or upload a bill, earn instantly and redeem from their phone. Works in Hindi and regional languages.",
        icon: Store,
        poweredBy: "VyapaarX + QR Cashtoken",
        features: [
          { title: "QR scan-to-earn", desc: "Unique QR per pack, fraud-checked on every scan." },
          { title: "Instant UPI cashback", desc: "Value lands in the retailer's bank account in seconds." },
          { title: "Vernacular app", desc: "Simple screens built for counter staff." },
          { title: "Geo-tagged insights", desc: "See where your product moves, pin-code by pin-code." },
        ],
        who: ["FMCG", "Pharma OTC", "Cattle feed & agri inputs", "Consumer electronics"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "influencer-loyalty",
        name: "Influencer Loyalty",
        short: "Plumbers, electricians, painters, mechanics, architects",
        headline: "Reward the people who recommend your brand on site.",
        desc: "Contractors, masons, plumbers, electricians, painters, mechanics and architects decide which brand goes in. Reward every recommendation, verified.",
        icon: Megaphone,
        poweredBy: "VyapaarX + QR Cashtoken",
        features: [
          { title: "KYC onboarding", desc: "Aadhaar, PAN and bank checks via Verification APIs." },
          { title: "Coupon & QR scans", desc: "Scan inside the pack, earn instantly - no paperwork." },
          { title: "Skill & meet programs", desc: "Track trainings, meets and site visits with rewards." },
          { title: "Bank, UPI or catalogue", desc: "Let them choose cash or rewards." },
        ],
        who: ["Paints", "Pipes & fittings", "Wires & cables", "Tiles & sanitaryware", "Lubricants"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "customer-loyalty",
        name: "Customer Loyalty",
        short: "Points, tiers and cashback for end consumers",
        headline: "Bring customers back without burning margin on discounts.",
        desc: "Points, tiers, referrals and milestone rewards for your end customers - inside your app via SDK, or on a branded rewards site we host for you.",
        icon: Crown,
        features: [
          { title: "Earn rules", desc: "On spend, referrals, reviews, app actions or any event you send." },
          { title: "Tiers & milestones", desc: "Status that customers feel, with perks you control." },
          { title: "Rewards store", desc: "500+ gift card brands, merchandise, travel and more." },
          { title: "Campaign tools", desc: "Festive multipliers, contests and targeted offers." },
        ],
        who: ["BFSI & fintech", "D2C brands", "Retail chains", "EV & mobility apps"],
        steps: STEPS_PLATFORM,
      },
    ],
  },

  /* ============================ 02 REWARDS ============================ */
  {
    slug: "rewards",
    short: "Rewards",
    group: "Loyalty & Rewards",
    index: "02",
    name: "Rewards",
    job: "Launch rewards",
    eyebrow: "Rewards & redemption",
    headline: "Every way to reward, on one set of rails.",
    desc: "Plug a full reward store into your app at zero setup cost, buy gift cards in bulk on your own, give instant QR cashback or issue reward cards.",
    icon: Gift,
    tone: "grape",
    chips: ["Gift cards", "Merchandise", "Flights", "Hotels", "Gold & silver", "UPI cash"],
    useCases: [
      { title: "Prepaid reward cards", icon: CreditCard, to: "siripay-reward-card" },
      { title: "Instant cashback on purchase", icon: QrCode, to: "qr-cashtoken" },
      { title: "Referral bonuses", icon: Zap, to: "upi-rewards" },
      { title: "Points redemption in your app", icon: ShoppingBag, to: "reward-store" },
      { title: "Buy gift cards in bulk", icon: Building2, to: "self-serve-portal" },
      { title: "Contests & giveaways", icon: Gift, to: "rewardx" },
    ],
    offerings: [
      {
        slug: "reward-store",
        name: "Launch Your Reward Store",
        short: "A full redemption store inside your app - zero setup cost",
        headline: "Your own reward store, live inside your app. Zero setup cost.",
        desc: "Plug the Redemption Portal into your app or website through SDK or API. Your users redeem points on gift cards of 500+ brands, merchandise, flights, hotels, gold, silver, bill payments and recharges.",
        icon: ShoppingBag,
        poweredBy: "Redemption Portal",
        tag: "Zero setup cost",
        features: [
          { title: "SDK or API", desc: "Drop-in SDK for apps, white-label web store or pure APIs." },
          { title: "Every redemption option", desc: "Gift cards, merchandise up to two- and four-wheelers, travel, gold, silver, bills." },
          { title: "Your brand, your points", desc: "Your colours, your point value, your conversion rules." },
          { title: "Fulfilment handled", desc: "Inventory, delivery, support and reconciliation by us." },
        ],
        who: ["Banks & NBFCs", "Fintech apps", "Loyalty programs", "Any business with points"],
        steps: STEPS_API,
      },
      {
        slug: "rewardx",
        name: "RewardX",
        short: "Recognise teams & customers instantly",
        headline: "Recognise. Reward. Repeat.",
        desc: "Effortless employee and customer recognition - rewards auto-linked to email or phone and delivered instantly by email, SMS or WhatsApp. Upload a list or connect your HRMS, pick from 500+ gift card brands or UPI cash, and rewards go out in seconds with your branding.",
        icon: Gift,
        tag: "Popular",
        features: [
          { title: "Auto-linked rewards", desc: "Rewards attach to email or phone - recipients claim with one tap, no account needed." },
          { title: "Smart redemption", desc: "Split across brands, stack multiple codes or redeem partially. Your rules, our rails." },
          { title: "Instant delivery", desc: "Email, SMS and WhatsApp delivery with real-time tracking." },
          { title: "Milestone journeys", desc: "Birthdays, anniversaries and onboarding - automate the moments managers forget." },
        ],
        who: ["HR teams", "Sales leaders", "Marketing teams", "Customer programs"],
        steps: [
          { title: "Pick a template", desc: "Spot award, festive gift or onboarding kit - start in one click." },
          { title: "Add people", desc: "Upload a sheet or sync your HRMS. Duplicates auto-merge." },
          { title: "Brand & send", desc: "Your logo, your message, your rules. Hit launch." },
          { title: "Track ROI", desc: "Watch delivery, redemption and engagement roll in live." },
        ],
      },
      {
        slug: "upi-rewards",
        name: "UPI Rewards",
        short: "Cash tokens straight to bank accounts",
        headline: "Cash rewards via UPI. Instant. Effortless. Secure.",
        desc: "Generate a secure claim link, send it over SMS or WhatsApp, and the money lands in any bank account in seconds - one link, no app or sign-up, with full audit trails and TDS handling built in.",
        icon: Zap,
        features: [
          { title: "Instant UPI transfers", desc: "Cash rewards in seconds - straight to bank, 24x7 including holidays." },
          { title: "Frictionless redemption", desc: "One link. No app, no sign-up, no passwords." },
          { title: "Trusted & secure", desc: "RBI-compliant rails, device fingerprinting and instant fraud checks." },
          { title: "Bulk token engine", desc: "Generate unique tokens at scale with per-link limits and expiry." },
        ],
        who: ["Consumer campaigns", "Channel incentives", "Referral programs", "Survey rewards"],
        steps: [
          { title: "Create tokens", desc: "Set value, expiry and audience in one screen." },
          { title: "Distribute links", desc: "SMS, email, WhatsApp or QR at events." },
          { title: "Recipients claim", desc: "Tap the link, verify, cash in bank. Done." },
          { title: "Reconcile automatically", desc: "Unclaimed value returns and reports write themselves." },
        ],
      },
      {
        slug: "self-serve-portal",
        name: "Self-Serve B2B Portal",
        short: "Buy gift cards in bulk on your own, any time",
        headline: "Buy gift cards in bulk. No quotes, no waiting.",
        desc: "Corporate buyers sign in, pick brands and values, pay and send - instantly or on a date. GST invoice with every order.",
        icon: Building2,
        tag: "New",
        features: [
          { title: "500+ brands", desc: "Single-brand and multi-brand cards across every category." },
          { title: "Send your way", desc: "Email, SMS, WhatsApp or download codes for your own system." },
          { title: "Schedule", desc: "Birthdays, anniversaries and festive drops set in advance." },
          { title: "One invoice", desc: "GST-compliant invoice and order history for finance." },
        ],
        who: ["HR teams", "Sales & marketing teams", "Agencies", "Procurement"],
        steps: [
          { title: "Sign in", desc: "Create your company account in minutes." },
          { title: "Choose", desc: "Brands, card types, values and quantities." },
          { title: "Pay", desc: "Invoice arrives with the order." },
          { title: "Send", desc: "Deliver now or on any date you pick." },
        ],
      },
      {
        slug: "qr-cashtoken",
        name: "QR Cashtoken",
        short: "Instant cashback through a QR - RBI compliant",
        headline: "Scan a QR. Get cash in the bank. In seconds.",
        desc: "Generate a QR per product or per amount. When it is scanned, the payout goes straight from your bank account to the user's - no app, no wallet, RBI compliant.",
        icon: QrCode,
        poweredBy: "QR Cashtoken",
        tag: "Popular",
        features: [
          { title: "QR per pack or amount", desc: "Print on packs, labels, bag tags or send digitally." },
          { title: "Paid from your account", desc: "Funds move from your own bank account, not a pooled wallet." },
          { title: "Fraud controls", desc: "One-time scans, geo checks and per-user limits." },
          { title: "Live dashboard", desc: "Track scans, payouts and region-wise performance." },
        ],
        who: ["Agri inputs & cattle feed", "FMCG", "Building materials", "Consumer campaigns"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "siripay-reward-card",
        name: "SiriPay Reward+ Card",
        short: "Loadable card to buy gift cards of 500+ brands",
        headline: "One card. Load it, gift it, spend it on 500+ brands.",
        desc: "A loadable reward card that recipients use on SiriPay to buy gift cards of their choice at a discount. Perfect when you want to give choice, not a single brand.",
        icon: CreditCard,
        poweredBy: "SiriPay",
        features: [
          { title: "Choice for recipients", desc: "They pick the brand, you control the budget." },
          { title: "Load from bank", desc: "Top up from a bank account whenever you need." },
          { title: "Discounted buying", desc: "Recipients get more value on gift cards." },
          { title: "Digital first", desc: "Issued and tracked online, no plastic needed." },
        ],
        who: ["Employers", "Channel programs", "Consumers"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "card-issuance",
        name: "Card Issuance",
        short: "Gift and closed-loop cards on partner PPI licences",
        headline: "Issue branded cards for gifting, expenses and engagement.",
        desc: "Brand gift cards and closed-loop cards issued on partner PPI licences - for expense management, employee engagement, gift card distribution and wallet use cases.",
        icon: Layers,
        features: [
          { title: "Branded cards", desc: "Your brand on gift and closed-loop cards." },
          { title: "Partner PPI licences", desc: "Issued through regulated partners." },
          { title: "Expense & benefits", desc: "Use for allowances, incentives and reimbursements." },
          { title: "Built to your case", desc: "Program design shaped around your use case." },
        ],
        who: ["Enterprises", "Fintechs", "Gift card distributors"],
        steps: STEPS_BUILD,
      },
    ],
  },

  /* ============================ 09 GIFTING ============================ */
  {
    slug: "gifting",
    short: "Gifting",
    group: "Loyalty & Rewards",
    index: "03",
    name: "Corporate Gifting",
    job: "Send gifts",
    eyebrow: "Corporate & festive gifting",
    headline: "Gifts people keep, delivered across India.",
    desc: "Festive hampers, client gifts, onboarding kits and multi-brand gift cards - curated, branded and delivered, with one invoice.",
    icon: Sparkles,
    tone: "honey",
    chips: ["Diwali", "New Year", "Onboarding kits", "Client gifts", "SuperGift"],
    useCases: [
      { title: "Diwali & festive gifting", icon: Sparkles, to: "festive-gifting" },
      { title: "Client gifts", icon: Gift, to: "corporate-gifting" },
      { title: "Dealer & channel bumper prizes", icon: Bike, to: "vehicle-rewards" },
      { title: "Let them choose the brand", icon: CreditCard, to: "supergift" },
      { title: "Onboarding kits", icon: Package, to: "corporate-gifting" },
    ],
    offerings: [
      {
        slug: "corporate-gifting",
        name: "Corporate Gifting",
        short: "Client, partner and employee gifts, branded",
        headline: "Corporate gifts that feel personal, at scale.",
        desc: "Curated and branded gifts for clients, partners and employees - sourced, packed and delivered to every address.",
        icon: Gift,
        features: [
          { title: "Curated catalogue", desc: "Tech, wellness, gourmet, lifestyle and more." },
          { title: "Branding", desc: "Your logo on product and packaging." },
          { title: "Address-level delivery", desc: "We ship to each recipient." },
          { title: "One invoice", desc: "GST invoice for the whole order." },
        ],
        who: ["HR", "Sales & account teams", "Leadership offices"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "festive-gifting",
        name: "Festive Gifting",
        short: "Diwali, New Year and festival hampers",
        headline: "Festive hampers, sorted months in advance.",
        desc: "Diwali sweets and dry fruits, New Year kits and festival hampers - planned with you and delivered on time.",
        icon: HandCoins,
        features: [
          { title: "Hamper design", desc: "Within your budget per box." },
          { title: "Sampling", desc: "See and approve before bulk orders." },
          { title: "Timely delivery", desc: "Planned around festival dates." },
          { title: "Mix with gift cards", desc: "Add a gift card to every hamper." },
        ],
        who: ["Enterprises", "Dealers & distributors", "Clients"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "supergift",
        name: "SuperGift Card",
        short: "One multi-brand card, many brands to choose",
        headline: "One card. Every brand they love.",
        desc: "A multi-brand gift card your recipients spend across top brands - digital or physical, personalised with your branding.",
        icon: Gift,
        features: [
          { title: "Choice-led", desc: "Recipients pick the brand." },
          { title: "Digital or physical", desc: "Instant e-cards or premium physical cards." },
          { title: "Personalised", desc: "Your logo and message on it." },
          { title: "Bulk orders", desc: "Thousands delivered in minutes." },
        ],
        who: ["Employers", "Channel programs", "Event & contest winners"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "vehicle-rewards",
        name: "Bikes, Cars & Big Rewards",
        short: "Two- and four-wheelers for top performers",
        headline: "Bumper rewards that get your channel talking.",
        desc: "Two-wheelers, four-wheelers and big-ticket electronics for contests, bumper schemes and annual awards - sourced and delivered by us.",
        icon: Bike,
        features: [
          { title: "Top brands", desc: "Popular two- and four-wheeler models." },
          { title: "Registration help", desc: "Paperwork coordinated with dealers." },
          { title: "Event handover", desc: "Delivered for your award event." },
          { title: "Mix the pool", desc: "Combine with gold, travel and gift cards." },
        ],
        who: ["Dealer contests", "Sales incentives", "Annual meets"],
        steps: STEPS_PLATFORM,
      },
    ],
  },
  /* ============================ 03 PAYMENTS ============================ */
  {
    slug: "payments",
    short: "Payments",
    group: "Payments & APIs",
    index: "04",
    name: "Payments",
    job: "Move money",
    eyebrow: "Payouts, pay-ins & BBPS",
    headline: "Pay out, collect and pay bills - from your own account.",
    desc: "Bulk payouts on Connected Banking, a payment gateway to collect, and bill payments and recharges for your users. Budgetree is a TSP integrated with multiple banking partners.",
    icon: Wallet,
    tone: "jade",
    chips: ["Payouts", "UPI", "IMPS / NEFT", "Payment gateway", "BBPS", "Recharge"],
    useCases: [
      { title: "Vendor & partner payouts", icon: Banknote, to: "payouts" },
      { title: "Salary & incentives", icon: Wallet, to: "payouts" },
      { title: "Cashback disbursal", icon: Coins, to: "payouts" },
      { title: "Collect payments online", icon: Landmark, to: "payment-gateway" },
      { title: "Bills inside your app", icon: Receipt, to: "bill-payments" },
      { title: "Mobile & DTH recharge", icon: Smartphone, to: "recharge" },
    ],
    offerings: [
      {
        slug: "payouts",
        name: "Payouts",
        short: "Bulk vendor, partner, salary and cashback payouts",
        headline: "Bulk payouts from your own current account.",
        desc: "Pay vendors, partners, employees and customers daily or weekly through Connected Banking with RBL Bank, slice and other partners. No pooled wallet - money moves from your own account.",
        icon: Banknote,
        poweredBy: "Payouts",
        tag: "Popular",
        features: [
          { title: "Connected Banking", desc: "Runs on your own current account with partner banks." },
          { title: "Maker-checker", desc: "Approvals, per-client limits and burst auto-hold." },
          { title: "Signed API requests", desc: "Key rotation and signed calls on every request." },
          { title: "Auto-reconciliation", desc: "Every payout matched and reported automatically." },
        ],
        who: ["Loyalty & cashback programs", "Marketplaces", "Lenders", "Payroll & vendor teams"],
        steps: [
          { title: "Account setup", desc: "Link your current account - we help open one if needed." },
          { title: "Configure controls", desc: "Approvers, limits and beneficiary rules." },
          { title: "Pay via API or bulk file", desc: "IMPS, NEFT, RTGS and UPI." },
          { title: "Reconcile", desc: "Status webhooks and daily statements." },
        ],
      },
      {
        slug: "payment-gateway",
        name: "Payment Gateway",
        short: "Collect via UPI, cards, net banking and wallets",
        headline: "Collect payments online, the way your customers pay.",
        desc: "Accept UPI, cards, net banking and wallets on your website or app through our partner gateways - with one integration and one settlement view.",
        icon: Landmark,
        features: [
          { title: "All popular methods", desc: "UPI, cards, net banking and wallets." },
          { title: "Payment links & QR", desc: "Collect without a website." },
          { title: "Settlement reports", desc: "Clear settlement and refund tracking." },
          { title: "Pairs with payouts", desc: "Collect in and pay out on the same stack." },
        ],
        who: ["D2C brands", "Service businesses", "Platforms & marketplaces"],
        steps: STEPS_API,
      },
      {
        slug: "bill-payments",
        name: "Bill Payments",
        short: "Electricity, gas, water, FASTag, insurance and more",
        headline: "Bill payments inside your app, across categories.",
        desc: "Let your users pay electricity, gas, water, broadband, FASTag, insurance, loan EMIs and more - and earn rewards while they do.",
        icon: Receipt,
        features: [
          { title: "Wide category coverage", desc: "Utilities, FASTag, insurance, EMIs and more." },
          { title: "Bill fetch", desc: "Users see the due amount before paying." },
          { title: "Reward on payment", desc: "Attach cashback or points to every bill." },
          { title: "API or white-label", desc: "Use our screens or build your own." },
        ],
        who: ["Fintech & wallet apps", "Banks", "Retail assisted-commerce networks"],
        steps: STEPS_API,
      },
      {
        slug: "recharge",
        name: "Recharge",
        short: "Mobile, DTH and data card recharges",
        headline: "Mobile and DTH recharges with live plans.",
        desc: "Prepaid mobile, DTH and data card recharges across operators with plan fetch - a high-frequency feature that keeps users coming back.",
        icon: Smartphone,
        features: [
          { title: "All operators", desc: "Major mobile and DTH operators covered." },
          { title: "Plan browser", desc: "Show live plans and offers." },
          { title: "Instant status", desc: "Real-time success and refund handling." },
          { title: "Earn rewards", desc: "Add points or cashback per recharge." },
        ],
        who: ["Fintech apps", "Retailer networks", "Loyalty programs"],
        steps: STEPS_API,
      },
    ],
  },

  /* ============================ 04 APIs ============================ */
  {
    slug: "apis",
    short: "APIs",
    group: "Payments & APIs",
    index: "05",
    name: "APIs & Integrations",
    job: "Integrate APIs",
    eyebrow: "Plug-and-play APIs",
    headline: "Ready-built APIs for everything you want to offer.",
    desc: "Gift cards, travel, gold and silver, merchandise, bills and verification - production-grade APIs with sandbox, webhooks and an integration desk.",
    icon: Braces,
    tone: "azure",
    chips: ["REST", "Webhooks", "Sandbox", "SDKs", "Signed requests"],
    useCases: [
      { title: "Gift cards in your app", icon: Gift, to: "gift-card-api" },
      { title: "Travel bookings on points", icon: Plane, to: "travel-api" },
      { title: "Digital gold savings", icon: Coins, to: "gold-silver-api" },
      { title: "KYC & bank account checks", icon: Fingerprint, to: "verification-apis" },
      { title: "BBPS bills & recharge", icon: Receipt, to: "bbps-api" },
      { title: "Merchandise catalogue", icon: Package, to: "merchandise-api" },
    ],
    offerings: [
      {
        slug: "gift-card-api",
        name: "Gift Card API",
        short: "500+ brands' gift cards via one API",
        headline: "500+ gift card brands. One API.",
        desc: "Catalogue, pricing, ordering and instant code delivery for 500+ brands across fashion, food, travel, electronics and more.",
        icon: Gift,
        tag: "SDK + API",
        features: [
          { title: "Live catalogue", desc: "Brands, denominations and terms always in sync." },
          { title: "Instant fulfilment", desc: "Codes delivered in real time." },
          { title: "Wallet balance", desc: "Prepaid balance with low-balance alerts." },
          { title: "Order webhooks", desc: "Status callbacks for every order." },
        ],
        who: ["Loyalty platforms", "Fintechs", "HR tech", "Marketplaces"],
        steps: STEPS_API,
      },
      {
        slug: "travel-api",
        name: "Travel API",
        short: "Flights, buses, trains, hotels, holidays & experiences",
        headline: "Every kind of travel, bookable inside your product.",
        desc: "One travel stack with separate APIs for flights, buses, trains, hotels, holiday packages and experiences - search, price, book and cancel, with points, money or both.",
        icon: Plane,
        tag: "SDK + API",
        features: [
          { title: "Flights", desc: "Domestic and international search, fare rules, booking and cancellation." },
          { title: "Buses & trains", desc: "Routes, seat maps, availability and instant tickets." },
          { title: "Hotels & holidays", desc: "Hotel rooms and ready holiday packages with confirmations." },
          { title: "Experiences", desc: "Activities, tours and attractions as rewards or add-ons." },
        ],
        who: ["Loyalty programs", "Banks & card issuers", "Corporate travel", "Super-apps & fintechs"],
        steps: STEPS_API,
      },
      {
        slug: "gold-silver-api",
        name: "Digital Gold & Silver API",
        short: "Buy, sell and gift 24K gold and silver",
        headline: "Digital gold and silver, from one rupee.",
        desc: "Let users buy, sell, gift and redeem points into digital gold and silver with live prices.",
        icon: Coins,
        features: [
          { title: "Live rates", desc: "Buy and sell prices updated through the day." },
          { title: "Small tickets", desc: "Micro-purchases that suit rewards." },
          { title: "Gifting", desc: "Gift gold or silver to anyone." },
          { title: "Points to gold", desc: "Convert reward points into metal." },
        ],
        who: ["Fintech apps", "Loyalty programs", "Employers"],
        steps: STEPS_API,
      },
      {
        slug: "merchandise-api",
        name: "Merchandise API",
        short: "Electronics to two- and four-wheelers, delivered",
        headline: "A full merchandise catalogue with delivery handled.",
        desc: "Kitchenware, home, electronics, tech, and even two-wheelers and four-wheelers - with ordering, delivery and tracking managed by us.",
        icon: Package,
        features: [
          { title: "Deep catalogue", desc: "Thousands of products across categories." },
          { title: "Pan-India delivery", desc: "Shipping and tracking handled end to end." },
          { title: "Vehicles", desc: "Two- and four-wheelers for top-tier rewards." },
          { title: "Order status", desc: "Webhooks from order to doorstep." },
        ],
        who: ["Channel loyalty", "Contest & lucky draws", "Employee rewards"],
        steps: STEPS_API,
      },
      {
        slug: "bbps-api",
        name: "Bill Payment & Recharge API",
        short: "BBPS bills, recharges and FASTag in one API",
        headline: "Bills and recharges as an API.",
        desc: "Add bill payments, FASTag and recharges to your app with a single integration and real-time status.",
        icon: Receipt,
        features: [
          { title: "Bill fetch & pay", desc: "One flow across categories." },
          { title: "Recharge & DTH", desc: "Operator plans and instant status." },
          { title: "Refunds", desc: "Automatic handling of failures." },
          { title: "Commission reports", desc: "Clear reporting per transaction." },
        ],
        who: ["Fintechs", "Retail networks", "Banks"],
        steps: STEPS_API,
      },
      {
        slug: "verification-apis",
        name: "Verification APIs",
        short: "Aadhaar, PAN, GST, bank account and employee checks",
        headline: "Know who you are paying, before you pay.",
        desc: "Aadhaar authentication, PAN, GST, penny drop and pennyless bank account verification, and employee verification - offered per your business case.",
        icon: Fingerprint,
        features: [
          { title: "Identity", desc: "Aadhaar authentication and PAN checks." },
          { title: "Business", desc: "GST verification for dealers and vendors." },
          { title: "Bank account", desc: "Penny drop and pennyless verification." },
          { title: "Employee", desc: "Employment verification checks." },
        ],
        who: ["Loyalty onboarding", "Payout programs", "Lenders", "HR"],
        steps: STEPS_API,
      },
    ],
  },

  /* ============================ SALES & DISTRIBUTION ============================ */
  {
    slug: "sales-distribution",
    short: "Sales",
    group: "Business Software",
    index: "06",
    name: "Sales & Distribution",
    job: "Run your field sales",
    eyebrow: "Field force, targets, schemes & pricing",
    headline: "Plan, visit, sell and hit targets - in the field and online.",
    desc: "Field sales, CRM, targets, trade schemes, pricing and incentives - connected modules that sync with your loyalty programs and payouts.",
    icon: Workflow,
    tone: "azure",
    chips: ["SFA", "FSA", "CRM", "Targets", "Schemes", "Pricing", "Incentives"],
    useCases: [
      { title: "Beat planning & visits", icon: Users, to: "sales-force-automation" },
      { title: "Track your field team", icon: Users, to: "fsa" },
      { title: "Leads & pipeline", icon: Contact, to: "crm" },
      { title: "Monthly sales targets", icon: Award, to: "target-management" },
      { title: "Trade schemes & offers", icon: Gift, to: "scheme-and-offers" },
      { title: "Price lists by channel", icon: STags, to: "pricing-management" },
      { title: "Sales incentives", icon: Coins, to: "incentive-management" },
    ],
    offerings: [
      ...SUITE_OFFERINGS.filter((o) => o.slug === "sales-force-automation"),
      {
        slug: "fsa",
        name: "Field Sales Assistant (FSA)",
        short: "Beat plans, visits, orders and attendance",
        headline: "Know what your field team did today, every day.",
        desc: "Beat plans, geo-tagged visits, order booking, collections and attendance - with incentives linked to the loyalty engine.",
        icon: Users,
        features: [
          { title: "Beat planning", desc: "Routes and outlets assigned automatically." },
          { title: "Geo-tagged visits", desc: "Check-ins with photos and location." },
          { title: "Order booking", desc: "Orders straight into your distributor system." },
          { title: "Incentives", desc: "Targets and rewards visible to every rep." },
        ],
        who: ["FMCG", "Pharma", "Building materials"],
        steps: STEPS_BUILD,
      },
      {
        slug: "crm",
        name: "CRM",
        short: "Leads, accounts and pipeline in one place",
        headline: "A CRM shaped around how you actually sell.",
        desc: "Leads, accounts, follow-ups and pipeline with WhatsApp and email touchpoints - customised to your sales process.",
        icon: Contact,
        features: [
          { title: "Lead capture", desc: "Website, ads and walk-ins in one inbox." },
          { title: "Pipeline", desc: "Stages, owners and reminders." },
          { title: "Communication", desc: "Email and WhatsApp templates." },
          { title: "Reports", desc: "Conversion and team performance." },
        ],
        who: ["B2B sales teams", "Dealers & distributors", "Service businesses"],
        steps: STEPS_BUILD,
      },
      ...SUITE_OFFERINGS.filter((o) =>
        ["target-management", "scheme-and-offers", "pricing-management", "incentive-management"].includes(o.slug)
      ),
    ],
  },

  /* ============================ SUPPLY CHAIN & ERP ============================ */
  {
    slug: "supply-chain",
    short: "Supply chain",
    group: "Business Software",
    index: "07",
    name: "Supply Chain & ERP",
    job: "Run operations",
    eyebrow: "Warehouse, orders, inventory & ERP",
    headline: "Know what you have, where it is, and move it faster.",
    desc: "Warehouse, orders, inventory, product data and ERP - one connected back office, synced with your sales and channel programs.",
    icon: Boxes,
    tone: "jade",
    chips: ["WMS", "OMS", "Inventory", "PIM", "ERP"],
    useCases: [
      { title: "Run your warehouse", icon: Boxes, to: "warehouse-management" },
      { title: "Orders to delivery", icon: ClipboardList, to: "order-management" },
      { title: "Stock across locations", icon: Package, to: "inventory-management" },
      { title: "Clean product catalogue", icon: Layers, to: "product-information-management" },
      { title: "Purchase to finance in one system", icon: Briefcase, to: "erp" },
    ],
    offerings: [
      ...SUITE_OFFERINGS.filter((o) =>
        ["warehouse-management", "order-management", "inventory-management", "product-information-management"].includes(o.slug)
      ),
      {
        slug: "erp",
        name: "ERP",
        short: "Purchase, sales, finance and stock connected",
        headline: "One system for purchase, sales, stock and finance.",
        desc: "A modular ERP built to your workflows - start with the modules you need and add more as you grow.",
        icon: Briefcase,
        features: [
          { title: "Modular", desc: "Pick purchase, sales, inventory, accounts and more." },
          { title: "GST ready", desc: "Invoices and returns-friendly data." },
          { title: "Approvals", desc: "Role-based workflows and audit trails." },
          { title: "Integrations", desc: "Connect loyalty, payouts and banks." },
        ],
        who: ["Manufacturers", "Traders", "Distributors"],
        steps: STEPS_BUILD,
      },
    ],
  },

  /* ============================ 08 HR ============================ */
  {
    slug: "hr",
    short: "HRMS",
    group: "Business Software",
    index: "08",
    name: "HR & People",
    job: "Engage employees",
    eyebrow: "HRMS & employee rewards",
    headline: "Employees who feel seen, rewarded and paid on time.",
    desc: "HRMS with attendance, leave, payroll and special days - plus incentives and rewards that employees redeem on everything the Redemption Portal offers.",
    icon: Users,
    tone: "grape",
    chips: ["HRMS", "Payroll", "Recognition", "Incentives", "Benefits"],
    useCases: [
      { title: "Birthdays & anniversaries", icon: CalendarCheck, to: "hrms" },
      { title: "Spot awards & recognition", icon: Award, to: "employee-rewards" },
      { title: "Salary disbursal", icon: PiggyBank, to: "payroll" },
      { title: "Attendance & leave", icon: Users, to: "hrms" },
    ],
    offerings: [
      {
        slug: "hrms",
        name: "HRMS - Employee Engagement",
        short: "Attendance, leave, special days and engagement",
        headline: "An HRMS your employees actually open.",
        desc: "HR notifications, birthdays and anniversaries, leave and attendance, wellbeing and benefits - with incentives redeemed on the Redemption Portal.",
        icon: CalendarCheck,
        poweredBy: "HRMS",
        tag: "Popular",
        features: [
          { title: "Core HR", desc: "Attendance, leave and employee records." },
          { title: "Special days", desc: "Birthdays and anniversaries celebrated automatically." },
          { title: "Wellbeing & benefits", desc: "Programs and perks in one place." },
          { title: "Tax-saving tool", desc: "Help employees plan their tax-saving." },
        ],
        who: ["SMEs", "Enterprises", "Distributed teams"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "employee-rewards",
        name: "Employee Rewards",
        short: "Recognition, spot awards and milestones",
        headline: "Recognition that lands the same day.",
        desc: "Spot awards, peer recognition, milestones and festive gifts - redeemable on gift cards, merchandise, travel and more.",
        icon: Award,
        features: [
          { title: "Spot awards", desc: "Managers reward in one click." },
          { title: "Peer recognition", desc: "A wall of thanks across teams." },
          { title: "Milestones", desc: "Work anniversaries and achievements." },
          { title: "Budget control", desc: "Per-team budgets and approvals." },
        ],
        who: ["HR teams", "People managers", "Sales leaders"],
        steps: STEPS_PLATFORM,
      },
      {
        slug: "payroll",
        name: "Payroll",
        short: "Salaries computed and disbursed",
        headline: "Payroll and salary payouts in one flow.",
        desc: "Compute salaries with attendance and leave, then disburse through Payouts from your own current account.",
        icon: PiggyBank,
        features: [
          { title: "Salary structures", desc: "Components and deductions your way." },
          { title: "Attendance linked", desc: "Leave and attendance flow straight in." },
          { title: "Disbursement", desc: "Pay salaries via Payouts." },
          { title: "Payslips", desc: "Employees get payslips in the app." },
        ],
        who: ["SMEs", "Growing companies"],
        steps: STEPS_PLATFORM,
      },
    ],
  },

  /* ============================ 05 DEVELOPMENT ============================ */
  {
    slug: "development",
    short: "Custom Apps",
    group: "Build",
    index: "09",
    name: "Custom Development",
    job: "Launch your app",
    eyebrow: "Fintech & custom development",
    headline: "Launch your own fintech app - on rails that already work.",
    desc: "Our in-house team builds payments apps, super-apps and custom software for you, on integrations that are mostly ready-built. You run the service, we are your technology partner.",
    icon: Rocket,
    tone: "honey",
    chips: ["Fintech apps", "Super-apps", "Web portals", "Hosting in India", "VAPT"],
    useCases: [
      { title: "Launch a payments app", icon: Smartphone, to: "fintech-app" },
      { title: "Retailer assisted-commerce app", icon: Store, to: "fintech-app" },
      { title: "Customer & partner apps", icon: AppWindow, to: "custom-app" },
      { title: "Internal tools & automation", icon: Code2, to: "custom-software" },
    ],
    offerings: [
      {
        slug: "fintech-app",
        name: "Launch Your Fintech App",
        short: "Bills, recharge, money transfer, travel, gift cards",
        headline: "Your own payments app - bills, recharge, transfers, travel.",
        desc: "Bill payments, recharges, money transfer, travel, hotels, wallet-to-wallet and merchant transfers, settlement, reconciliation, gift cards and merchandise - built under your brand.",
        icon: Smartphone,
        tag: "Popular",
        features: [
          { title: "Ready integrations", desc: "Most services plug in from day one." },
          { title: "Android, iOS & web", desc: "One team, all platforms." },
          { title: "Settlement & recon", desc: "Back-office for finance and ops." },
          { title: "Launch support", desc: "Indian cloud hosting, VAPT and certifications if you need them." },
        ],
        who: ["Fintech founders", "Distribution networks", "Banks & co-operatives"],
        steps: STEPS_BUILD,
      },
      {
        slug: "custom-app",
        name: "Custom Mobile & Web Apps",
        short: "Apps built to your scope, by our in-house team",
        headline: "Mobile and web apps, built to your exact scope.",
        desc: "From customer apps to partner portals - designed, built and maintained by our in-house team.",
        icon: AppWindow,
        features: [
          { title: "Product design", desc: "Research, UX and clickable prototypes." },
          { title: "Engineering", desc: "Modern stacks, clean code, documented." },
          { title: "Integrations", desc: "Payments, rewards and verification built in." },
          { title: "Maintenance", desc: "Updates, monitoring and support plans." },
        ],
        who: ["Enterprises", "Startups", "Industry associations"],
        steps: STEPS_BUILD,
      },
      {
        slug: "custom-software",
        name: "Custom Software",
        short: "Any business software to your requirement",
        headline: "If your business needs it, we can build it.",
        desc: "Beyond our ready products, we build any custom software to your scope - internal tools, dashboards, automation and integrations.",
        icon: Code2,
        features: [
          { title: "Discovery", desc: "We understand the process before writing code." },
          { title: "Agile delivery", desc: "Working software every sprint." },
          { title: "Your IP", desc: "Code and data handed over as agreed." },
          { title: "Scale-ready", desc: "Built to grow with your users." },
        ],
        who: ["Manufacturers", "Distributors", "Service companies"],
        steps: STEPS_BUILD,
      },
    ],
  },

];

export const ALL_OFFERINGS = CATEGORIES.flatMap((c) =>
  c.offerings.map((o) => ({ ...o, category: c }))
);

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const getOffering = (cat: string, slug: string) => {
  const c = getCategory(cat);
  const o = c?.offerings.find((x) => x.slug === slug);
  return c && o ? { category: c, offering: o } : undefined;
};

export const offeringHref = (cat: string, slug: string) => `/platform/${cat}/${slug}`;

/* Industries - linked to the existing /solutions page anchors */
export const INDUSTRIES: Array<{ name: string; icon: LucideIcon; desc: string }> = [
  { name: "BFSI & Fintech", icon: Landmark, desc: "Reward stores, payouts and bill payments inside your app." },
  { name: "FMCG & FMCD", icon: Package, desc: "Channel loyalty, QR cashback and field sales." },
  { name: "Building Materials", icon: Factory, desc: "Influencer loyalty for contractors, painters and plumbers." },
  { name: "Auto & Mobility", icon: Bike, desc: "Mechanic and dealer loyalty, EV app rewards." },
  { name: "Agri & Cattle Feed", icon: Sparkles, desc: "QR bag tags with instant UPI cashback." },
  { name: "Enterprises & HR", icon: Building2, desc: "HRMS, employee rewards and corporate gifting." },
];

/* Confirmed company figures - keep in sync with the sales team */
export const COMPANY_STATS = [
  { value: 250, suffix: "+", label: "Enterprises served", word: "Trust" },
  { value: 10, suffix: "M+", label: "Rewards delivered", word: "Scale" },
  { value: 500, suffix: "+", label: "Gift card brands", word: "Choice" },
  { value: 2019, suffix: "", label: "Building since", word: "Experience", plain: true },
];

