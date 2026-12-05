import {
  Building2,
  Car,
  Factory,
  Fuel,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  Laptop,
  Package,
  Plane,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sprout,
  Tv,
  type LucideIcon,
} from "lucide-react";
import { CATEGORIES } from "./portfolio";

/* ------------------------------------------------------------------
   Industry solutions.
   Every industry can run every Budgetree product - these are the plays
   that matter most in each, mapped to the product that delivers them.
   Copy describes what the products do (from Budgetree's own product
   portfolio); no client names or performance figures are claimed.
------------------------------------------------------------------- */

export type Play = {
  /** product slug from CATEGORIES */
  product: string;
  title: string;
  desc: string;
};

export type Industry = {
  slug: string;
  name: string;
  short: string;
  group: "Financial services" | "Consumer & retail" | "Manufacturing & channel" | "Services & enterprise";
  icon: LucideIcon;
  tone: string;
  headline: string;
  intro: string;
  /** who the programme reaches */
  audiences: string[];
  challenges: Array<{ title: string; desc: string }>;
  plays: Play[];
  /** ?tab= id used by the old budgetree.in solutions page */
  legacy?: string;
};

export const INDUSTRY_GROUPS: Industry["group"][] = [
  "Financial services",
  "Consumer & retail",
  "Manufacturing & channel",
  "Services & enterprise",
];

