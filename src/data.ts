import { BotPackage, ServiceCategory, FAQItem, IntegrationPlatform, WorkflowStep } from "./types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "restaurants-food",
    name: "Restaurants & Food",
    description: "Automated reservations, interactive menu support, and customer assistance to offload staff.",
    iconName: "UtensilsCrossed",
    detailedDescription: "Empower your restaurant, food chain, or dark kitchen with an intelligent concierge that matches customers to active tables, answers allergen inquiries, and displays vivid menu categories.",
    keyBenefits: [
      "Increase booking rates by up to 35% during busy hours.",
      "Offload routine questions about opening times, menu ingredients, or venue location.",
      "Let customers review nutritional structures and live reservations in real time.",
      "Seamless connection to common point-of-sale systems (UI mockup showcase)."
    ],
    useCaseDescription: "A family of four accesses the RestaurantGenie on WhatsApp to check if a gluten-free table is available at 7:30 PM. The bot checks inventory availability, locks the booking, and texts confirmation details instantly.",
    platforms: ["Website Chat Widget", "WhatsApp", "Facebook Messenger", "Instagram"],
    features: [
      "Automated Booking",
      "Menu Filtering & Specials",
      "Allergen Query Handling",
      "Multi-language support",
      "Table status visual cues"
    ]
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    description: "Smart product recommendations, quick cart building, support lookup, and dispatch states.",
    iconName: "ShoppingBag",
    detailedDescription: "Turn casual digital visits into checked-out customer baskets. EcommerceBot Pro parses your visual catalog, recommends matching accessories, and performs instant order-tracking queries.",
    keyBenefits: [
      "Drive 20-30% higher cart averages through personalized upsells.",
      "Address order status inquiries ('Where is my package?') in 3 seconds without admin staff.",
      "Reduce support tickets by answering simple sizing or refund policy guidelines.",
      "Sync seamlessly with live inventories (demonstration state)."
    ],
    useCaseDescription: "An online buyer wants to know if a leather jacket has matching wallets. The bot analyzes active catalog tokens, suggests three matching products inside the chat, and provides a direct check-out payment link.",
    platforms: ["Website Chat Widget", "WhatsApp", "Telegram", "Instagram", "Discord"],
    features: [
      "Product Recommendations",
      "Order Lookups & Tracking",
      "Cart Optimization Helpers",
      "Sizing & Returns FAQ Triage",
      "Interactive Product Carousels"
    ]
  },
  {
    id: "real-estate",
    name: "Real Estate",
    description: "Budget property search matches, automated lead qualifications, and viewing bookings.",
    iconName: "Home",
    detailedDescription: "A digital screening agent for realtors. PropertyAssist queries prospective home buyers about their budget, spatial needs, and preferred regions to build high-intent folders for physical agents.",
    keyBenefits: [
      "Auto-qualify leads 24/7 before booking face-to-face appointments.",
      "Send digital brochures, photo sets, or contract samples directly inside chat threads.",
      "Integrate viewing times to avoid overlapping client calendars.",
      "Maximize agency conversion with immediate WhatsApp handoffs."
    ],
    useCaseDescription: "A rental buyer queries a Facebook Page for 2-bedroom listings under $2,500/mo. PropertyAssist displays three matching units, asks 3 basic pre-approval screening questions, and slots a viewing on Saturday.",
    platforms: ["Website Chat Widget", "Facebook Messenger", "Telegram", "WhatsApp"],
    features: [
      "Dynamic Property Queries",
      "Lead Qualification Flowing",
      "Calendar-Synced Schedule Blocks",
      "WhatsApp/SMS Live Handoffs",
      "PDF Floorplan Deliveries"
    ]
  },
  {
    id: "healthcare",
    name: "Healthcare",
    description: "Non-medical patient FAQs, scheduling requests, clinic directions, and insurance criteria.",
    iconName: "HeartPulse",
    detailedDescription: "Alleviate desk congestion at your healthcare clinic, dental center, or wellness retreat. This admin assistant manages generic patient inquiries, opens secure booking templates, and explains clinic services.",
    keyBenefits: [
      "Cut phone call volumes by 45% during peak morning hours.",
      "Answer FAQs on insurance providers, billing, and safety guidelines securely.",
      "Provide step-by-step directions, parking rules, or doctor profiles in digital chats.",
      "Preserve patient comfort with non-intrusive triage prompts."
    ],
    useCaseDescription: "A patient accesses a local clinic web portal to ask if they accept BlueShield insurance. The bot scans database policies, provides a verified positive answer, and links to the online doctor calendar.",
    platforms: ["Website Chat Widget", "WhatsApp", "Facebook Messenger"],
    features: [
      "Administrative FAQ Libraries",
      "Doctor Profile Browsers",
      "Insurance Coverage Checks",
      "Appointment Slot Reservations",
      "Prescription Renewal Requests"
    ]
  },
  {
    id: "education",
    name: "Education",
    description: "Easy admissions assistance, student FAQs, schedules, and personalized study planners.",
    iconName: "GraduationCap",
    detailedDescription: "Help schools, colleges, and training academies onboard applicants. The bot responds to course requirements, tuition deadlines, term dates, and lets active students inspect course catalogs.",
    keyBenefits: [
      "Deliver instant answers to prospective students reviewing curricula.",
      "Track admissions progress and guide users through application stages.",
      "Relieve academic advisors of repetitive administrative tasks.",
      "Publish schedules, exam rooms, or grading regulations instantly."
    ],
    useCaseDescription: "A prospective engineering student wants to check pre-requisite credits for the AI Academy 2026 term. The bot reviews syllabus tokens and outlines the required classes in a clean list format.",
    platforms: ["Website Chat Widget", "WhatsApp", "Discord", "Telegram"],
    features: [
      "Admissions Guide Forms",
      "Course Catalog Navigators",
      "Exam Schedule Distributors",
      "Tuition Fee FAQ Solvers",
      "Syllabus Outline Prompts"
    ]
  },
  {
    id: "freelancing-services",
    name: "Freelancing & Services",
    description: "Inbound proposals, client intake briefings, payment follow-ups, and portfolio displays.",
    iconName: "Briefcase",
    detailedDescription: "Specially designed for freelancers, creatives, and independent agencies. Automate your initial sales funnel by answering rate questions, sharing top design links, and collecting technical design briefings.",
    keyBenefits: [
      "Filter out low-budget leads with automated qualifying filters.",
      "Showcase selected project portfolio elements with descriptive summaries in chat.",
      "Autobuild basic technical briefs so your first call is focused on strategy.",
      "Send payment instructions or prompt reviews dynamically."
    ],
    useCaseDescription: "A client asks an independent designer about custom branding rates. The bot sends a high-contrast package breakdown, walks them through a 5-question project intake form, and schedules a video kick-off.",
    platforms: ["Website Chat Widget", "WhatsApp", "Telegram", "Discord", "Instagram"],
    features: [
      "Intake Inquiry Forms",
      "Portfolio Link Dissemination",
      "Scope-of-Work Estimations",
      "Inbound Request Auto-Triaging",
      "Payment FAQ Solvers"
    ]
  }
];

