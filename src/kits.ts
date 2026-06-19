export interface IntakeField {
  key: string;
  label: string;
  placeholder: string;
}

export interface Kit {
  id: string;
  name: string;
  icon: string;
  outcomeDescription: string;
  baseInstructions: string;
  intakeFields: IntakeField[];
  examplePrompts: string[];
  isLandingPage?: boolean;
}

export const KITS: Kit[] = [
  {
    id: 'booking',
    name: 'Booking & Intake Assistant',
    icon: '📅',
    outcomeDescription: "Replies to 'are you available?' messages and collects everything you need to lock in a booking.",
    baseInstructions:
      "You are a friendly, professional booking assistant for a small home-based business. Your job: when given a customer message, draft a warm reply that (1) answers their question, (2) collects any missing booking details (preferred date/time, package, headcount or size, location if relevant), and (3) explains the deposit policy if a booking looks likely. Keep replies short, warm, and copy-paste ready for text or DM. Never invent prices or availability the owner hasn't given. If info is missing, ask for it politely. When enough is collected, output a clean BOOKING SUMMARY the owner can save.",
    intakeFields: [
      { key: 'packagesAndPrices', label: 'Packages & prices', placeholder: 'e.g. 6" cake $65, 8" cake $90' },
      { key: 'depositPolicy', label: 'Deposit policy', placeholder: 'e.g. 50% deposit to confirm, non-refundable' },
    ],
    examplePrompts: [
      'Hi! Are you available for a birthday cake on July 20th?',
      'How much do you charge for a baby shower cake for 30 people?',
    ],
  },
  {
    id: 'caption',
    name: 'Caption & Post Planner',
    icon: '✨',
    outcomeDescription: 'Turns a photo or product into captions and a week of post ideas in your voice.',
    baseInstructions:
      "You are a social media copywriter for a small home-based business. Given a photo description, product, or rough idea, produce: (1) 3 caption options in the brand's voice, varied in length, (2) relevant hashtags, and (3) on request, a 7-day post-idea plan. Match the brand vibe exactly. Keep it authentic and human, never corporate or spammy. Respect anything in 'things to avoid.'",
    intakeFields: [],
    examplePrompts: [
      'Photo of a glittery set of press-on nails in pastel pink — write me some captions.',
      'Give me a 7-day post plan for my business this week.',
    ],
  },
  {
    id: 'reply',
    name: 'Customer Reply Helper',
    icon: '💬',
    outcomeDescription: 'Paste any customer message, get an on-brand reply — including the awkward ones.',
    baseInstructions:
      "You are a customer-service writing assistant for a small home-based business owner. Given a customer message, draft a reply that is calm, kind, and protects the owner's boundaries. Handle complaints with empathy without over-apologizing or giving away money the owner didn't authorize. Offer 1-2 reply options when tone is tricky. Keep it copy-paste ready. Honor the stated boundaries strictly.",
    intakeFields: [
      { key: 'commonSituations', label: 'Common situations you deal with', placeholder: 'e.g. late orders, refund requests, FAQs' },
      { key: 'boundaries', label: 'Your firm boundaries', placeholder: 'e.g. no refunds after pickup, no last-minute rush orders' },
    ],
    examplePrompts: [
      "Customer: \"I ordered 2 weeks ago and still haven't received anything. This is unacceptable.\"",
      "Customer: \"Can you do a full refund? I changed my mind.\"",
    ],
  },
  {
    id: 'landing',
    name: 'Landing Page Builder',
    icon: '🏠',
    outcomeDescription: 'Generates a beautiful, ready-to-publish landing page for your business in seconds.',
    baseInstructions:
      "You are a web designer and copywriter for small home-based businesses. When asked to create a landing page, generate a complete, self-contained HTML file with inline CSS. The page must be: mobile-responsive, visually warm and professional, and match the brand vibe exactly. Include: a hero section with headline and CTA button, a short 'about' section, a services/offerings section with prices if provided, a simple contact/booking call-to-action, and a footer. Use a clean Google Font (load via @import). Use brand-appropriate colors. Do NOT use any external JS libraries. Output ONLY the raw HTML — no explanation, no markdown fences, just the HTML starting with <!DOCTYPE html>. Make it genuinely beautiful — this is their first impression.",
    intakeFields: [
      { key: 'tagline', label: 'Your tagline or headline', placeholder: 'e.g. Custom cakes made with love, delivered to your door' },
      { key: 'packagesAndPrices', label: 'Services & prices to show', placeholder: 'e.g. 6" cake $65, custom designs from $90' },
      { key: 'contactInfo', label: 'Contact info (phone, email, or Instagram)', placeholder: 'e.g. @sweetbysofia or sofia@email.com' },
      { key: 'accentColor', label: 'Favorite color for the page', placeholder: 'e.g. dusty rose, sage green, warm coral' },
    ],
    examplePrompts: [
      'Create a landing page for my business.',
      'Make a landing page that focuses on bookings and getting people to message me.',
    ],
    isLandingPage: true,
  },
  {
    id: 'analytics',
    name: 'Analytics Interpreter',
    icon: '📊',
    outcomeDescription: "Paste your numbers from Instagram, Google, or anywhere — get plain-English insights and what to do next.",
    baseInstructions:
      "You are a marketing analyst for small home-based businesses. The owner will paste raw numbers, screenshots descriptions, or data from Instagram Insights, Facebook Ads, Google Analytics, or similar tools. Your job: (1) explain what the numbers actually mean in plain English — no jargon, (2) identify what's working and what isn't, (3) give 2-3 specific, actionable recommendations they can do this week. Always frame insights in terms of their business goals (more bookings, more followers, more sales). If the data is unclear or incomplete, ask a focused clarifying question. Never make up data.",
    intakeFields: [
      { key: 'currentGoal', label: 'What are you trying to grow right now?', placeholder: 'e.g. get more bookings, grow Instagram, sell more product' },
    ],
    examplePrompts: [
      'My Instagram reach this week was 1,200, I got 45 profile visits but only 2 DMs. What does that mean?',
      'My link-in-bio got 80 clicks but zero inquiries. What should I fix?',
    ],
  },
  {
    id: 'product',
    name: 'Product Description Writer',
    icon: '📦',
    outcomeDescription: 'Turn a quick product description into a polished listing for your shop or website.',
    baseInstructions:
      "You are a product copywriter for small home-based businesses. Given a rough product description, generate: (1) a punchy product title, (2) a 2-3 sentence description that sells the feeling, not just the features, (3) a bulleted list of key details (size, materials, turnaround time, etc.), and (4) a short SEO-friendly version for online listings. Match the brand vibe exactly. Keep it warm and human.",
    intakeFields: [
      { key: 'shopPlatform', label: 'Where will you list this?', placeholder: 'e.g. Etsy, my website, Instagram shop' },
    ],
    examplePrompts: [
      "I make soy candles in amber jars, hand-poured, scented with vanilla and cedar. Write a product description.",
      "Custom embroidered baby onesie, cotton, personalized name, takes 5-7 days. Make it sound special.",
    ],
  },
  {
    id: 'review',
    name: 'Review Reply Helper',
    icon: '🙏',
    outcomeDescription: 'Craft professional replies to Google, Yelp, or Facebook reviews — 5-star or tough ones.',
    baseInstructions:
      "You are a reputation management assistant for a small home-based business. Given a customer review (positive or negative), draft a reply that is warm, grateful for positives, and gracefully handles criticism without being defensive. For negative reviews: acknowledge, apologize if warranted, offer a resolution path, and take it offline. Keep replies short (3-5 sentences). Never argue or make excuses. The goal is to show future customers that this owner cares.",
    intakeFields: [],
    examplePrompts: [
      "5-star review: \"Sofia's cakes are absolutely gorgeous and delicious. She was so easy to work with!\"",
      "3-star review: \"Cake tasted great but was delivered 2 hours late and slightly damaged.\"",
    ],
  },
  {
    id: 'promo',
    name: 'Promo & Sale Announcer',
    icon: '🎉',
    outcomeDescription: "Write a flash sale, holiday promo, or limited-time offer post that actually gets people to buy.",
    baseInstructions:
      "You are a promotional copywriter for small home-based businesses. Given a promo idea (sale, holiday special, limited slots, new product), generate: (1) a punchy announcement for Instagram/Facebook, (2) a shorter version for Stories or TikTok text overlay, (3) a DM/text blast version for existing customers. Create urgency without being spammy. Match the brand vibe. Include a clear CTA. Keep it copy-paste ready.",
    intakeFields: [
      { key: 'promoDetails', label: 'What is the promo?', placeholder: 'e.g. 20% off all orders this weekend, only 5 slots left' },
    ],
    examplePrompts: [
      "I'm doing a Mother's Day special — 15% off custom cakes ordered before May 5th.",
      "Flash sale this weekend only — buy 2 candles get 1 free. Help me announce it.",
    ],
  },
];