export const INDUSTRIES_FULL: Industry[] = [
  /* ---------------- Financial services ---------------- */
  {
    slug: "banks-nbfcs",
    name: "Banks & NBFCs",
    short: "Card rewards, loan-partner payouts and in-app redemption",
    group: "Financial services",
    icon: Landmark,
    tone: "electric",
    legacy: "bfsi",
    headline: "Reward every account, card and partner - inside your own app.",
    intro:
      "Banks and NBFCs use Budgetree to run card and account rewards, pay DSA and loan-partner commissions, verify customers and partners, and give customers a full redemption store without building one.",
    audiences: ["Card holders", "Account holders", "DSAs & loan partners", "Branch & sales staff"],
    challenges: [
      { title: "Points nobody spends", desc: "Reward points sit unused because the catalogue is thin or hard to reach." },
      { title: "Partner commissions", desc: "Paying thousands of DSAs and channel partners accurately and on time." },
      { title: "Compliance on every rupee", desc: "Payouts and onboarding must be verified, limited and fully logged." },
    ],
    plays: [
      { product: "reward-store", title: "Rewards store inside your banking app", desc: "Card and account points redeem on gift cards, flights, hotels, gold and bills - in your brand, through SDK or API." },
      { product: "customer-loyalty", title: "Card and account loyalty", desc: "Points on spends, milestones and product usage, with tiers that move customers to higher-value products." },
      { product: "payouts", title: "DSA and loan-partner commissions", desc: "Bulk commission payouts from your own bank account with maker-checker approval and auto-reconciliation." },
      { product: "verification-apis", title: "Customer and partner onboarding", desc: "PAN, GST and bank account checks, including penny drop and pennyless, during onboarding." },
      { product: "upi-rewards", title: "Cashback on digital adoption", desc: "Instant UPI cashback for activating net banking, first UPI payment or auto-debit set-up." },
      { product: "bill-payments", title: "Bills paid with points", desc: "Electricity, mobile, DTH, broadband and credit card bills paid with reward points plus any payment method." },
      { product: "card-issuance", title: "Co-branded reward and gift cards", desc: "Branded closed-loop cards for incentives and gifting on partner PPI licences." },
      { product: "employee-rewards", title: "Branch and sales staff recognition", desc: "Spot awards and target-linked rewards for branch teams, redeemable across the full catalogue." },
    ],
  },
  {
    slug: "fintech-upi",
    name: "Fintech & UPI apps",
    short: "Cashback, referrals and a full reward store in-app",
    group: "Financial services",
    icon: Smartphone,
    tone: "cyan",
    headline: "Give your users more reasons to open your app every day.",
    intro:
      "Wallets, UPI apps, lending and investment apps use Budgetree for cashback, referral rewards, an in-app store and bill payments - or have Budgetree build the payments app itself.",
    audiences: ["App users", "Merchants", "Referral partners", "Agents"],
    challenges: [
      { title: "Daily engagement", desc: "Users install, transact once and drift to a competitor." },
      { title: "Costly referrals", desc: "Referral and cashback budgets leak without verification." },
      { title: "Long build cycles", desc: "Building a reward store or bill-pay stack in-house takes months." },
    ],
    plays: [
      { product: "upi-rewards", title: "Referral and first-transaction cashback", desc: "Cashback to any UPI ID the moment a referral or first transaction is verified." },
      { product: "reward-store", title: "Reward store via SDK", desc: "A complete store opens inside your app in your logo and colours - members never leave the app." },
      { product: "gift-card-api", title: "Gift cards in your app", desc: "500+ brand gift cards with instant delivery, sold or redeemed inside your own screens." },
      { product: "bill-payments", title: "Bills and recharges", desc: "Electricity, water, gas, broadband, DTH, insurance and credit card bills in one flow." },
      { product: "travel-api", title: "Travel in your app", desc: "Flights, buses, trains, hotels, holidays and experiences through one integration." },
      { product: "gold-silver-api", title: "Digital gold and silver", desc: "24K gold and 999 silver from small amounts - buy, SIP, sell back or get coins." },
      { product: "verification-apis", title: "KYC in onboarding", desc: "PAN, Aadhaar, GST and bank account checks inside your sign-up flow." },
      { product: "fintech-app", title: "Launch your own payments app", desc: "Budgetree's in-house team builds your branded payments app - you run the service, we are your technology partner." },
    ],
  },
  {
    slug: "insurance",
    name: "Insurance",
    short: "Agent incentives, renewal rewards and claim payouts",
    group: "Financial services",
    icon: ShieldCheck,
    tone: "violet",
    headline: "Motivate agents, retain policyholders, pay claims faster.",
    intro:
      "Insurers and brokers use Budgetree to run agent and POSP contests, reward on-time renewals and healthy habits, and move claim and commission money safely.",
    audiences: ["Agents & POSPs", "Policyholders", "Brokers", "Sales teams"],
    challenges: [
      { title: "Agent activation", desc: "A large agent base where only a few sell consistently." },
      { title: "Renewal drop-off", desc: "Policies lapse when customers see no value between claims." },
      { title: "Payout risk", desc: "Commission and claim payouts need verified beneficiaries and limits." },
    ],
    plays: [
      { product: "target-management", title: "Agent targets and contests", desc: "Monthly targets, leaderboards and contest slabs for agents and POSPs." },
      { product: "incentive-management", title: "Agent incentive payouts", desc: "Slab and contest incentives calculated automatically and paid out." },
      { product: "holiday-packages-api", title: "Incentive trips for top agents", desc: "Holiday packages as the big reward for contest winners." },
      { product: "customer-loyalty", title: "Renewal and wellness rewards", desc: "Points for on-time renewals, health check-ups and app activity." },
      { product: "payouts", title: "Commission and claim payouts", desc: "Bulk payouts over UPI, IMPS or NEFT with beneficiary verification and audit trail." },
      { product: "verification-apis", title: "Agent onboarding", desc: "PAN and bank account verification before an agent goes live." },
      { product: "rewardx", title: "Policyholder delight", desc: "Instant reward links by email, SMS or WhatsApp on policy anniversaries." },
    ],
  },

  /* ---------------- Consumer & retail ---------------- */
  {
    slug: "fmcg",
    name: "FMCG & FMCD",
    short: "Retailer schemes, QR cashback and field sales",
    group: "Consumer & retail",
    icon: Package,
    tone: "acc",
    legacy: "consumer",
    headline: "Win the shelf, the salesman and the shopper - on one platform.",
    intro:
      "FMCG and FMCD brands use Budgetree to run distributor and retailer schemes, put cashback QR codes on packs, manage the field force and pay incentives the same day.",
    audiences: ["Distributors", "Retailers", "Salesmen", "Consumers"],
    challenges: [
      { title: "Scheme leakage", desc: "Trade schemes are hard to track and easy to misuse." },
      { title: "Invisible retailers", desc: "Brands rarely know who their retailers are or what they sell." },
      { title: "Slow settlement", desc: "Incentives reach retailers weeks after the sale." },
    ],
    plays: [
      { product: "qr-cashtoken", title: "Cashback QR on every pack", desc: "Consumers or retailers scan the pack and cash reaches their UPI or bank account in seconds." },
      { product: "retailer-loyalty", title: "Retailer scan-and-earn", desc: "Retailers earn points for every purchase they scan or invoice they upload." },
      { product: "channel-loyalty", title: "Distributor and retailer schemes", desc: "Targets, slabs and offers across the whole channel in one programme." },
      { product: "sales-force-automation", title: "Field force on one app", desc: "Beat plans, GPS and live-selfie attendance, orders and daily targets." },
      { product: "scheme-and-offers", title: "Trade scheme engine", desc: "Configure, launch and track trade schemes by region, channel and SKU." },
      { product: "payouts", title: "Same-day incentive settlement", desc: "Retailer and salesman incentives paid in bulk from your own bank account." },
      { product: "order-management", title: "Distributor ordering", desc: "Orders from distributors and retailers captured, tracked and fulfilled." },
      { product: "festive-gifting", title: "Festive gifting for the channel", desc: "Diwali and New Year hampers for top distributors and retailers." },
    ],
  },
  {
    slug: "retail-d2c",
    name: "Retail, D2C & E-commerce",
    short: "Customer loyalty, redemption and gift cards",
    group: "Consumer & retail",
    icon: ShoppingBag,
    tone: "grape",
    legacy: "retail",
    headline: "Turn one-time buyers into regulars - online and in store.",
    intro:
      "Retail chains, D2C brands and marketplaces use Budgetree for points and tiers, a branded redemption store, gift cards and instant cashback.",
    audiences: ["Shoppers", "Members", "Store staff", "Affiliates"],
    challenges: [
      { title: "Points nobody spends", desc: "A points balance with nothing worth redeeming drives no repeat visit." },
      { title: "Online and offline split", desc: "Earn and burn rarely work the same way across stores and the website." },
      { title: "Discount fatigue", desc: "Flat discounts erode margin without building loyalty." },
    ],
    plays: [
      { product: "customer-loyalty", title: "Points and tiers", desc: "Points on every purchase, with Silver, Gold and Platinum tiers and member perks." },
      { product: "reward-store", title: "Redemption beyond your catalogue", desc: "Members redeem points on gift cards, travel, gold and experiences - not just your products." },
      { product: "supergift", title: "Multi-brand gift card", desc: "One SuperGift card the customer spends across partner brands." },
      { product: "upi-rewards", title: "Instant cashback", desc: "Cashback to UPI for reviews, referrals and first orders." },
      { product: "loyaltyx", title: "AI-picked rewards", desc: "The right reward suggested to each member based on behaviour." },
      { product: "employee-rewards", title: "Store staff incentives", desc: "Rewards for store staff on sales targets and service scores." },
      { product: "inventory-management", title: "Stock across stores", desc: "Real-time stock levels, low-stock alerts and transfers between locations." },
      { product: "custom-app", title: "Your shopping app", desc: "A custom mobile and web app built around your customers and catalogue." },
    ],
  },
  {
    slug: "consumer-electronics",
    name: "Consumer Electronics & Appliances",
    short: "Dealer schemes, technician loyalty and warranty rewards",
    group: "Consumer & retail",
    icon: Tv,
    tone: "azure",
    headline: "Push the right model through every dealer and technician.",
    intro:
      "Electronics and appliance brands use Budgetree to run dealer sell-out schemes, reward installation and service technicians, and give buyers rewards on warranty registration.",
    audiences: ["Dealers", "Technicians", "Promoters", "Buyers"],
    challenges: [
      { title: "Model mix", desc: "Dealers push what earns them most, not your focus models." },
      { title: "Technician influence", desc: "Technicians recommend brands but are rarely rewarded." },
      { title: "Unknown buyers", desc: "Most buyers never register their product." },
    ],
    plays: [
      { product: "dealer-loyalty", title: "Model-wise dealer schemes", desc: "Higher points on focus models, with a live dealer leaderboard." },
      { product: "influencer-loyalty", title: "Technician loyalty", desc: "Installers and service technicians earn points per installation and level up." },
      { product: "qr-cashtoken", title: "Cashback on warranty registration", desc: "A QR on the box rewards buyers for registering - and gives you their details." },
      { product: "target-management", title: "Promoter targets", desc: "Daily and monthly sell-out targets for in-store promoters." },
      { product: "payouts", title: "Promoter and technician payouts", desc: "Incentives paid in bulk over UPI or bank with full status tracking." },
      { product: "vehicle-rewards", title: "Bikes and cars for top dealers", desc: "Two-wheelers and four-wheelers as the headline prize for annual winners." },
      { product: "warehouse-management", title: "Warehouse and spares", desc: "Receiving, storage and dispatch for finished goods and spares." },
    ],
  },
  {
    slug: "telecom-media",
    name: "Telecom, DTH & Media",
    short: "Retailer recharge incentives and subscriber rewards",
    group: "Consumer & retail",
    icon: Radio,
    tone: "honey",
    headline: "Reward the retailers who recharge and the subscribers who stay.",
    intro:
      "Telecom, DTH and media companies use Budgetree to reward recharge retailers and distributors, run subscriber loyalty and pay field teams.",
    audiences: ["Recharge retailers", "Distributors", "Subscribers", "Field teams"],
    challenges: [
      { title: "Retailer loyalty", desc: "Retailers sell every network - loyalty decides who they push." },
      { title: "Churn", desc: "Subscribers switch for small offers." },
      { title: "Field productivity", desc: "Large field teams with little visibility." },
    ],
    plays: [
      { product: "retailer-loyalty", title: "Recharge retailer rewards", desc: "Points per recharge and activation, redeemable on gift cards and merchandise." },
      { product: "channel-loyalty", title: "Distributor programmes", desc: "Targets and slab rewards for distributors across circles." },
      { product: "customer-loyalty", title: "Subscriber loyalty", desc: "Rewards for tenure, on-time payment and plan upgrades." },
      { product: "recharge", title: "Recharge inside any app", desc: "Mobile and DTH recharge flows for partner apps and portals." },
      { product: "fsa", title: "Field sales assistant", desc: "Geo-tagged outlet visits, check-ins and activity tracking." },
      { product: "payouts", title: "Retailer and field payouts", desc: "Bulk incentive payouts with maker-checker approval." },
    ],
  },
  {
    slug: "travel-hospitality",
    name: "Travel & Hospitality",
    short: "Travel APIs, guest loyalty and agent incentives",
    group: "Consumer & retail",
    icon: Plane,
    tone: "cyan",
    legacy: "travel",
    headline: "Book, reward and pay - across every trip.",
    intro:
      "Travel companies, hotels and agents use Budgetree's travel APIs, guest loyalty and agent incentives - and redemption that turns points into trips.",
    audiences: ["Travellers", "Guests", "Travel agents", "Corporate clients"],
    challenges: [
      { title: "Inventory integration", desc: "Each travel vertical means another supplier integration." },
      { title: "Agent loyalty", desc: "Agents book wherever they earn more." },
      { title: "Guest repeat", desc: "Guests rarely come back without a reason." },
    ],
    plays: [
      { product: "travel-api", title: "One travel stack", desc: "Flights, buses, trains, hotels, holidays and experiences through one integration." },
      { product: "flights-api", title: "Flight booking", desc: "Live search, fare rules, ticketing, cancellation and refunds." },
      { product: "hotels-api", title: "Hotel stays", desc: "Hotels across India with live rates and instant vouchers." },
      { product: "experiences-api", title: "Experiences as add-ons", desc: "Tours, adventure and wellness bookable next to the trip." },
      { product: "customer-loyalty", title: "Guest loyalty", desc: "Points per stay or booking, redeemable on the next trip." },
      { product: "incentive-management", title: "Agent incentives", desc: "Booking-linked incentives for agents, calculated and paid automatically." },
      { product: "payment-gateway", title: "Collect payments", desc: "Accept UPI, cards, net banking and wallets on every booking." },
    ],
  },

  /* ---------------- Manufacturing & channel ---------------- */
  {
    slug: "building-materials",
    name: "Building Materials & Paints",
    short: "Painter, plumber and contractor loyalty",
    group: "Manufacturing & channel",
    icon: HardHat,
    tone: "honey",
    headline: "Reward the painters, plumbers and contractors who choose your brand.",
    intro:
      "Paints, pipes, cement, tiles, sanitaryware and electrical brands use Budgetree to reward influencers on site, run dealer schemes and put cashback QR codes on every product.",
    audiences: ["Painters & contractors", "Plumbers & electricians", "Dealers", "Architects"],
    challenges: [
      { title: "Influencers decide the brand", desc: "The contractor on site picks the product, not the homeowner." },
      { title: "Unreached influencers", desc: "Most painters and plumbers never meet the brand." },
      { title: "Cash handling", desc: "Site rewards often move in cash with no record." },
    ],
    plays: [
      { product: "influencer-loyalty", title: "Painter and plumber loyalty", desc: "Points per job and product used, with levels like Pro Painter and Master Plumber." },
      { product: "qr-cashtoken", title: "QR cashback on every bucket and pipe", desc: "Scan the code inside the pack and cash reaches the contractor's UPI instantly." },
      { product: "dealer-loyalty", title: "Dealer schemes", desc: "Volume and slab schemes for dealers with a live leaderboard." },
      { product: "reward-store", title: "Rewards contractors want", desc: "Tools, bikes, gold, gift cards and travel in one store." },
      { product: "vehicle-rewards", title: "Bikes for top contractors", desc: "Two-wheelers as milestone rewards for high-volume influencers." },
      { product: "verification-apis", title: "Influencer KYC", desc: "PAN and bank verification before points convert to cash." },
      { product: "sales-force-automation", title: "Site and dealer visits", desc: "Field teams log site visits, dealer orders and influencer meets." },
      { product: "payouts", title: "Instant site payouts", desc: "Rewards paid to UPI or bank from your own account - no cash on site." },
    ],
  },
  {
    slug: "auto-mobility",
    name: "Automotive & EV",
    short: "Mechanic loyalty, dealer contests and EV app rewards",
    group: "Manufacturing & channel",
    icon: Car,
    tone: "electric",
    legacy: "automotive",
    headline: "Keep mechanics, dealers and riders loyal to your brand.",
    intro:
      "Auto, tyre, lubricant, spare parts and EV companies use Budgetree to reward mechanics on genuine parts, run dealer contests and add rewards to rider and charging apps.",
    audiences: ["Mechanics", "Dealers & retailers", "Riders & owners", "Service advisors"],
    challenges: [
      { title: "Spurious parts", desc: "Mechanics fit whatever earns them more." },
      { title: "Dealer motivation", desc: "Dealers need visible, fast rewards to push volume." },
      { title: "App engagement", desc: "EV and service apps are opened only when needed." },
    ],
    plays: [
      { product: "influencer-loyalty", title: "Mechanic loyalty", desc: "Points per genuine part fitted or oil change, scanned at the workshop." },
      { product: "qr-cashtoken", title: "QR on genuine parts", desc: "A cashback QR on every part rewards the mechanic and proves authenticity." },
      { product: "dealer-loyalty", title: "Dealer contests", desc: "Quarterly contests with a live leaderboard and slab rewards." },
      { product: "customer-loyalty", title: "Rider and owner rewards", desc: "Points for services, charging sessions and referrals in your app." },
      { product: "reward-store", title: "Redemption inside your app", desc: "Riders redeem on fuel-free rewards, gift cards and travel." },
      { product: "vehicle-rewards", title: "Vehicles as contest prizes", desc: "Two-wheelers and four-wheelers for top dealers and mechanics." },
      { product: "payouts", title: "Mechanic cash rewards", desc: "Instant UPI payouts for verified scans." },
    ],
  },
  {
    slug: "agri",
    name: "Agri, Seeds & Cattle Feed",
    short: "QR bag tags and retailer schemes in rural India",
    group: "Manufacturing & channel",
    icon: Sprout,
    tone: "jade",
    headline: "Reach the farmer and the village retailer - directly.",
    intro:
      "Seed, agrochemical, fertiliser and cattle feed companies use Budgetree to put cashback QR codes on bags, run retailer schemes and pay field staff across rural India.",
    audiences: ["Farmers", "Village retailers", "Distributors", "Field staff"],
    challenges: [
      { title: "No direct farmer link", desc: "The brand never knows who actually bought the bag." },
      { title: "Counterfeits", desc: "Fake products damage trust and sales." },
      { title: "Cash-heavy channel", desc: "Rural incentives are hard to deliver and trace." },
    ],
    plays: [
      { product: "qr-cashtoken", title: "Cashback QR on every bag", desc: "Farmers scan the bag tag with any phone camera - no app - and get cash to UPI." },
      { product: "retailer-loyalty", title: "Village retailer schemes", desc: "Retailers earn on every bag sold, with simple scan-and-earn." },
      { product: "channel-loyalty", title: "Distributor programmes", desc: "Season-wise targets and slabs for distributors." },
      { product: "fsa", title: "Field staff tracking", desc: "Village visits, farmer meets and demo plots with geo-tagged check-ins." },
      { product: "payouts", title: "Rural payouts", desc: "UPI and bank payouts that reach farmers and retailers directly." },
      { product: "verification-apis", title: "Retailer verification", desc: "PAN and bank account checks before rewards are released." },
    ],
  },
  {
    slug: "pharma-healthcare",
    name: "Pharma & Healthcare",
    short: "Chemist loyalty, field force and staff engagement",
    group: "Manufacturing & channel",
    icon: HeartPulse,
    tone: "grape",
    legacy: "healthcare",
    headline: "Engage chemists, field teams and care staff - compliantly.",
    intro:
      "Pharma, OTC, diagnostics and hospital groups use Budgetree for chemist and stockist programmes, medical rep automation and employee engagement.",
    audiences: ["Chemists & stockists", "Medical reps", "Hospital staff", "Patients"],
    challenges: [
      { title: "Chemist loyalty", desc: "Chemists stock and recommend many brands." },
      { title: "Field visibility", desc: "Rep visits and orders are hard to verify." },
      { title: "Staff burnout", desc: "Care teams need recognition that feels real." },
    ],
    plays: [
      { product: "retailer-loyalty", title: "Chemist and stockist rewards", desc: "Points on purchases and invoice uploads, redeemable on everyday rewards." },
      { product: "sales-force-automation", title: "Medical rep automation", desc: "Visit plans, GPS check-ins, orders and daily targets." },
      { product: "scheme-and-offers", title: "Stockist schemes", desc: "Region and product-wise schemes, tracked end to end." },
      { product: "hrms", title: "HR for care teams", desc: "Attendance, shifts, leave, payroll and engagement in one portal." },
      { product: "employee-rewards", title: "Recognition for staff", desc: "Peer recognition and spot awards that carry real points." },
      { product: "payouts", title: "Reimbursements and vendor payments", desc: "Bulk payouts with approvals and audit trail." },
      { product: "custom-app", title: "Patient and booking apps", desc: "Custom apps for appointments, reports and follow-ups." },
    ],
  },
  {
    slug: "industrial-manufacturing",
    name: "Industrial & Manufacturing",
    short: "Distributor ERP, SFA and B2B channel rewards",
    group: "Manufacturing & channel",
    icon: Factory,
    tone: "azure",
    headline: "Run the plant-to-partner chain on one connected stack.",
    intro:
      "Manufacturers of pipes, cables, pumps, machinery and components use Budgetree for distributor management, ERP and inventory, field sales and B2B channel rewards.",
    audiences: ["Distributors", "Dealers", "Sales engineers", "Plant teams"],
    challenges: [
      { title: "Disconnected systems", desc: "Orders, stock and schemes live in different tools." },
      { title: "Distributor visibility", desc: "Secondary sales are a black box." },
      { title: "Manual pricing", desc: "Price lists differ by region and change often." },
    ],
    plays: [
      { product: "erp", title: "ERP for operations", desc: "Finance, purchase and sales modules that work together." },
      { product: "order-management", title: "Distributor order management", desc: "Orders from placed to delivered, with live status." },
      { product: "inventory-management", title: "Inventory and stock alerts", desc: "Stock by location with low-stock alerts and restocking." },
      { product: "pricing-management", title: "Region-wise price lists", desc: "Publish price lists by region and channel in one step." },
      { product: "sales-force-automation", title: "Sales engineer app", desc: "Visits, quotations, orders and targets on one app." },
      { product: "dealer-loyalty", title: "B2B dealer rewards", desc: "Volume-linked points and contests for dealers." },
      { product: "corporate-gifting", title: "Client and partner gifting", desc: "Curated gifts for distributors, clients and plant teams." },
    ],
  },
  {
    slug: "oil-energy",
    name: "Oil, Gas & Energy",
    short: "Fuel station, LPG distributor and dealer programmes",
    group: "Manufacturing & channel",
    icon: Fuel,
    tone: "honey",
    legacy: "oil",
    headline: "Reward the stations, distributors and customers that keep you moving.",
    intro:
      "Fuel retailers, lubricant makers, LPG and energy companies use Budgetree for dealer and distributor programmes, customer loyalty and safe, high-volume payouts.",
    audiences: ["Fuel station dealers", "LPG distributors", "Fleet customers", "Mechanics"],
    challenges: [
      { title: "Dealer engagement", desc: "Large dealer networks with little day-to-day connection." },
      { title: "Fleet loyalty", desc: "Fleet owners fill wherever it is convenient." },
      { title: "Payout scale", desc: "High-volume payouts need strong controls." },
    ],
    plays: [
      { product: "dealer-loyalty", title: "Dealer and distributor programmes", desc: "Volume, safety and service KPIs rewarded with points." },
      { product: "customer-loyalty", title: "Fleet and customer loyalty", desc: "Points per fill, redeemable on everyday rewards." },
      { product: "influencer-loyalty", title: "Lubricant mechanic loyalty", desc: "Mechanics earn on every lubricant change." },
      { product: "payouts", title: "Controlled bulk payouts", desc: "Maker-checker, limits, beneficiary verification and auto-reconciliation." },
      { product: "verification-apis", title: "Dealer KYC", desc: "PAN, GST and bank verification for every dealer." },
      { product: "festive-gifting", title: "Festive gifting for dealers", desc: "Hampers and gifts for the dealer network at Diwali and New Year." },
    ],
  },

  /* ---------------- Services & enterprise ---------------- */
  {
    slug: "real-estate",
    name: "Real Estate & Infrastructure",
    short: "Channel partner and broker incentives",
    group: "Services & enterprise",
    icon: Building2,
    tone: "violet",
    legacy: "realestate",
    headline: "Reward the brokers and partners who bring buyers home.",
    intro:
      "Developers and infrastructure companies use Budgetree to reward channel partners and brokers, delight buyers and pay commissions safely.",
    audiences: ["Channel partners & brokers", "Home buyers", "Sales teams", "Contractors"],
    challenges: [
      { title: "Broker loyalty", desc: "Brokers sell many projects at once." },
      { title: "Slow commissions", desc: "Delayed brokerage hurts the relationship." },
      { title: "Buyer referrals", desc: "Happy buyers rarely get a reason to refer." },
    ],
    plays: [
      { product: "channel-loyalty", title: "Channel partner programme", desc: "Points and slabs for every booking, with partner tiers." },
      { product: "incentive-management", title: "Brokerage and incentive calculation", desc: "Booking-linked incentives calculated automatically." },
      { product: "payouts", title: "Commission payouts", desc: "Bulk brokerage payouts with approvals and full audit trail." },
      { product: "upi-rewards", title: "Buyer referral rewards", desc: "Instant UPI rewards when a referred buyer books." },
      { product: "vehicle-rewards", title: "Cars for top partners", desc: "Four-wheelers and holidays as annual partner rewards." },
      { product: "crm", title: "Lead pipeline", desc: "Leads from enquiry to site visit to booking in one CRM." },
      { product: "corporate-gifting", title: "Possession and festive gifts", desc: "Gifts for buyers at booking, possession and festivals." },
    ],
  },
  {
    slug: "it-services",
    name: "IT, BPO & Enterprises",
    short: "HRMS, employee rewards and corporate gifting",
    group: "Services & enterprise",
    icon: Laptop,
    tone: "electric",
    legacy: "it",
    headline: "Recognition your people can spend - and HR that runs itself.",
    intro:
      "IT, BPO and large enterprises use Budgetree for HR and payroll, peer recognition with real points, festive and milestone gifting, and vendor payouts.",
    audiences: ["Employees", "Managers", "HR teams", "Vendors"],
    challenges: [
      { title: "Attrition", desc: "Good people leave when effort goes unnoticed." },
      { title: "Gifting admin", desc: "Festive gifting for thousands means spreadsheets and courier chaos." },
      { title: "Scattered HR tools", desc: "Attendance, payroll and engagement sit in different systems." },
    ],
    plays: [
      { product: "hrms", title: "HRMS and engagement", desc: "Employee records, attendance, leave, performance, surveys and celebrations." },
      { product: "employee-rewards", title: "Peer recognition with points", desc: "Every thank-you carries points that redeem across the full catalogue." },
      { product: "payroll", title: "Payroll and payslips", desc: "Salaries, payslips and tax-saving tools in one place." },
      { product: "festive-gifting", title: "Diwali and New Year gifting", desc: "Hampers or gift cards for every employee, delivered on time." },
      { product: "supergift", title: "Let employees choose", desc: "One SuperGift card spendable across partner brands." },
      { product: "siripay-reward-card", title: "Reward card", desc: "A card for recognition, incentives and gifting." },
      { product: "payouts", title: "Vendor and reimbursement payouts", desc: "Bulk payouts from your own account with maker-checker." },
      { product: "custom-software", title: "Custom enterprise software", desc: "Software built to your scope by Budgetree's in-house team." },
    ],
  },
  {
    slug: "education",
    name: "Education & EdTech",
    short: "Student rewards, referral cashback and staff engagement",
    group: "Services & enterprise",
    icon: GraduationCap,
    tone: "jade",
    legacy: "education",
    headline: "Reward learning, referrals and the people who teach.",
    intro:
      "Schools, colleges, coaching institutes and EdTech platforms use Budgetree for student and parent rewards, referral cashback, counsellor incentives and staff engagement.",
    audiences: ["Students", "Parents", "Counsellors & partners", "Teachers & staff"],
    challenges: [
      { title: "Course completion", desc: "Learners drop off after the first few lessons." },
      { title: "Costly admissions", desc: "Admission partners and referrals are hard to reward fairly." },
      { title: "Staff engagement", desc: "Teachers and staff rarely see recognition." },
    ],
    plays: [
      { product: "customer-loyalty", title: "Learning streak rewards", desc: "Points for completed lessons, streaks and scores." },
      { product: "upi-rewards", title: "Referral cashback", desc: "Instant UPI cashback when a referred student enrols." },
      { product: "incentive-management", title: "Counsellor and partner incentives", desc: "Admission-linked incentives calculated and paid automatically." },
      { product: "gift-card-api", title: "Gift cards as prizes", desc: "Gift cards from 500+ brands for toppers and contest winners." },
      { product: "hrms", title: "HR for teachers and staff", desc: "Attendance, leave, payroll and recognition in one portal." },
      { product: "custom-app", title: "Learning and campus apps", desc: "Custom apps for classes, fees, results and communication." },
    ],
  },
];

/* ---------------- helpers ---------------- */

export const getIndustry = (slug: string) => INDUSTRIES_FULL.find((i) => i.slug === slug);

export const industryByLegacy = (tab: string) => INDUSTRIES_FULL.find((i) => i.legacy === tab);

/** product slug -> { category slug, offering, category } */
export function productRef(slug: string) {
  for (const c of CATEGORIES) {
    const o = c.offerings.find((x) => x.slug === slug);
    if (o) return { cat: c, offering: o, href: `/platform/${c.slug}/${o.slug}` };
  }
  return null;
}

/** product families used in an industry, in portfolio order */
export function familiesFor(ind: Industry) {
  const used = new Set(ind.plays.map((p) => productRef(p.product)?.cat.slug));
  return CATEGORIES.filter((c) => used.has(c.slug));
}