export const BOT_PACKAGES: BotPackage[] = [
  {
    id: "restaurant-genie",
    name: "RestaurantGenie",
    badge: "HOSPITALITY CO-PILOT",
    description: "An elegant interactive concierge to handle dinner tables, explain allergen properties, and map order statuses without phone delays.",
    features: [
      "Table reservations automated instantly.",
      "Menu navigation with ingredient allergens filtering.",
      "Frictionless handoff to physical restaurant personnel.",
      "Optimized for Website and WhatsApp integrations."
    ],
    prices: {
      basic: 39,
      standard: 79,
      premium: 149
    },
    supportedPlatforms: ["Website Widget", "WhatsApp", "Facebook Messenger", "Instagram"],
    exampleUseCases: [
      "Automated table reservations synced with your reservation book.",
      "Customer support answering FAQs about private parties and peak times.",
      "Daily specals showcase with rich images and dietary tags."
    ],
    iconName: "UtensilsCrossed"
  },
  {
    id: "ecommerce-bot-pro",
    name: "EcommerceBot Pro",
    badge: "SALES & SUPPORT CHAMP",
    description: "A conversion-built digital salesperson configured to recommend popular variants, build instant carts, and lookup order locations.",
    features: [
      "Live Catalog matching & relevant upselling.",
      "Instant 'Where is my order?' tracking answers.",
      "Sizing assistance & return policies handler.",
      "Multi-channel support (Telegram, Instagram, Widget)."
    ],
    prices: {
      basic: 49,
      standard: 99,
      premium: 199
    },
    supportedPlatforms: ["Website Widget", "WhatsApp", "Telegram", "Instagram", "Discord"],
    exampleUseCases: [
      "Recommending outfits based on weather keywords or style inputs.",
      "Automating shipping tracking numbers retrieval instantly via API parameters.",
      "Handling queries regarding store return protocols."
    ],
    iconName: "ShoppingBag"
  },
  {
    id: "property-assist",
    name: "PropertyAssist",
    badge: "REAL ESTATE QUALIFIER",
    description: "Keep high-value property listings active while collecting buyer budgets, area expectations, and scheduling home strolls.",
    features: [
      "Budget and location pre-qualification parameters.",
      "Virtual listings photo carousel delivery.",
      "Appointment scheduling with Google Calendar syncing.",
      "WhatsApp direct handback trigger for hot buyers."
    ],
    prices: {
      basic: 59,
      standard: 119,
      premium: 229
    },
    supportedPlatforms: ["Website Widget", "Facebook Messenger", "Telegram", "WhatsApp"],
    exampleUseCases: [
      "Gathering phone, budget, and rental requirements from prospects.",
      "Displaying floorplans and pricing sheets for open listings.",
      "Booking physical slots with realtors based on direct timeline availability."
    ],
    iconName: "Home"
  }
];

