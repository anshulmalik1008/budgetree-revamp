export type LoyaltyGroup = "consumer-promotions" | "store-activations" | "rewards-incentives" | "loyalty-solutions";

export type LoyaltyPage = {
  slug: string;
  group: LoyaltyGroup;
  name: string;
  headline: string;
  description: string;
  capabilities: Array<{ title: string; description: string }>;
  journey: [string, string, string];
  preview: { title: string; event: string; result: string };
};

export const LOYALTY_GROUPS: Array<{
  id: LoyaltyGroup;
  name: string;
  description: string;
  color: string;
}> = [
  { id: "consumer-promotions", name: "Consumer Promotions", description: "Plan purchase-led campaigns that invite consumers to participate, share feedback and return.", color: "#8b5cf6" },
  { id: "store-activations", name: "Store Activations", description: "Connect in-store engagement with measurable visits, enquiries and follow-up.", color: "#0d9488" },
  { id: "rewards-incentives", name: "Rewards & Incentives", description: "Give participants useful choices for redeeming the value they earn.", color: "#ea580c" },
  { id: "loyalty-solutions", name: "Loyalty Solutions", description: "Build ongoing programs for consumers and the partners who bring products to market.", color: "#2563eb" },
];

export const LOYALTY_PAGES: LoyaltyPage[] = [
  {
    slug: "retail-on-pack-promotions", group: "consumer-promotions", name: "Retail & On-Pack Promotions",
    headline: "Turn every pack into a campaign touchpoint.",
    description: "Connect physical products and retail purchases to a branded claim journey using unique codes, bill verification and configurable rewards.",
    capabilities: [
      { title: "Pack and receipt validation", description: "Check a unique code or submitted receipt against the campaign rules before accepting a claim." },
      { title: "Flexible reward rules", description: "Set eligible products, campaign dates, claim limits and reward values for each promotion." },
      { title: "Campaign visibility", description: "Review scans, accepted claims and regional participation from a shared dashboard." },
    ],
    journey: ["Assign codes to eligible packs", "Validate the consumer claim", "Issue the reward and track results"],
    preview: { title: "On-pack campaign", event: "Unique pack code verified", result: "Reward claim accepted" },
  },
  {
    slug: "gamified-promotions-contests", group: "consumer-promotions", name: "Gamified Promotions & Contests",
    headline: "Make participation part of the experience.",
    description: "Create branded contests and interactive challenges with clear entry rules, reward budgets and participation reporting.",
    capabilities: [
      { title: "Campaign mechanics", description: "Choose from quizzes, challenges and scratch-card journeys suited to your audience." },
      { title: "Entry controls", description: "Define eligibility, attempt limits and review rules to manage repeat entries." },
      { title: "Results and fulfilment", description: "Review participation and approved winners before sending configured rewards." },
    ],
    journey: ["Configure the challenge and rules", "Collect and validate entries", "Publish results and fulfil rewards"],
    preview: { title: "Festival quiz", event: "Challenge completed", result: "Entry recorded" },
  },
  {
    slug: "thematic-seasonal-campaigns", group: "consumer-promotions", name: "Thematic & Seasonal Campaigns",
    headline: "Plan timely campaigns around real occasions.",
    description: "Coordinate festival, launch and seasonal promotions with scheduled offers, audience segments and consistent reporting.",
    capabilities: [
      { title: "Campaign calendar", description: "Set start and end dates, launch milestones and offer availability for each occasion." },
      { title: "Audience and offers", description: "Tailor messages and rewards to eligible regions, products or customer groups." },
      { title: "Performance review", description: "Compare participation and redemption across campaign periods and segments." },
    ],
    journey: ["Choose the occasion and audience", "Schedule the offer and launch", "Review participation and redemption"],
    preview: { title: "Seasonal offer", event: "Eligible purchase recorded", result: "Offer unlocked" },
  },
  {
    slug: "first-party-data-consumer-insights", group: "consumer-promotions", name: "First-Party Data & Consumer Insights",
    headline: "Understand the audiences that choose to engage.",
    description: "Collect permission-based campaign data through branded forms and turn participation into practical audience insights.",
    capabilities: [
      { title: "Consent-aware forms", description: "Define the fields and consent language needed for each campaign purpose." },
      { title: "Audience reporting", description: "Explore responses by location, product and other permitted attributes." },
      { title: "Data access controls", description: "Plan role-based access and exports around your retention and privacy requirements." },
    ],
    journey: ["Define fields and consent", "Collect campaign responses", "Review segments and export insights"],
    preview: { title: "Consumer insights", event: "Consent and form received", result: "Response recorded" },
  },
  {
    slug: "consumer-research", group: "consumer-promotions", name: "Consumer Research",
    headline: "Collect feedback at the moments that matter.",
    description: "Run structured surveys and product feedback journeys to learn how customers discover, use and evaluate your products.",
    capabilities: [
      { title: "Survey design", description: "Build questions for product feedback, awareness and purchase experience." },
      { title: "Respondent eligibility", description: "Set audience criteria and response limits for each study." },
      { title: "Response analysis", description: "Review completion rates and segment answers to guide follow-up research." },
    ],
    journey: ["Prepare the research questions", "Invite eligible respondents", "Analyse responses by segment"],
    preview: { title: "Product feedback", event: "Survey submitted", result: "Response available for review" },
  },
  {
    slug: "retail-traffic-lead-generation", group: "store-activations", name: "Retail Traffic Generation & Lead Gen",
    headline: "Connect store visits to qualified enquiries.",
    description: "Use location-aware campaigns and opt-in lead forms to help retail teams understand interest and follow up with prospects.",
    capabilities: [
      { title: "Store-specific journeys", description: "Use distinct links or QR codes to associate enquiries with participating locations." },
      { title: "Lead capture", description: "Collect contact details and interests with consent through mobile-friendly forms." },
      { title: "Follow-up visibility", description: "Route enquiries to the right team and review lead status by store." },
    ],
    journey: ["Set up store campaign links", "Capture a visitor's enquiry", "Assign and track the follow-up"],
    preview: { title: "Retail enquiry", event: "Store QR scanned", result: "Lead ready for follow-up" },
  },
  {
    slug: "in-store-engagement", group: "store-activations", name: "In-Store Engagement",
    headline: "Give shoppers a reason to interact in store.",
    description: "Pair product demonstrations, QR journeys and feedback with simple participation tools for retail teams.",
    capabilities: [
      { title: "Interactive touchpoints", description: "Link shelf displays and counters to mobile product experiences." },
      { title: "Participation tracking", description: "Record interactions by store and campaign to see which placements attract attention." },
      { title: "Staff-friendly flows", description: "Give in-store teams clear instructions for supporting registrations and claims." },
    ],
    journey: ["Place the engagement touchpoint", "Guide the shopper through the activity", "Review interactions by location"],
    preview: { title: "In-store demo", event: "Display interaction recorded", result: "Feedback collected" },
  },
  {
    slug: "cashback-digital-coupons", group: "rewards-incentives", name: "Cashback & Digital Coupons",
    headline: "Deliver value after a verified action.",
    description: "Configure digital coupons or cashback for eligible purchases, with clear claim rules and transaction reporting.",
    capabilities: [
      { title: "Claim verification", description: "Validate codes or receipts and check for duplicate claims." },
      { title: "Reward configuration", description: "Set coupon values, eligibility windows and campaign budget limits." },
      { title: "Reconciliation", description: "Track claim and fulfilment status to support finance and customer service." },
    ],
    journey: ["Set eligibility and reward value", "Verify the purchase or code", "Fulfil and reconcile the claim"],
    preview: { title: "Cashback campaign", event: "Purchase verified", result: "Cashback queued for fulfilment" },
  },
  {
    slug: "experiential-rewards", group: "rewards-incentives", name: "Experiential Rewards",
    headline: "Offer rewards people can experience.",
    description: "Design reward journeys around curated activities, travel or dining options with clear eligibility and fulfilment steps.",
    capabilities: [
      { title: "Curated options", description: "Select experiences that fit your audience, budget and service locations." },
      { title: "Redemption rules", description: "Define points or eligibility requirements, availability and booking conditions." },
      { title: "Fulfilment tracking", description: "Record selections and booking status for participant support." },
    ],
    journey: ["Curate the experience catalogue", "Confirm an eligible selection", "Track booking and fulfilment"],
    preview: { title: "Experience catalogue", event: "Dining experience selected", result: "Booking request recorded" },
  },
  {
    slug: "trade-promotions", group: "loyalty-solutions", name: "Trade Promotions",
    headline: "Run transparent schemes across your trade network.",
    description: "Structure trade offers around sales, product mix and target achievement with auditable qualification and reward rules.",
    capabilities: [
      { title: "Scheme configuration", description: "Define product eligibility, target slabs and campaign periods." },
      { title: "Sales validation", description: "Check submitted invoices or synced sales records against scheme rules." },
      { title: "Partner statements", description: "Show earned incentives and approval status for each participating partner." },
    ],
    journey: ["Publish the trade scheme", "Validate qualifying sales", "Approve and report incentives"],
    preview: { title: "Trade scheme", event: "Sales slab achieved", result: "Incentive calculated" },
  },
  {
    slug: "channel-partner-program", group: "loyalty-solutions", name: "Channel Partner Program",
    headline: "Give every channel partner a clear path to grow.",
    description: "Organise partner onboarding, tiered targets and incentives across distributors, dealers and retailers.",
    capabilities: [
      { title: "Partner hierarchy", description: "Map regions, partner roles and relationships in a shared directory." },
      { title: "Targets and tiers", description: "Set achievement milestones and benefits for each partner level." },
      { title: "Partner reporting", description: "Give teams visibility into progress, approvals and reward balances." },
    ],
    journey: ["Onboard and classify partners", "Track targets and earned benefits", "Approve rewards and review progress"],
    preview: { title: "Partner program", event: "Quarterly target reached", result: "Tier review triggered" },
  },
  {
    slug: "consumer-loyalty", group: "loyalty-solutions", name: "Consumer Loyalty",
    headline: "Build a reason for customers to return.",
    description: "Launch a branded points and benefits program with purchase triggers, member tiers and reward redemption options.",
    capabilities: [
      { title: "Earn and redeem rules", description: "Configure points for purchases, referrals or other eligible events." },
      { title: "Member tiers", description: "Set milestones and benefits that members can understand and track." },
      { title: "Member experience", description: "Offer a branded web or app journey for balances, history and redemption." },
    ],
    journey: ["Enroll the customer", "Credit points for eligible activity", "Redeem rewards and track retention"],
    preview: { title: "Member loyalty", event: "Eligible purchase synced", result: "Points credited" },
  },
];

export function getLoyaltyPage(slug: string) {
  return LOYALTY_PAGES.find((page) => page.slug === slug);
}

export function getLoyaltyGroup(id: string) {
  return LOYALTY_GROUPS.find((group) => group.id === id);
}

export const loyaltyHref = (slug: string) => "/loyalty/" + slug;
