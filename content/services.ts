export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceDeliveryStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceCaseStudy {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  promise: string;
  description: string;
  icon:
    | "performance"
    | "web-dev"
    | "app-dev"
    | "ai"
    | "seo"
    | "video"
    | "consultancy"
    | "funnel";
  whoItIsFor: string[];
  deliverables: ServiceDeliverable[];
  deliverySteps: ServiceDeliveryStep[];
  caseStudies: ServiceCaseStudy[];
  faqs: ServiceFAQ[];
  relatedServiceSlugs: string[];
}

export type ServiceItem = ServiceDetail;

export interface ServicesContent {
  tag: string;
  title: string;
  subtitle: string;
  services: ServiceDetail[];
}

export const servicesContent: ServicesContent = {
  tag: "Services",
  title: "Everything your brand needs to grow",
  subtitle:
    "One team, one strategy, from the website to the ad that brings people to it.",
  services: [
    {
      id: "performance-marketing",
      slug: "performance-marketing",
      icon: "performance",
      title: "Performance Marketing",
      tagline: "Paid media across search and social channels",
      promise:
        "Structured advertising campaigns focused on customer acquisition and measurable business enquiries.",
      description:
        "Performance Marketing at Hypnocis Media focuses on managing paid media campaigns across Meta and Google to connect your business with relevant prospective customers. Every campaign is built around clear business goals, direct account ownership, and weekly reporting.",
      whoItIsFor: [
        "Businesses looking to generate consistent enquiries or customer sales through paid advertising.",
        "Brands seeking clear reporting on advertising spend, cost per lead, and revenue.",
        "Companies that have outgrown word-of-mouth and need structured customer acquisition.",
      ],
      deliverables: [
        {
          title: "Campaign Architecture & Audience Setup",
          description:
            "Structured account organization, custom audience segmentation, and targeting parameters aligned with your commercial goals.",
        },
        {
          title: "Ad Creative Strategy & Copy Angles",
          description:
            "Planning visual formats, messaging frameworks, and headline variations designed for specific audience segments.",
        },
        {
          title: "Conversion Tracking & Attribution",
          description:
            "Implementation of tracking pixels, standard conversion events, and verified measurement across campaign touchpoints.",
        },
        {
          title: "Daily Monitoring & Optimization",
          description:
            "Ongoing budget distribution, bid management, and routine checks to maintain consistent account health.",
        },
        {
          title: "Weekly Performance Reporting",
          description:
            "Transparent weekly reports covering spend, incoming leads, cost per lead, and return on ad spend.",
        },
      ],
      deliverySteps: [
        {
          step: "01",
          title: "Audit",
          description:
            "Review existing advertising accounts, historical data, and audience signals to establish a reliable baseline.",
        },
        {
          step: "02",
          title: "Strategy",
          description:
            "Define campaign objectives, commercial targets, audience priorities, and initial budget distribution.",
        },
        {
          step: "03",
          title: "Execution",
          description:
            "Configure campaigns, verify conversion tracking tags, and launch ads directly inside your client-owned account.",
        },
        {
          step: "04",
          title: "Creative",
          description:
            "Test visual assets and messaging variations to identify which creative angles resonate with your market.",
        },
        {
          step: "05",
          title: "Scale",
          description:
            "Direct ad spend toward proven campaigns while maintaining sustainable customer acquisition costs.",
        },
      ],
      caseStudies: [
        {
          slug: "go-travelian",
          client: "Go Travelian",
          industry: "Travel & Tourism",
          title: "Go Travelian: Building a Travel Brand from Day One",
          summary:
            "Partnered from launch to establish advertising foundations on Meta, generating verified holiday enquiries and building customer acquisition.",
        },
        {
          slug: "anantsri-infra",
          client: "Anantsri Infra",
          industry: "Real Estate",
          title: "Anantsri Infra: Generating Qualified Real Estate Enquiries",
          summary:
            "Implemented structured Meta and Google campaigns focused on qualified property buyers and local site visits.",
        },
        {
          slug: "repair-on-the-go",
          client: "Repair On The Go",
          industry: "Consumer Services",
          title: "Repair On The Go: Scaling Local Service Bookings",
          summary:
            "Managed hyper-local search and social campaigns connecting device repair technicians with immediate customer requests.",
        },
      ],
      faqs: [
        {
          question: "Who pays for the ad spend?",
          answer:
            "You pay advertising platforms directly through your own ad account. Ad spend is never marked up, and you retain complete ownership of your accounts.",
        },
        {
          question: "How quickly do campaigns go live?",
          answer:
            "Once access and creative assets are ready, campaigns typically launch within one to two weeks following strategy sign-off.",
        },
        {
          question: "How is performance tracked and reported?",
          answer:
            "We track conversions through standard analytics and platform pixels, reporting weekly on traffic, leads, cost per lead, and return on ad spend.",
        },
      ],
      relatedServiceSlugs: [
        "growth-consultancy",
        "funnel-creation",
        "video-editing",
      ],
    },
    {
      id: "web-development",
      slug: "web-development",
      icon: "web-dev",
      title: "Web Development",
      tagline: "Modern, responsive websites built for speed and conversion",
      promise:
        "Custom-developed websites engineered for fast loading times, clean design, and clear visitor pathways.",
      description:
        "We build clean, responsive websites tailored to your business needs. Every site is engineered mobile-first with modern performance standards, straightforward content management, and focused enquiry pathways.",
      whoItIsFor: [
        "Businesses needing a clean, professional web presence that represents their brand accurately.",
        "Companies whose current website loads slowly, lacks mobile responsiveness, or fails to generate enquiries.",
        "Brands requiring custom interactive features, lead capture forms, or integrated CMS workflows.",
      ],
      deliverables: [
        {
          title: "Responsive Frontend Engineering",
          description:
            "Clean, semantic web development tested across mobile, tablet, and desktop viewports.",
        },
        {
          title: "Core Web Vitals Optimization",
          description:
            "Fast loading speeds, efficient code bundles, and modern image handling for smooth browsing.",
        },
        {
          title: "Validated Lead Capture Forms",
          description:
            "Form handlers with field validation, spam protection, and instant team notifications.",
        },
        {
          title: "Technical SEO Foundation",
          description:
            "Clean URL structures, canonical tags, automated XML sitemaps, and structured JSON-LD data.",
        },
        {
          title: "Content Management Integration",
          description:
            "Straightforward content workflows allowing your team to update text and media without editing code.",
        },
      ],
      deliverySteps: [
        {
          step: "01",
          title: "Audit",
          description:
            "Review brand assets, content requirements, technical needs, and key user actions.",
        },
        {
          step: "02",
          title: "Strategy",
          description:
            "Plan site architecture, wireframe page layouts, and establish clear navigation hierarchy.",
        },
        {
          step: "03",
          title: "Execution",
          description:
            "Develop modern, accessible code adhering strictly to web performance standards.",
        },
        {
          step: "04",
          title: "Creative",
          description:
            "Refine typography, spacing, interactive states, and responsive styling across devices.",
        },
        {
          step: "05",
          title: "Scale",
          description:
            "Deploy to production hosting with caching, domain configuration, and launch checks.",
        },
      ],
      caseStudies: [],
      faqs: [
        {
          question: "Do I own the website after launch?",
          answer:
            "Yes. You retain full ownership of the source code, content, domain, and hosting accounts once the project is completed.",
        },
        {
          question: "Will the site work smoothly on mobile phones?",
          answer:
            "Yes. All development is built mobile-first to ensure fast loading and intuitive navigation across all screen sizes.",
        },
        {
          question: "Can we update content ourselves after launch?",
          answer:
            "Yes. We structure content to allow your team to manage everyday text, images, and blog updates without requiring code changes.",
        },
      ],
      relatedServiceSlugs: ["app-development", "funnel-creation", "seo"],
    },
    {
      id: "app-development",
      slug: "app-development",
      icon: "app-dev",
      title: "App Development",
      tagline: "Cross-platform mobile and web applications",
      promise:
        "Functional, reliable applications designed for intuitive user experiences and dependable backend performance.",
      description:
        "We build practical web and mobile applications designed to solve specific operational needs or deliver digital customer experiences. Development emphasizes clean code architecture, data security, and responsive performance.",
      whoItIsFor: [
        "Businesses building digital products, customer portals, or internal workflow tools.",
        "Companies looking to launch a mobile application for iOS and Android from a single codebase.",
        "Organizations transitioning from spreadsheets or paper processes to a structured digital application.",
      ],
      deliverables: [
        {
          title: "Cross-Platform Application Build",
          description:
            "Unified application engineering supporting iOS, Android, and modern web environments.",
        },
        {
          title: "User Experience Implementation",
          description:
            "Intuitive user flows, clear navigation, and responsive touch controls built to design specifications.",
        },
        {
          title: "Secure API & Backend Integration",
          description:
            "Reliable data exchange, database connectivity, and structured server endpoints.",
        },
        {
          title: "Authentication & State Management",
          description:
            "Secure user account management, session persistence, and data handling.",
        },
        {
          title: "Store Deployment Guidance",
          description:
            "Build preparation, metadata organization, and submission assistance for app marketplace reviews.",
        },
      ],
      deliverySteps: [
        {
          step: "01",
          title: "Audit",
          description:
            "Define technical specifications, user personas, data requirements, and integration points.",
        },
        {
          step: "02",
          title: "Strategy",
          description:
            "Architect the database structure, application state flow, and development sprints.",
        },
        {
          step: "03",
          title: "Execution",
          description:
            "Develop application features iteratively with continuous testing and quality checks.",
        },
        {
          step: "04",
          title: "Creative",
          description:
            "Implement interface layouts, micro-interactions, and visual feedback for users.",
        },
        {
          step: "05",
          title: "Scale",
          description:
            "Conduct staging tests, launch to production, and monitor performance in live environments.",
        },
      ],
      caseStudies: [],
      faqs: [
        {
          question: "Do you develop for both iOS and Android?",
          answer:
            "Yes. We build using modern cross-platform technologies that deploy efficiently across both mobile operating systems.",
        },
        {
          question: "Who handles app marketplace approvals?",
          answer:
            "We prepare the production builds, screenshots, and technical details, guiding your team through the review process.",
        },
        {
          question: "How is application data kept secure?",
          answer:
            "We follow standard encryption protocols, secure token-based authentication, and scoped database access policies.",
        },
      ],
      relatedServiceSlugs: ["web-development", "ai-automation", "growth-consultancy"],
    },
    {
      id: "ai-automation",
      slug: "ai-automation",
      icon: "ai",
      title: "AI & Automation",
      tagline: "Automated workflows and conversational systems",
      promise:
        "Streamline operational workflows and customer communication through structured automation and AI integrations.",
      description:
        "Connect your existing software tools and automate repetitive tasks. From instant lead routing to conversational message handling, our automations reduce manual overhead and improve response times.",
      whoItIsFor: [
        "Teams spending manual hours copying data, routing leads, or sending repetitive messages.",
        "Businesses wanting fast, consistent response times for incoming customer enquiries.",
        "Organizations seeking to integrate AI-assisted processing into their existing operational tools.",
      ],
      deliverables: [
        {
          title: "Inbound Lead Routing",
          description:
            "Instant notification systems that deliver incoming form enquiries directly to your team via internal chat, messaging channels, or email.",
        },
        {
          title: "Conversational Intake Integration",
          description:
            "Automated reply workflows that greet prospective clients, gather requirements, and schedule consultations.",
        },
        {
          title: "CRM & Data Synchronization",
          description:
            "Automated data transfers connecting website forms, spreadsheets, and customer relationship databases.",
        },
        {
          title: "AI Task Implementation",
          description:
            "Structured AI prompts and integrations for summarizing incoming messages or classifying enquiries.",
        },
        {
          title: "Error Handling & Alerting",
          description:
            "Automated fail-safes and monitoring to ensure workflows operate reliably without dropped data.",
        },
      ],
      deliverySteps: [
        {
          step: "01",
          title: "Audit",
          description:
            "Map manual processes, data bottlenecks, and communication handoffs currently used by your team.",
        },
        {
          step: "02",
          title: "Strategy",
          description:
            "Select integration endpoints, design data schemas, and define automation trigger logic.",
        },
        {
          step: "03",
          title: "Execution",
          description:
            "Build and connect workflow automations with comprehensive error handling and logging.",
        },
        {
          step: "04",
          title: "Creative",
          description:
            "Write clear, natural response templates and notifications that match your company tone.",
        },
        {
          step: "05",
          title: "Scale",
          description:
            "Deploy workflows into live production and review execution logs to verify operational stability.",
        },
      ],
      caseStudies: [],
      faqs: [
        {
          question: "Will automations replace our team?",
          answer:
            "No. Automations handle routine data movement and immediate acknowledgments, freeing your staff to focus on direct client relationships.",
        },
        {
          question: "Which platforms can you connect?",
          answer:
            "We integrate web forms, messaging platforms, email providers, Google Sheets, and standard business CRMs using official APIs and webhooks.",
        },
      ],
      relatedServiceSlugs: ["funnel-creation", "performance-marketing", "web-development"],
    },
    {
      id: "seo",
      slug: "seo",
      icon: "seo",
      title: "SEO",
      tagline: "Search engine optimization and organic discoverability",
      promise:
        "Improve your organic search visibility through technical foundation work, content architecture, and keyword relevance.",
      description:
        "Build organic search discoverability through structured technical optimization and relevant content architecture. We focus on search intent, crawl efficiency, and on-page clarity to help potential clients find your services.",
      whoItIsFor: [
        "Businesses looking to build sustainable organic search presence alongside paid advertising.",
        "Websites with technical indexing issues, slow crawling, or poor mobile search presence.",
        "Brands seeking to appear for relevant search queries when prospective customers research solutions.",
      ],
      deliverables: [
        {
          title: "Technical Site Audit",
          description:
            "Comprehensive review of crawl errors, indexation issues, site speed, and mobile responsiveness.",
        },
        {
          title: "Search Intent & Keyword Mapping",
          description:
            "Identification of commercial and informational search queries relevant to your offerings.",
        },
        {
          title: "On-Page Optimization",
          description:
            "Updating page titles, meta descriptions, heading structures, and content formatting for clarity.",
        },
        {
          title: "Schema Markup & Structured Data",
          description:
            "Implementation of standard JSON-LD data to help search engines understand your organization and services.",
        },
        {
          title: "Search Performance Monitoring",
          description:
            "Routine review of Google Search Console impressions, clicks, and indexation progress.",
        },
      ],
      deliverySteps: [
        {
          step: "01",
          title: "Audit",
          description:
            "Analyze current search visibility, index coverage, crawl efficiency, and technical errors.",
        },
        {
          step: "02",
          title: "Strategy",
          description:
            "Group keyword targets by commercial relevance and plan page-level optimization priorities.",
        },
        {
          step: "03",
          title: "Execution",
          description:
            "Resolve technical indexing barriers, implement structured data, and configure sitemaps.",
        },
        {
          step: "04",
          title: "Creative",
          description:
            "Refine page copy, metadata, and editorial elements to clearly communicate relevance to readers.",
        },
        {
          step: "05",
          title: "Scale",
          description:
            "Review query impressions and click patterns in Search Console to inform ongoing technical updates.",
        },
      ],
      caseStudies: [],
      faqs: [
        {
          question: "Do you guarantee specific rankings?",
          answer:
            "No. Search algorithms are controlled entirely by search engines. We implement verified best practices to improve your crawlability and relevance.",
        },
        {
          question: "How long does search engine optimization take?",
          answer:
            "Search engine improvements typically develop gradually over several months as search engines re-crawl, index, and evaluate updates.",
        },
      ],
      relatedServiceSlugs: ["web-development", "performance-marketing", "growth-consultancy"],
    },
    {
      id: "video-editing",
      slug: "video-editing",
      icon: "video",
      title: "Video Editing",
      tagline: "Clear, engaging video edits for social and advertising",
      promise:
        "Transform raw footage into concise, engaging video formats designed for short-form social feeds and paid campaigns.",
      description:
        "We edit client-provided raw footage into clean, focused video assets designed for digital marketing. With clear pacing, dynamic subtitles, and balanced audio, our edits help your message connect across social feeds and ad placements.",
      whoItIsFor: [
        "Brands with raw footage that needs professional pacing, captions, and narrative clarity.",
        "Companies running video advertisements on Meta, YouTube, or Instagram.",
        "Founders and creators producing educational, product demonstration, or case study content.",
      ],
      deliverables: [
        {
          title: "Short-Form Video Post-Production",
          description:
            "Editing vertical and square videos structured for Reels, Shorts, and social advertising feeds.",
        },
        {
          title: "Dynamic Subtitles & Captioning",
          description:
            "Accurate, styled on-screen captions to ensure viewers understand the message with or without sound.",
        },
        {
          title: "Audio Leveling & Sound Design",
          description:
            "Speech clarity enhancement, background noise reduction, and balanced audio mixing.",
        },
        {
          title: "Multi-Format Deliverables",
          description:
            "Exporting required aspect ratios (9:16 vertical, 1:1 square, 16:9 widescreen) for cross-platform publishing.",
        },
        {
          title: "Hook Variations for Testing",
          description:
            "Creating alternative opening cuts to enable creative testing within paid advertising campaigns.",
        },
      ],
      deliverySteps: [
        {
          step: "01",
          title: "Audit",
          description:
            "Review client raw footage, audio quality, brand guidelines, and target platform specifications.",
        },
        {
          step: "02",
          title: "Strategy",
          description:
            "Plan narrative pacing, key message delivery, and visual emphasis points for the edit.",
        },
        {
          step: "03",
          title: "Execution",
          description:
            "Assemble cuts, color grade footage, balance sound tracks, and remove pauses or filler.",
        },
        {
          step: "04",
          title: "Creative",
          description:
            "Apply legible subtitle styling, visual callouts, and clear closing calls to action.",
        },
        {
          step: "05",
          title: "Scale",
          description:
            "Export polished high-resolution video files ready for direct ad account upload or social publishing.",
        },
      ],
      caseStudies: [],
      faqs: [
        {
          question: "Do you provide on-site filming?",
          answer:
            "We specialize in post-production video editing. Clients provide their own video recordings, product clips, or mobile footage for editing.",
        },
        {
          question: "What video formats do you supply?",
          answer:
            "We deliver high-resolution MP4 video files formatted for 9:16 vertical (Reels, Shorts, Stories), 1:1 square, and 16:9 widescreen formats.",
        },
      ],
      relatedServiceSlugs: ["performance-marketing", "funnel-creation", "growth-consultancy"],
    },
    {
      id: "growth-consultancy",
      slug: "growth-consultancy",
      icon: "consultancy",
      title: "Growth Consultancy",
      tagline: "Strategic marketing guidance and commercial direction",
      promise:
        "Objective guidance on unit economics, channel selection, marketing foundations, and customer acquisition strategy.",
      description:
        "Growth Consultancy provides objective, senior-level marketing strategy for founders and business leaders. We evaluate your acquisition channels, unit economics, and customer journey to identify high-impact growth priorities.",
      whoItIsFor: [
        "Founders and leadership teams seeking outside perspective on marketing priorities and spend allocation.",
        "Businesses experiencing diminishing returns on existing campaigns or channels.",
        "Early-stage companies needing to establish an actionable customer acquisition roadmap.",
      ],
      deliverables: [
        {
          title: "Acquisition Channel Evaluation",
          description:
            "Independent assessment of current marketing activities, spend efficiency, and channel potential.",
        },
        {
          title: "Unit Economics & Margin Analysis",
          description:
            "Establishing break-even ROAS models, target customer acquisition costs, and margin thresholds.",
        },
        {
          title: "Commercial Offer Review",
          description:
            "Reviewing customer value propositions, pricing tiers, and landing page conversion points.",
        },
        {
          title: "Marketing Capability Roadmap",
          description:
            "Prioritized roadmap outlining what to build, test, and scale over upcoming business quarters.",
        },
        {
          title: "Strategic Advisory Sessions",
          description:
            "Scheduled strategic consultation calls to review ongoing campaign data and resolve operational questions.",
        },
      ],
      deliverySteps: [
        {
          step: "01",
          title: "Audit",
          description:
            "Review business economics, historical customer acquisition data, and current operational goals.",
        },
        {
          step: "02",
          title: "Strategy",
          description:
            "Formulate strategic recommendations across channel focus, budget limits, and positioning.",
        },
        {
          step: "03",
          title: "Execution",
          description:
            "Support your internal team or agency partners in setting up and launching prioritized initiatives.",
        },
        {
          step: "04",
          title: "Creative",
          description:
            "Review customer messaging, value propositions, and communications for clarity and honesty.",
        },
        {
          step: "05",
          title: "Scale",
          description:
            "Evaluate business milestones against commercial objectives during regular strategic reviews.",
        },
      ],
      caseStudies: [
        {
          slug: "go-travelian",
          client: "Go Travelian",
          industry: "Travel & Tourism",
          title: "Go Travelian: Digital Growth Strategy from Foundation to Scale",
          summary:
            "Provided digital growth advisory and customer acquisition strategy from initial launch to recurring monthly sales.",
        },
      ],
      faqs: [
        {
          question: "How does Growth Consultancy differ from Performance Marketing?",
          answer:
            "Performance Marketing involves day-to-day management of ad accounts. Growth Consultancy provides strategic direction across all acquisition channels, unit economics, and team priorities.",
        },
        {
          question: "What size business is this suitable for?",
          answer:
            "It is designed for businesses with an active offering looking to allocate marketing capital and internal resources more effectively.",
        },
      ],
      relatedServiceSlugs: ["performance-marketing", "funnel-creation", "seo"],
    },
    {
      id: "funnel-creation",
      slug: "funnel-creation",
      icon: "funnel",
      title: "Funnel Creation",
      tagline: "End-to-end customer acquisition journeys",
      promise:
        "Design and implement cohesive customer journeys from the first click through to enquiry qualification and follow-up.",
      description:
        "Turn interested visitors into qualified enquiries with dedicated landing funnels. Rather than directing paid traffic to a general homepage, we build focused conversion paths with clear messaging, structured intake forms, and automated routing.",
      whoItIsFor: [
        "Businesses driving paid traffic to generic homepages with low enquiry conversion.",
        "Companies with multi-step consideration cycles requiring qualified lead capture.",
        "Brands launching new products or services needing dedicated landing funnels.",
      ],
      deliverables: [
        {
          title: "Customer Journey Mapping",
          description:
            "Planning the complete visitor flow from traffic source through landing page, form submission, and follow-up.",
        },
        {
          title: "Dedicated Landing Page Build",
          description:
            "Fast-loading, mobile-first landing pages focused on a single offer and clear call to action.",
        },
        {
          title: "Lead Qualification Intake Forms",
          description:
            "Forms designed to gather necessary project scope while minimizing unnecessary visitor friction.",
        },
        {
          title: "Next-Step Confirmation Experience",
          description:
            "Confirmation pages providing immediate reassurance, reference numbers, and direct contact options.",
        },
        {
          title: "End-to-End Funnel Measurement",
          description:
            "Event tracking configured at each stage to monitor visitor progression and drop-off rates.",
        },
      ],
      deliverySteps: [
        {
          step: "01",
          title: "Audit",
          description:
            "Examine existing visitor pathways, form drop-offs, and qualification friction.",
        },
        {
          step: "02",
          title: "Strategy",
          description:
            "Define the messaging hierarchy, required qualifying questions, and conversion points.",
        },
        {
          step: "03",
          title: "Execution",
          description:
            "Build responsive landing pages and verified form handlers with zero unnecessary scripts.",
        },
        {
          step: "04",
          title: "Creative",
          description:
            "Craft clear headlines, concise explanations, and accessible buttons that guide the reader.",
        },
        {
          step: "05",
          title: "Scale",
          description:
            "Review funnel completion metrics and optimize form steps based on real visitor behavior.",
        },
      ],
      caseStudies: [],
      faqs: [
        {
          question: "Why use a funnel instead of our homepage?",
          answer:
            "A homepage serves many purposes. A dedicated funnel focuses on one specific offer, guiding the visitor toward a single clear action without distractions.",
        },
        {
          question: "Can funnels connect to our existing email or CRM?",
          answer:
            "Yes. Form submissions can route directly to your email, CRM, or team notification channels via standard webhooks.",
        },
      ],
      relatedServiceSlugs: ["performance-marketing", "web-development", "ai-automation"],
    },
  ],
};