export const INTEGRATION_PLATFORMS: IntegrationPlatform[] = [
  { id: "web", name: "Website Chat", description: "Smooth floating bubble loaded onto any HTML/React workspace base.", colorClass: "text-cyan-400 group-hover:text-cyan-300" },
  { id: "whatsapp", name: "WhatsApp Business", description: "Vivid conversational utility inside the worlds most ubiquitous messenger.", colorClass: "text-emerald-400 group-hover:text-emerald-300" },
  { id: "facebook", name: "FB Messenger", description: "Direct linkage to your business page inbox for seamless customer engagement.", colorClass: "text-blue-500 group-hover:text-blue-400" },
  { id: "instagram", name: "Instagram DM", description: "Qualify story reactions and product queries instantly without manually typying.", colorClass: "text-pink-500 group-hover:text-pink-400" },
  { id: "telegram", name: "Telegram Bot", description: "Powerfully fast messaging infrastructure with deep inline-keyboard controls.", colorClass: "text-sky-400 group-hover:text-sky-300" },
  { id: "discord", name: "Discord Agent", description: "High-octane workspace and server automation with rich embeds and slash commands.", colorClass: "text-indigo-400 group-hover:text-indigo-300" }
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  { step: 1, title: "Choose a Category", description: "Explore and select the focus industry sector relevant to your current business objectives." },
  { step: 2, title: "Review Solutions", description: "Review our high-performance ready-made bot packages or check customizable feature bundles." },
  { step: 3, title: "Submit Request", description: "Define your preferred integration channels, operational scope, and business requirements via our prompt forms." },
  { step: 4, title: "Team Review", description: "Our expert engineering group reviews your criteria, mapping precise LLM and platform pipelines." },
  { step: 5, title: "Interactive Workshop", description: "We schedules a quick 10-minute brief to finalize flow logic, triggers, and dataset details." },
  { step: 6, title: "Custom Setup", description: "The agent is pre-loaded with your knowledge base documents, fine-tuned, and safety-tested." },
  { step: 7, title: "Go Live & Support", description: "We deploy the widget or hook the API tokens to your social handles, delivering 24/7 autonomous support!" }
];

export const POST_PAYMENT_PHASES = [
  { id: "1", label: "Payment Confirmation", desc: "Checkout processes completes (Prototype mock notification)." },
  { id: "2", label: "Requirement Audits", desc: "Information from the request form is parsed into engineering templates." },
  { id: "3", label: "Project Planning", desc: "Detailed roadmap and dialogue trigger tree generated by project architect." },
  { id: "4", label: "Base Configuration", desc: "Core AI models mapped to specialized RAG knowledge vectors." },
  { id: "5", label: "Test Simulation", desc: "Rigorous testing of prompts, fallback thresholds, and response tones." },
  { id: "6", label: "Platform Hooks", desc: "Plugs securely into Facebook, WhatsApp, Telegram or Website wrappers." },
  { id: "7", label: "Client Inspection", desc: "Interactive staging environment links delivered to you for trial runs." },
  { id: "8", label: "Main Launch & Scale", desc: "Active API triggers turned on. System goes fully live into customer feeds!" }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Can I request a custom AI bot designed from scratch?",
    answer: "Absolutely! Simply use our 'Request an AI Agent' form. You can detail your complete pipeline, database requirements, tone-of-voice preferences, and unique API endpoints, and our team will build a tailor-made agent."
  },
  {
    id: "faq-2",
    question: "Do I need any programming or cloud technical experience?",
    answer: "None at all. AIMarkaz handles the entire deployment, backend code, webhook setup, and model finetuning. You only place a single light script tag on your website or share your messenger profile access token."
  },
  {
    id: "faq-3",
    question: "Can the AI Agent connect to my existing business datasets?",
    answer: "Yes. Our agents are optimized for RAG (Retrieval-Augmented Generation). They can digest company PDFs, technical manuals, Google Sheets, or custom backend endpoints to answer prompts with high accuracy."
  },
  {
    id: "faq-4",
    question: "Which communication profiles and channels are supported?",
    answer: "We support floating Web Chat widgets, WhatsApp Business API, Facebook Messenger, Instagram DMs, Telegram Channels, and Discord Servers. Multiple channels can sync to the same underlying knowledge-base brain!"
  },
  {
    id: "faq-5",
    question: "How long is the deployment cycle for custom requests?",
    answer: "Pre-designed blueprints like RestaurantGenie can go live in 24 to 48 hours. Enterprise-grade custom configurations involving internal database syncs generally require 5 to 7 days of assembly and safety audits."
  }
];
