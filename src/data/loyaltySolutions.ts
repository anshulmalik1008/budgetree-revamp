export type LoyaltyGroup = "consumer-promotions" | "store-activations" | "rewards-incentives" | "loyalty-solutions";

export type LoyaltyPage = {
  slug: string;
  group: LoyaltyGroup;
  name: string;
  headline: string;
  description: string;
  why: string;
  benefits: Array<{ title: string; description: string }>;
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
  { id: "consumer-promotions", name: "Consumer Promotions", description: "Build consumer campaigns around on-pack offers, games and contests, seasonal moments, audience insights and research.", color: "#8b5cf6" },
  { id: "store-activations", name: "Store Activations", description: "Bring people into retail locations and make product discovery more engaging with store activities and lead capture.", color: "#0d9488" },
  { id: "rewards-incentives", name: "Rewards & Incentives", description: "Support purchase and participation with redeemable offers, cashback and curated experience rewards.", color: "#ea580c" },
  { id: "loyalty-solutions", name: "Loyalty Solutions", description: "Build stronger relationships with trade partners, channel resellers and consumers through rewards, resources and repeat engagement.", color: "#2563eb" },
];

export const LOYALTY_PAGES: LoyaltyPage[] = [
  {
    slug: "retail-on-pack-promotions", group: "consumer-promotions", name: "Retail & On-Pack Promotions",
    headline: "Turn every pack into a campaign touchpoint.",
    description: "Join retail activity and on-pack offers in one consumer promotion. Set up a product-led incentive, invite shoppers to take part at the shelf, and review campaign participation.",
    why: "Shoppers make quick choices at the shelf. A well-timed offer can make a product easier to notice, encourage trial and give people a clear reason to act.",
    benefits: [{"title": "Increase shelf visibility", "description": "Use an offer on the product pack to make the promotion easy to notice at the point of purchase."}, {"title": "Encourage store visits", "description": "Connect on-pack communication with in-store offers and activity."}, {"title": "Prompt a purchase", "description": "Use an eligible discount, gift or sample to turn interest into an immediate action."}, {"title": "Set goals for each campaign", "description": "Shape the reward and participation rules around the sales outcome you want to support."}],
    capabilities: [{"title": "On-pack offers", "description": "Attach a clear promotion to a pack so shoppers can discover the offer while choosing a product."}, {"title": "In-store participation", "description": "Connect shelf and store activity with a mobile claim journey."}, {"title": "Discounts and giveaways", "description": "Configure a suitable offer to help move shoppers from interest to purchase."}],
    journey: ["Choose products and the offer", "Publish pack and store campaign details", "Review entries and reward claims"], 
    preview: { title: "On-pack campaign", event: "Unique pack code verified", result: "Reward claim accepted" },
  },
  {
    slug: "gamified-promotions-contests", group: "consumer-promotions", name: "Gamified Promotions & Contests",
    headline: "Make participation part of the experience.",
    description: "Turn quizzes, games and contests into branded consumer campaigns. Invite participation across digital and retail touchpoints, then connect engagement with prizes or discounts.",
    why: "Interactive activities give consumers a reason to spend time with a campaign and remember the brand. A quiz, contest or simple game can turn a promotion into an engaging experience.",
    benefits: [{"title": "Interactive campaign ideas", "description": "Create branded quizzes, challenges, social activities or spin-to-win style experiences."}, {"title": "Participation across channels", "description": "Share campaign entry points through stores, apps, microsites, SMS and social channels."}, {"title": "Rewards that invite return visits", "description": "Use prize levels, discounts or repeat participation rules to encourage people to come back."}, {"title": "Participation insights", "description": "Review activity and audience responses to understand campaign performance."}],
    capabilities: [{"title": "Games and quizzes", "description": "Build a mobile or web activity around a product, message or campaign theme."}, {"title": "Contests and challenges", "description": "Define participation steps, entry limits and how winners or claims are handled."}, {"title": "Rewarded engagement", "description": "Offer prizes or discounts based on clear campaign rules."}],
    journey: ["Choose an activity and participation rules", "Launch entry links across selected channels", "Review participation and fulfil eligible rewards"], 
    preview: { title: "Festival quiz", event: "Challenge completed", result: "Entry recorded" },
  },
  {
    slug: "thematic-seasonal-campaigns", group: "consumer-promotions", name: "Thematic & Seasonal Campaigns",
    headline: "Plan timely campaigns around real occasions.",
    description: "Plan consumer promotions around festivals, seasonal moments and events. Match the campaign theme, offer and launch channels to the occasion.",
    why: "Relevant campaigns can meet consumers when they are already planning around a festival, school season or another important occasion. A timely offer helps make the product part of that moment.",
    benefits: [{"title": "Campaigns for key moments", "description": "Plan around festivals, holidays, back-to-school and other occasions that matter to your audience."}, {"title": "Limited-time offers", "description": "Use a seasonal discount, bundle or promotion with a defined availability window."}, {"title": "Consistent channel presence", "description": "Coordinate campaign communication across store displays, email, social and mobile channels."}, {"title": "Results to guide the next season", "description": "Review campaign engagement and participation to improve future plans."}],
    capabilities: [{"title": "Occasion planning", "description": "Select the theme, campaign period and audience before promotion begins."}, {"title": "Seasonal products and offers", "description": "Create a limited-time incentive or product bundle for the occasion."}, {"title": "Multi-channel launch", "description": "Coordinate how the campaign appears across retail and digital touchpoints."}],
    journey: ["Select the occasion and audience", "Prepare a time-bound offer and campaign assets", "Track participation and learn for the next launch"], 
    preview: { title: "Seasonal offer", event: "Eligible purchase recorded", result: "Offer unlocked" },
  },
  {
    slug: "first-party-data-consumer-insights", group: "consumer-promotions", name: "First-Party Data & Consumer Insights",
    headline: "Understand the audiences that choose to engage.",
    description: "Use promotions to collect permission-based first-party consumer responses. Organise campaign information for CRM and audience planning, with clear collection purposes.",
    why: "Consumer promotions can create a useful opportunity to learn about the people who choose to participate. Permission-based responses can support better customer understanding and more relevant marketing.",
    benefits: [{"title": "Collect useful campaign data", "description": "Invite consumers to share relevant details as part of an offer or promotion."}, {"title": "Connect information with CRM", "description": "Organise permitted campaign responses so teams can use them in customer planning."}, {"title": "Use insights for relevant outreach", "description": "Apply audience signals to make future messages and offers more useful."}, {"title": "Measure in real time", "description": "Review response patterns and campaign activity as participation comes in."}],
    capabilities: [{"title": "Promotion-led data capture", "description": "Use simple campaign journeys to collect consumer responses and contact preferences."}, {"title": "CRM-ready organisation", "description": "Structure information to support your customer relationship workflows."}, {"title": "Audience and campaign analytics", "description": "Review response patterns and campaign behaviour in a shared view."}, {"title": "Privacy-aware collection", "description": "Explain the purpose of data collection and gather consent alongside the form."}],
    journey: ["Decide what information the campaign needs", "Collect responses with clear consent", "Review and use permitted audience insights"], 
    preview: { title: "Consumer insights", event: "Consent and form received", result: "Response recorded" },
  },
  {
    slug: "consumer-research", group: "consumer-promotions", name: "Consumer Research",
    headline: "Collect feedback at the moments that matter.",
    description: "Gather consumer feedback through surveys, interviews, focus groups and response analysis. Use incentives to support participation and turn findings into clearer product and marketing decisions.",
    why: "Direct feedback can help teams understand preferences, product experience and emerging customer needs. Incentives can make it easier for people to take part in research.",
    benefits: [{"title": "Hear the consumer perspective", "description": "Use surveys and interviews to learn about preferences and product experiences."}, {"title": "Incentivise participation", "description": "Offer an appropriate discount or reward to encourage eligible respondents to complete research."}, {"title": "Scale to your research brief", "description": "Shape a small survey or a larger research activity to match the question and audience."}, {"title": "Turn responses into next steps", "description": "Review findings and consumer patterns to inform product and marketing decisions."}],
    capabilities: [{"title": "Surveys and interviews", "description": "Collect structured responses through an online questionnaire or an interview activity."}, {"title": "Focus groups and feedback", "description": "Bring selected participants into a deeper discussion about products or campaigns."}, {"title": "Quantitative and qualitative review", "description": "Combine response counts with detailed feedback to understand what consumers think."}, {"title": "Incentive-supported research", "description": "Use a defined reward to invite eligible people to participate."}],
    journey: ["Set the research question and audience", "Collect feedback through the selected format", "Review responses and identify practical actions"], 
    preview: { title: "Product feedback", event: "Survey submitted", result: "Response available for review" },
  },
  {
    slug: "retail-traffic-lead-generation", group: "store-activations", name: "Retail Traffic Generation & Lead Gen",
    headline: "Connect store visits to qualified enquiries.",
    description: "Bring consumers to participating retail locations and capture enquiries through interactive campaigns, QR sign-ups or in-store kiosks. Track follow-up and conversion signals.",
    why: "A retail promotion can do more than create awareness. It can encourage a store visit, capture an enquiry and help teams learn whether interest became a visit or sale.",
    benefits: [{"title": "Bring shoppers to stores", "description": "Use a targeted promotion or local incentive to encourage visits from new and returning consumers."}, {"title": "Capture enquiries at touchpoints", "description": "Collect leads through QR sign-ups, interactive campaigns or in-store kiosks."}, {"title": "Extend campaigns across channels", "description": "Promote a store activity through social, email and local media."}, {"title": "Understand campaign impact", "description": "Track visits, lead quality and conversion signals to refine the next campaign."}],
    capabilities: [{"title": "Footfall campaigns", "description": "Plan local events and offers that give consumers a reason to visit a store."}, {"title": "QR and kiosk lead capture", "description": "Use interactive sign-ups to collect relevant enquiry details."}, {"title": "CRM hand-off", "description": "Organise captured leads so sales teams can follow up."}, {"title": "Traffic and conversion reporting", "description": "Review store interest, lead quality and conversion trends."}],
    journey: ["Choose stores and a local offer", "Capture an enquiry or campaign response", "Follow up and review visit outcomes"], 
    preview: { title: "Retail enquiry", event: "Store QR scanned", result: "Lead ready for follow-up" },
  },
  {
    slug: "in-store-engagement", group: "store-activations", name: "In-Store Engagement",
    headline: "Give shoppers a reason to interact in store.",
    description: "Create hands-on store experiences through product trials, demonstrations, interactive displays and staff-led engagement. Give shoppers a practical way to explore a brand.",
    why: "Shoppers can learn about a product through a demonstration, trial or staff conversation. Interactive experiences help make those moments more useful and memorable.",
    benefits: [{"title": "Product demonstrations and trials", "description": "Let shoppers explore a product through a hands-on demo or sampling activity."}, {"title": "Interactive displays", "description": "Use digital displays or mobile experiences to explain product features."}, {"title": "Staff-led recommendations", "description": "Support store teams with training and clear product guidance."}, {"title": "Track shopper response", "description": "Review participation and sales indicators to improve store activity."}],
    capabilities: [{"title": "Product trials and demos", "description": "Create opportunities for shoppers to see or try products in person."}, {"title": "Retail staff enablement", "description": "Give teams training and information for relevant recommendations and upsell."}, {"title": "Digital in-store touchpoints", "description": "Connect touchscreens or mobile journeys to product engagement."}, {"title": "Activity measurement", "description": "Review interactions and sales signals across participating stores."}],
    journey: ["Plan the store activity and staff guidance", "Invite shoppers to try or explore the product", "Review engagement and sales signals"], 
    preview: { title: "In-store demo", event: "Display interaction recorded", result: "Feedback collected" },
  },
  {
    slug: "cashback-digital-coupons", group: "rewards-incentives", name: "Cashback & Digital Coupons",
    headline: "Deliver value after a verified action.",
    description: "Distribute digital coupons and cashback to support first purchases and customer retention. Shape offers around campaign goals and review their redemption.",
    why: "A simple, redeemable offer can help customers make a first purchase and give existing customers a reason to return. Digital delivery makes it easier to connect the incentive to the campaign.",
    benefits: [{"title": "Attract new customers", "description": "Use an easy-to-understand cashback or coupon offer to support purchase decisions."}, {"title": "Encourage repeat purchases", "description": "Tailor discounts and incentives to invite customers back."}, {"title": "Distribute offers digitally", "description": "Make coupons available through mobile apps, email and social channels."}, {"title": "Measure redemption", "description": "Review use of offers and customer response to improve future campaigns."}],
    capabilities: [{"title": "Cashback and coupons", "description": "Configure an incentive that fits the eligible products and campaign audience."}, {"title": "Digital offer delivery", "description": "Share offers through selected app and marketing channels."}, {"title": "Personalised promotion", "description": "Use permitted customer insights to make offers more relevant."}, {"title": "Redemption reporting", "description": "Review offer use, purchase response and customer behaviour."}],
    journey: ["Set up the offer and eligibility", "Share the digital coupon or cashback promotion", "Review redemptions and repeat purchase response"], 
    preview: { title: "Cashback campaign", event: "Purchase verified", result: "Cashback queued for fulfilment" },
  },
  {
    slug: "experiential-rewards", group: "rewards-incentives", name: "Experiential Rewards",
    headline: "Offer rewards people can experience.",
    description: "Use curated experiences as campaign rewards. Select activities or event access that suit the audience, then track participant choices and fulfilment.",
    why: "A memorable activity can create a stronger emotional connection than a routine discount. Curated experiences give campaigns a distinctive reward option.",
    benefits: [{"title": "Memorable rewards", "description": "Offer activities, event access or travel options that stand apart from a standard discount."}, {"title": "A curated experience catalogue", "description": "Select options that suit the audience, campaign budget and brand."}, {"title": "Experiences matched to the campaign", "description": "Shape reward choices around the brand and the people taking part."}, {"title": "Measure participation", "description": "Review selections and engagement to guide future reward planning."}],
    capabilities: [{"title": "Curated activities", "description": "Offer a selection of experiences suited to the intended participants."}, {"title": "Reward programme design", "description": "Define how a participant qualifies for an experience."}, {"title": "Campaign promotion", "description": "Present experiential rewards through a coordinated campaign."}, {"title": "Redemption and feedback", "description": "Track reward selections and gather feedback after fulfilment."}],
    journey: ["Choose experiences for the audience", "Set eligibility and promote the reward", "Track selections and participant response"], 
    preview: { title: "Experience catalogue", event: "Dining experience selected", result: "Booking request recorded" },
  },
  {
    slug: "trade-promotions", group: "loyalty-solutions", name: "Trade Promotions",
    headline: "Run transparent schemes across your trade network.",
    description: "Encourage distributors and retailers to prioritise selected products with performance-linked rebates, discounts or co-marketing support.",
    why: "Distributors and retailers influence product visibility and sales. A performance-linked trade offer can give partners a clear reason to prioritise eligible products.",
    benefits: [{"title": "Performance-linked incentives", "description": "Offer a rebate or discount when an agreed sales target is met."}, {"title": "Trade marketing support", "description": "Provide partner-facing material to support product visibility in store."}, {"title": "Transparent scheme reporting", "description": "Use sales information to review qualification and promotion results."}, {"title": "Programs that scale", "description": "Adapt incentives for a smaller retail group or a broader distributor network."}],
    capabilities: [{"title": "Target and volume schemes", "description": "Define incentive rules around products, sales volume and performance goals."}, {"title": "Partner marketing support", "description": "Share approved materials that help partners promote products."}, {"title": "Sales performance tracking", "description": "Compare partner progress against promotion targets."}, {"title": "Flexible partner coverage", "description": "Structure participation for retailers and distributors."}],
    journey: ["Publish the promotion and partner rules", "Review eligible sales and target progress", "Confirm incentives and evaluate performance"], 
    preview: { title: "Trade scheme", event: "Sales slab achieved", result: "Incentive calculated" },
  },
  {
    slug: "channel-partner-program", group: "loyalty-solutions", name: "Channel Partner Program",
    headline: "Give every channel partner a clear path to grow.",
    description: "Support distributors and resellers with training, sales resources and performance incentives. Keep programme information and partner communication in one journey.",
    why: "Partners can represent a brand consistently when they have the right tools, product knowledge and incentives. Ongoing communication helps keep shared goals visible.",
    benefits: [{"title": "Partner training and resources", "description": "Give distributors and resellers access to product guidance and sales material."}, {"title": "One place for partner information", "description": "Organise collateral and performance updates in a partner portal."}, {"title": "Reward achievement", "description": "Recognise partners who meet agreed sales or engagement milestones."}, {"title": "Keep partners connected", "description": "Use events, webinars and feedback to maintain communication."}],
    capabilities: [{"title": "Partner portal", "description": "Provide a shared place for sales tools, collateral and programme updates."}, {"title": "Training and enablement", "description": "Help partners understand product information and brand objectives."}, {"title": "Performance-based benefits", "description": "Set bonuses or exclusive benefits tied to clear partner achievements."}, {"title": "Events and feedback", "description": "Bring partners together through webinars, events and regular communication."}],
    journey: ["Onboard partners and share resources", "Track achievements and programme activity", "Recognise performance and gather partner feedback"], 
    preview: { title: "Partner program", event: "Quarterly target reached", result: "Tier review triggered" },
  },
  {
    slug: "consumer-loyalty", group: "loyalty-solutions", name: "Consumer Loyalty",
    headline: "Build a reason for customers to return.",
    description: "Recognise repeat purchases and referrals with points, discounts or member benefits. Connect the programme across digital and store touchpoints.",
    why: "Recognising repeat purchases and referrals gives customers a reason to stay involved with a brand. Relevant perks can help turn participation into an ongoing relationship.",
    benefits: [{"title": "Points and purchase rewards", "description": "Set a points programme that recognises eligible purchases."}, {"title": "Personalised benefits", "description": "Use available customer preferences to shape discounts or perks."}, {"title": "Access across channels", "description": "Let members take part through web, app and participating store experiences."}, {"title": "Retention insights", "description": "Review customer activity to understand participation and repeat engagement."}],
    capabilities: [{"title": "Points, discounts and perks", "description": "Choose benefits that match the programme and customer audience."}, {"title": "Purchase and referral activity", "description": "Reward purchases and other eligible participation such as referrals."}, {"title": "Multi-channel member access", "description": "Connect members with a branded experience across digital and store touchpoints."}, {"title": "Retention analytics", "description": "Review loyalty activity and customer behaviour over time."}],
    journey: ["Invite customers to join the programme", "Recognise eligible purchases and referrals", "Share relevant benefits and review retention"], 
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
