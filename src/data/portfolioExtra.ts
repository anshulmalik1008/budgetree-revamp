/* ------------------------------------------------------------------
   Extra per-product content: use cases, capabilities and FAQs for
   products that had none. Sourced from Budgetree's Product Portfolio
   2026, the SiriPay Redemption Portal deck, the HR Portal guide, the
   QR Cash Token portal demo and the payout compliance deck.
   getDetails() merges this under the existing details.
------------------------------------------------------------------- */

type UseCase = { title: string; desc: string; tag?: string };
type Faq = { q: string; a: string };
type Extra = { useCases?: UseCase[]; capabilities?: string[]; faqs?: Faq[] };

const PAY_MIX = "Yes. Users can pay with reward points, money or a mix of both - you decide what to enable.";

export const EXTRA: Record<string, Extra> = {
  /* ---------------- Loyalty ---------------- */
  "channel-loyalty": {
    faqs: [
      { q: "Who can be part of one channel programme?", a: "Distributors, dealers, retailers, influencers and your own field team - each with their own schemes, points and app view, managed from one console." },
      { q: "Does it include field sales automation?", a: "Yes. Channel loyalty runs on VyapaarX, which also gives your field team GPS and live-selfie attendance, daily targets, orders and incentives." },
      { q: "How do partners earn points?", a: "From invoices they upload, QR codes they scan, targets they hit or schemes they join - with leaderboards and dealer KYC built in." },
    ],
  },
  loyaltyx: {
    faqs: [
      { q: "What does the AI do in LoyaltyX?", a: "It suggests the most relevant reward for each member based on their behaviour, so points turn into redemptions instead of sitting unused." },
      { q: "Can LoyaltyX run inside our own app?", a: "Yes. It plugs into your app or website through SDK and API, in your brand." },
    ],
  },
  "dealer-loyalty": {
    faqs: [
      { q: "Can schemes differ by region or product?", a: "Yes. Targets, slabs and points can be set by region, product, dealer tier or time period." },
      { q: "What can dealers redeem points on?", a: "Gift cards from 500+ brands, merchandise, travel, gold and silver, and big rewards like two-wheelers and four-wheelers." },
    ],
  },
  "retailer-loyalty": {
    faqs: [
      { q: "Do retailers need a smartphone app?", a: "Retailers can scan QR codes with any phone camera or use the branded retailer app - whichever fits your market." },
      { q: "Can retailers get cash instead of points?", a: "Yes. Rewards can be paid straight to the retailer's UPI or bank account from your own bank account." },
    ],
  },
  "influencer-loyalty": {
    faqs: [
      { q: "Which influencers is this for?", a: "Painters, contractors, plumbers, electricians, mechanics, architects - anyone who recommends or chooses your product on site." },
      { q: "How are influencers verified?", a: "Through PAN and bank account checks using Verification APIs before points convert to cash." },
    ],
  },
  "customer-loyalty": {
    faqs: [
      { q: "Can we run tiers?", a: "Yes. Silver, Gold, Platinum or your own tier names, with benefits that unlock as customers move up." },
      { q: "Where do customers redeem?", a: "On a full redemption store - gift cards, travel, gold and silver, bill payments and more - inside your own app." },
    ],
  },

  /* ---------------- Rewards ---------------- */
  "reward-store": {
    faqs: [
      { q: "What can members redeem?", a: "Gift cards from 500+ brands, 500+ merchandise products, two-wheelers and four-wheelers, gold and silver, bill payments and recharge, flights, hotels, holidays, Char Dham yatra, experiences and the SuperGift card." },
      { q: "How does it go live?", a: "Three ways: a white-label portal on your domain, an SDK that opens the store inside your app, or APIs with webhooks for teams that build their own screens." },
      { q: "Can members pay part in points and part in money?", a: PAY_MIX },
    ],
  },
  rewardx: {
    faqs: [
      { q: "How are rewards delivered?", a: "Instantly by email, SMS or WhatsApp - the recipient picks their reward from the catalogue." },
      { q: "Can we automate rewards?", a: "Yes. Rewards can be triggered by milestones, contests or events from your own systems." },
    ],
  },
  "upi-rewards": {
    faqs: [
      { q: "Does the recipient need to share bank details?", a: "No. They get a claim link and receive the money on any UPI ID they choose." },
      { q: "Where does the money come from?", a: "From your own bank account, through Budgetree's connected banking payouts." },
    ],
  },
  "self-serve-portal": {
    faqs: [
      { q: "Do we get a GST invoice?", a: "Yes. Every bulk order comes with a GST invoice." },
      { q: "How are codes delivered?", a: "Digitally - by email to recipients or as a file for your team to distribute." },
    ],
  },
  "qr-cashtoken": {
    faqs: [
      { q: "Does the customer need an app to scan?", a: "No. Any phone camera works. The customer verifies with a mobile OTP and location check, and cash reaches their UPI or bank account instantly." },
      { q: "Whose bank account pays the cashback?", a: "Yours. Payouts go straight from your own bank account, RBI-compliant, over UPI or bank transfer." },
      { q: "How are QR codes generated?", a: "From the Cash Token Portal - through a simple form or a bulk Excel upload, with a unique code per pack or reward amount." },
    ],
  },
  "siripay-reward-card": {
    useCases: [
      { title: "Employee recognition", desc: "Load recognition rewards onto a card employees carry and spend.", tag: "HR" },
      { title: "Corporate gifting", desc: "A branded card as the festive or milestone gift.", tag: "Gifting" },
      { title: "Sales incentives", desc: "Top performers get their incentive on a card, instantly.", tag: "Sales" },
      { title: "Loyalty programmes", desc: "Members convert points into card value they can use.", tag: "Loyalty" },
    ],
    faqs: [
      { q: "What is the SiriPay Reward+ Card?", a: "A flexible card-based reward solution for employee recognition, corporate gifting, sales incentives and loyalty programmes." },
      { q: "Who issues the card?", a: "Cards are issued on partner PPI licences." },
    ],
  },
  "card-issuance": {
    useCases: [
      { title: "Corporate expense cards", desc: "Cards for travel, fuel and field expenses with spend controls.", tag: "Finance" },
      { title: "Reward cards", desc: "Branded cards loaded with incentives and rewards.", tag: "Rewards" },
      { title: "Gift cards", desc: "Closed-loop gift cards in your brand.", tag: "Gifting" },
      { title: "Business-specific cards", desc: "Cards built around your own programme rules.", tag: "Custom" },
    ],
    faqs: [
      { q: "What types of cards can we issue?", a: "Expense cards, reward cards and gift cards - branded, closed-loop cards on partner PPI licences." },
      { q: "Can the card carry our brand?", a: "Yes. Cards are customisable and carry your brand." },
    ],
  },

  /* ---------------- Gifting ---------------- */
  "corporate-gifting": {
    useCases: [
      { title: "Client appreciation", desc: "Curated gifts for clients at milestones and renewals.", tag: "Clients" },
      { title: "Employee milestones", desc: "Joining kits, work anniversaries and long-service gifts.", tag: "HR" },
      { title: "Dealer and partner gifts", desc: "Gifts that keep the channel close all year.", tag: "Channel" },
      { title: "Events and conferences", desc: "Gifting for events, launches and conferences.", tag: "Events" },
    ],
    capabilities: ["Curated catalogue", "Branded packaging", "Gift cards or physical gifts", "Bulk orders", "Pan-India delivery", "One GST invoice", "Address management", "Delivery tracking"],
    faqs: [
      { q: "Can we choose between physical gifts and gift cards?", a: "Yes. Send physical gifts, gift cards or the SuperGift multi-brand card - or a mix." },
      { q: "Do you deliver across India?", a: "Yes. Gifts are delivered pan-India with one GST invoice for the order." },
    ],
  },
  "festive-gifting": {
    useCases: [
      { title: "Diwali for every employee", desc: "Hampers or gift cards for the whole team, on time.", tag: "HR" },
      { title: "New Year client gifts", desc: "Premium gifts that start the year on a high.", tag: "Clients" },
      { title: "Channel festive gifting", desc: "Hampers for distributors, dealers and retailers.", tag: "Channel" },
      { title: "Regional festivals", desc: "Gifting for Onam, Pongal, Eid, Christmas and more.", tag: "Culture" },
    ],
    capabilities: ["Festive hampers", "Sweets and dry fruits", "Gift cards", "Branded packaging", "Bulk orders", "Pan-India delivery", "Doorstep or office delivery", "One GST invoice"],
    faqs: [
      { q: "How early should we order for Diwali?", a: "As early as you can - share your headcount, budget and dates and we will plan the catalogue and delivery schedule." },
      { q: "Can employees choose their own gift?", a: "Yes. Send gift cards or the SuperGift card and let each person choose." },
    ],
  },
  supergift: {
    useCases: [
      { title: "Festive gifting at scale", desc: "One card for everyone - each person picks where to spend it.", tag: "Gifting" },
      { title: "Employee rewards", desc: "Recognition people actually use, across many brands.", tag: "HR" },
      { title: "Channel rewards", desc: "A reward dealers and retailers can spend their way.", tag: "Channel" },
      { title: "Customer delight", desc: "A premium thank-you for loyal customers.", tag: "Customers" },
    ],
    capabilities: ["Multi-brand card", "19+ partner brands", "Physical & digital", "Pan-India redemption", "Tax-efficient gifting", "Unified reporting", "Dedicated support"],
    faqs: [
      { q: "Where can SuperGift be used?", a: "Across 19+ partner brands including Flipkart, Myntra, Zomato, Cleartrip, District, PVR, Pizza Hut, Subway, Barbeque Nation, Kalyan Jewellers and more." },
      { q: "Is it available as a physical card?", a: "Yes. SuperGift comes in physical and digital form, with pan-India redemption." },
    ],
  },
  "vehicle-rewards": {
    useCases: [
      { title: "Annual dealer contest", desc: "A car or bike as the headline prize for top dealers.", tag: "Channel" },
      { title: "Influencer milestones", desc: "Two-wheelers for high-volume contractors and mechanics.", tag: "Influencers" },
      { title: "Sales team bumper prize", desc: "The reward that drives the last-quarter push.", tag: "Sales" },
      { title: "Long-service awards", desc: "A vehicle for years of commitment.", tag: "HR" },
    ],
    capabilities: ["Two-wheelers", "Four-wheelers", "Electric, petrol, CNG, hybrid", "Token booking", "Dealer delivery", "Redeem with points"],
    faqs: [
      { q: "Which vehicles are available?", a: "Two-wheelers and four-wheelers across electric, petrol, CNG and hybrid, with token booking and dealer delivery." },
      { q: "Can vehicles be redeemed with points?", a: "Yes. Vehicles sit inside the redemption store, so members can redeem them with their points." },
    ],
  },

  /* ---------------- Payments ---------------- */
  payouts: {
    faqs: [
      { q: "Whose bank account do payouts come from?", a: "Your own. Budgetree is the technology layer - connected banking through multiple partner banks moves money straight from your account." },
      { q: "Which payment rails are supported?", a: "UPI, IMPS and NEFT - single, bulk or scheduled, plus payout links." },
      { q: "How are payouts kept safe?", a: "Maker-checker approvals, signed API requests with key rotation, per-client limits with automatic hold, beneficiary verification, auto-reconciliation and a full audit trail." },
    ],
  },
  "payment-gateway": {
    useCases: [
      { title: "Collect on your website", desc: "Accept payments at checkout with a hosted or embedded flow.", tag: "D2C" },
      { title: "Top up reward wallets", desc: "Let users add money to pay the rest of a redemption.", tag: "Rewards" },
      { title: "Bookings and fees", desc: "Collect for travel, events, admissions and services.", tag: "Services" },
      { title: "Inside a custom app", desc: "Payments built into the app Budgetree builds for you.", tag: "Apps" },
    ],
    faqs: [
      { q: "Which payment methods are supported?", a: "UPI, cards, net banking and wallets through partner payment gateways." },
      { q: "Can it work with points?", a: "Yes. In the redemption store, users can pay part with points and the rest through the payment gateway." },
    ],
  },
  "bill-payments": {
    useCases: [
      { title: "Bills paid with points", desc: "Members settle utility bills with their reward points.", tag: "Loyalty" },
      { title: "Bill pay in your app", desc: "Add a full bill-pay section to a fintech or super-app.", tag: "Fintech" },
      { title: "Assisted bill pay", desc: "Retailers pay bills for walk-in customers.", tag: "Retail" },
      { title: "Employee benefits", desc: "Pay bills from benefit wallets.", tag: "HR" },
    ],
    faqs: [
      { q: "Which bills are supported?", a: "Electricity, water, gas, broadband, DTH, insurance premiums, credit card bills and more." },
      { q: "Can users combine points and money?", a: PAY_MIX },
    ],
  },
  recharge: {
    useCases: [
      { title: "Recharge with points", desc: "Turn small point balances into mobile or DTH recharges.", tag: "Loyalty" },
      { title: "Recharge in your app", desc: "A daily-use feature that brings users back.", tag: "Fintech" },
      { title: "Retailer recharge counter", desc: "Retailers recharge for customers through an assisted app.", tag: "Retail" },
      { title: "Instant rewards", desc: "A recharge as an instant reward for surveys or referrals.", tag: "Rewards" },
    ],
    faqs: [
      { q: "What can be recharged?", a: "Prepaid mobile and DTH, with instant top-up." },
      { q: "Can recharges be paid with points?", a: PAY_MIX },
    ],
  },

  /* ---------------- APIs ---------------- */
  "gift-card-api": {
    faqs: [
      { q: "How many brands are available?", a: "500+ gift card brands across fashion, food, OTT, travel, grocery, jewellery and more." },
      { q: "How fast are cards delivered?", a: "Instantly - codes are issued digitally through the API." },
    ],
  },
  "travel-api": {
    faqs: [
      { q: "What does the Travel API include?", a: "Flights, buses, trains, hotels, holiday packages and experiences - six travel APIs through one integration." },
      { q: "Can users pay with points?", a: PAY_MIX },
    ],
  },
  "gold-silver-api": {
    useCases: [
      { title: "Rewards that grow", desc: "Members convert points into digital gold - saving, not spending.", tag: "Loyalty" },
      { title: "Gold in your fintech app", desc: "Buy, SIP and sell back from inside your app.", tag: "Fintech" },
      { title: "Festive gold gifting", desc: "Digital gold for Dhanteras and Akshaya Tritiya.", tag: "Gifting" },
      { title: "Long-service awards", desc: "Gold or silver coins for milestone employees.", tag: "HR" },
    ],
    capabilities: ["24K digital gold", "999 fine silver", "Start from ₹100", "Gold SIP", "Insured vault custody", "Sell back anytime", "Physical coins", "Doorstep delivery"],
    faqs: [
      { q: "What is the minimum amount?", a: "Gold and silver can be bought from ₹100." },
      { q: "Can holdings be converted to physical metal?", a: "Yes. Holdings can be sold back anytime or converted into physical coins with doorstep delivery." },
    ],
  },
  "merchandise-api": {
    useCases: [
      { title: "Merchandise in reward stores", desc: "Gadgets, apparel and gear for every points balance.", tag: "Loyalty" },
      { title: "Channel prizes", desc: "Products dealers and retailers want, delivered to them.", tag: "Channel" },
      { title: "Employee gifts", desc: "Physical gifts for milestones and festivals.", tag: "HR" },
      { title: "Contest prizes", desc: "Ship winners their prize without handling stock.", tag: "Marketing" },
    ],
    faqs: [
      { q: "How big is the catalogue?", a: "500+ merchandise products across hardware and devices, apparel and lifestyle, bags and gear, and collectibles." },
      { q: "Who handles shipping?", a: "Orders are shipped India-wide and tracked through to delivery." },
    ],
  },
  "bbps-api": {
    useCases: [
      { title: "Bill pay in your app", desc: "Every BBPS biller through one API.", tag: "Fintech" },
      { title: "Bills with points", desc: "Let members pay bills from reward balances.", tag: "Loyalty" },
      { title: "Agent and retailer apps", desc: "Assisted bill payments at retail counters.", tag: "Retail" },
      { title: "Corporate utilities", desc: "Pay office and branch utility bills centrally.", tag: "Enterprise" },
    ],
    faqs: [
      { q: "Which bill categories are covered?", a: "Electricity, water, gas, broadband, DTH, mobile postpaid, insurance, credit card bills and more." },
      { q: "Is there a sandbox?", a: "Yes. You get sandbox access and documentation for integration." },
    ],
  },
  "verification-apis": {
    useCases: [
      { title: "Vendor onboarding", desc: "Verify GST, PAN and bank accounts before the first payment.", tag: "Finance" },
      { title: "Dealer KYC", desc: "Check every dealer before points convert to cash.", tag: "Channel" },
      { title: "Employee checks", desc: "Verify identity and bank details during onboarding.", tag: "HR" },
      { title: "Customer sign-up", desc: "KYC inside your app's onboarding flow.", tag: "Fintech" },
    ],
    faqs: [
      { q: "What can be verified?", a: "PAN, GST, Aadhaar, bank accounts (penny drop and pennyless) and employee details." },
      { q: "Why verify before payouts?", a: "Only verified beneficiaries should receive money - it stops payouts going to the wrong account." },
    ],
  },

  /* ---------------- Sales & distribution ---------------- */
  "sales-force-automation": {
    useCases: [
      { title: "Beat planning", desc: "Plan daily beats and outlet visits for every salesman.", tag: "Field" },
      { title: "Attendance you can trust", desc: "GPS and live-selfie attendance.", tag: "HR" },
      { title: "Order capture", desc: "Orders taken at the outlet, synced instantly.", tag: "Sales" },
      { title: "Daily targets and incentives", desc: "Targets, performance and earnings visible to each person.", tag: "Sales" },
    ],
  },
  fsa: {
    useCases: [
      { title: "Geo-tagged check-ins", desc: "Check-ins at outlets and sites with location and selfie.", tag: "Field" },
      { title: "Visit reports", desc: "Notes, photos and outcomes after every visit.", tag: "Field" },
      { title: "Merchandising audits", desc: "Shelf and display checks with photos.", tag: "Retail" },
      { title: "Team hierarchy", desc: "Managers see their team's day in real time.", tag: "Management" },
    ],
    capabilities: ["GPS attendance", "Live-selfie check-in", "Visit plans", "Visit reports", "Photo capture", "Team hierarchy", "Learning & training", "Manager dashboards"],
    faqs: [
      { q: "What does the field sales assistant track?", a: "Attendance, outlet visits, check-ins with location and selfie, visit reports and daily activity." },
      { q: "Is it part of VyapaarX?", a: "Yes. Field sales automation is part of VyapaarX, alongside channel loyalty." },
    ],
  },
  crm: {
    useCases: [
      { title: "Lead pipeline", desc: "Every lead from enquiry to won, in stages.", tag: "Sales" },
      { title: "Dealer and distributor accounts", desc: "One view of each partner's orders and interactions.", tag: "Channel" },
      { title: "Follow-ups", desc: "Reminders and tasks so no lead goes cold.", tag: "Sales" },
      { title: "Team performance", desc: "Pipeline value and conversion by person.", tag: "Management" },
    ],
    capabilities: ["Lead capture", "Pipeline stages", "Accounts & contacts", "Tasks & reminders", "Activity history", "Reports", "Custom fields", "Integrations"],
    faqs: [
      { q: "Can the CRM be customised?", a: "Yes. Budgetree builds and configures the CRM around your sales process." },
      { q: "Does it connect with other Budgetree products?", a: "Yes. It works with field sales, order management and loyalty, so leads, orders and rewards stay connected." },
    ],
  },
  "target-management": {
    useCases: [
      { title: "Monthly sales targets", desc: "Targets by person, region and product.", tag: "Sales" },
      { title: "Distributor targets", desc: "Secondary sales targets for the channel.", tag: "Channel" },
      { title: "Contest tracking", desc: "Live progress for every contest.", tag: "Contests" },
      { title: "Target-linked incentives", desc: "Hit the target, earn the reward.", tag: "Incentives" },
    ],
  },
  "scheme-and-offers": {
    useCases: [
      { title: "Trade schemes", desc: "Volume, slab and combo schemes for the channel.", tag: "Channel" },
      { title: "Seasonal offers", desc: "Festive and launch offers by region.", tag: "Marketing" },
      { title: "New product push", desc: "Extra points on new SKUs.", tag: "Launch" },
      { title: "Scheme performance", desc: "See which schemes actually move sales.", tag: "Analytics" },
    ],
  },
  "pricing-management": {
    useCases: [
      { title: "Region-wise price lists", desc: "Different prices by region, published in one step.", tag: "Pricing" },
      { title: "Channel pricing", desc: "Distributor, dealer and retailer price levels.", tag: "Channel" },
      { title: "Price change rollout", desc: "Update prices everywhere at once.", tag: "Operations" },
      { title: "Price history", desc: "Every change logged and traceable.", tag: "Audit" },
    ],
  },
  "incentive-management": {
    useCases: [
      { title: "Sales team incentives", desc: "Calculated from targets and achievements automatically.", tag: "Sales" },
      { title: "Channel incentives", desc: "Distributor and retailer incentives from scheme rules.", tag: "Channel" },
      { title: "Agent commissions", desc: "Commissions for agents and partners.", tag: "Partners" },
      { title: "Same-day payout", desc: "Approved incentives paid through Payouts.", tag: "Payouts" },
    ],
  },

  /* ---------------- Supply chain ---------------- */
  "warehouse-management": {
    useCases: [
      { title: "Receiving and putaway", desc: "Goods received, checked and stored in the right bin.", tag: "Inbound" },
      { title: "Picking and dispatch", desc: "Orders picked, packed and dispatched accurately.", tag: "Outbound" },
      { title: "Multi-warehouse", desc: "Stock across locations in one view.", tag: "Network" },
      { title: "Spares and returns", desc: "Track spares and handle returns cleanly.", tag: "After-sales" },
    ],
  },
  "order-management": {
    useCases: [
      { title: "Distributor orders", desc: "Orders from distributors captured and tracked.", tag: "Channel" },
      { title: "Retailer ordering", desc: "Retailers order directly through an app.", tag: "Retail" },
      { title: "Order status", desc: "Placed, packed, shipped, delivered - live.", tag: "Tracking" },
      { title: "ERP sync", desc: "Orders flow into your ERP automatically.", tag: "Integration" },
    ],
  },
  "product-information-management": {
    useCases: [
      { title: "One product master", desc: "SKU, HSN, MRP and images in one place.", tag: "Catalogue" },
      { title: "Channel publishing", desc: "Push product data to website, dealer app and marketplaces.", tag: "Channels" },
      { title: "Launch new products", desc: "New SKUs live everywhere at once.", tag: "Launch" },
      { title: "Clean data", desc: "No more mismatched product details across systems.", tag: "Quality" },
    ],
  },
  "inventory-management": {
    useCases: [
      { title: "Stock by location", desc: "Real-time stock across warehouses and stores.", tag: "Visibility" },
      { title: "Low-stock alerts", desc: "Know before a product runs out.", tag: "Alerts" },
      { title: "Transfers", desc: "Move stock between locations.", tag: "Operations" },
      { title: "Stock reports", desc: "Ageing, movement and valuation reports.", tag: "Reports" },
    ],
  },
  erp: {
    useCases: [
      { title: "Finance and accounting", desc: "Ledgers, invoices and GST in one system.", tag: "Finance" },
      { title: "Purchase", desc: "Purchase orders, vendors and receipts.", tag: "Purchase" },
      { title: "Sales", desc: "Quotes, orders and invoices connected to stock.", tag: "Sales" },
      { title: "Connected operations", desc: "Works with inventory, orders and payouts.", tag: "Integration" },
    ],
    capabilities: ["Finance", "Purchase", "Sales", "Inventory", "GST invoicing", "Reports", "Role-based access", "Integrations"],
    faqs: [
      { q: "Is the ERP off-the-shelf or custom?", a: "It is built and configured to your scope by Budgetree's in-house team." },
      { q: "Can it connect to our other systems?", a: "Yes. It connects with inventory, orders, payouts and your existing tools through APIs." },
    ],
  },

  /* ---------------- HR ---------------- */
  hrms: {
    useCases: [
      { title: "Onboarding to exit", desc: "Employee records for the whole lifecycle.", tag: "HR" },
      { title: "Attendance and leave", desc: "Shifts, leave and attendance in one place.", tag: "Time" },
      { title: "Engagement", desc: "Pulse surveys, feedback and celebrations.", tag: "Culture" },
      { title: "Recognition with real points", desc: "Every thank-you carries points that redeem across the full catalogue.", tag: "Rewards" },
    ],
    capabilities: ["Employee management", "Attendance & leave", "Payroll", "Performance", "Pulse surveys", "Rewards & recognition", "Wellbeing & benefits", "Tax-saving tools", "Celebrations", "HR notifications"],
    faqs: [
      { q: "What modules does the HRMS include?", a: "Employee management, attendance and leave, payroll, performance, engagement, rewards and recognition, wellbeing and benefits, tax-saving tools and celebrations." },
      { q: "Where do employees redeem their points?", a: "On the full Budgetree rewards catalogue - gift cards, travel, gold, merchandise and more." },
    ],
  },
  "employee-rewards": {
    useCases: [
      { title: "Peer recognition", desc: "Colleagues thank each other with points tied to company values.", tag: "Culture" },
      { title: "Spot awards", desc: "Managers reward great work on the spot.", tag: "Managers" },
      { title: "Milestones", desc: "Birthdays, anniversaries and long service.", tag: "Milestones" },
      { title: "Reward budgets", desc: "HR sets budgets by team and tracks spend.", tag: "HR" },
    ],
    capabilities: ["Peer recognition", "Company values", "Points wallet", "Spot awards", "Leaderboards", "Reward budgets", "Culture wall", "Full redemption catalogue"],
    faqs: [
      { q: "Can employees recognise each other?", a: "Yes. Peer recognition is built in - every thank-you is tied to a company value and lands in a points wallet." },
      { q: "How does HR control spend?", a: "Through reward budgets and the HR control room, with full reporting." },
    ],
  },
  payroll: {
    useCases: [
      { title: "Monthly payroll", desc: "Salaries calculated and payslips generated.", tag: "Payroll" },
      { title: "Incentives in payroll", desc: "Sales incentives added to the month's pay.", tag: "Sales" },
      { title: "Salary disbursal", desc: "Pay salaries through Payouts from your own account.", tag: "Payouts" },
      { title: "Tax-saving", desc: "Tools that help employees plan tax-saving.", tag: "Benefits" },
    ],
    capabilities: ["Salary processing", "Payslips", "Incentives", "Deductions", "Tax-saving tools", "Salary payouts", "Reports"],
    faqs: [
      { q: "Can salaries be paid out directly?", a: "Yes. Payroll connects with Budgetree Payouts to pay salaries from your own bank account." },
      { q: "Do employees get payslips?", a: "Yes. Payslips are generated every cycle and available to employees." },
    ],
  },

  /* ---------------- Development ---------------- */
  "fintech-app": {
    faqs: [
      { q: "Who runs the service?", a: "You do. Budgetree works only as your technology partner and developer." },
      { q: "What can the app include?", a: "Bill payments, recharge, money transfer, travel, hotels, wallet-to-wallet and merchant transfers, settlement, reconciliation, gift cards and merchandise - mostly from ready-built integrations." },
      { q: "Can you help with hosting and security?", a: "Yes. We can arrange Indian cloud hosting, VAPT security testing and certifications if you need them." },
    ],
  },
  "custom-app": {
    useCases: [
      { title: "Customer apps", desc: "Shopping, booking and service apps around your users.", tag: "Consumer" },
      { title: "Partner apps", desc: "Apps for dealers, distributors and retailers.", tag: "Channel" },
      { title: "Field apps", desc: "Apps your field team uses every day.", tag: "Operations" },
      { title: "White-label platforms", desc: "Ready platforms launched under your brand.", tag: "Platform" },
    ],
    faqs: [
      { q: "Who builds the app?", a: "Budgetree's in-house development team - from design to launch and support." },
      { q: "How do you work?", a: "Understand your goals, design the solution and journeys, build and integrate, then go live with dedicated support." },
    ],
  },
  "custom-software": {
    useCases: [
      { title: "Business process automation", desc: "Remove manual steps from daily operations.", tag: "Operations" },
      { title: "Enterprise platforms", desc: "Technology built for large organisations.", tag: "Enterprise" },
      { title: "API and SDK integrations", desc: "Connect our products with your systems.", tag: "Integration" },
      { title: "Custom loyalty and rewards", desc: "Programmes shaped to your customers, channel or employees.", tag: "Loyalty" },
    ],
    faqs: [
      { q: "Can you build software that is not in your product list?", a: "Yes. Beyond our portfolio, we design and develop tailored software to your scope." },
      { q: "Who owns the platform?", a: "You run the service - Budgetree is your technology partner and developer." },
    ],
  },
};
