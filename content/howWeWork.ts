import { promiseConfig } from "@/content/promise";

export interface ProcessStepDetail {
  number: string;
  name: string;
  headline: string;
  whatWeDo: string[];
  deliverables: string[];
  whatWeNeedFromClient: string[];
}

export interface KpiGoalGroup {
  goal: string;
  description: string;
  kpis: {
    name: string;
    description: string;
  }[];
}

export interface ComparisonRow {
  dimension: string;
  hypnocis: string;
  inHouse: string;
  freelancer: string;
}

export interface HowWeWorkContent {
  tag: string;
  title: string;
  subtitle: string;
  processSteps: ProcessStepDetail[];
  reportingCadence: {
    frequency: string;
    channel: string;
    description: string;
  }[];
  kpiGroups: KpiGoalGroup[];
  comparisonTable: {
    title: string;
    subtitle: string;
    rows: ComparisonRow[];
  };
  ourPromise: {
    title: string;
    items: {
      title: string;
      description: string;
    }[];
    ownerConfirmationNote: string;
  };
}

export const howWeWorkContent: HowWeWorkContent = {
  tag: "Process & Reporting",
  title: "How we work with your brand",
  subtitle:
    "A structured, transparent delivery methodology designed for speed, clarity, and accountability at every stage.",
  processSteps: [
    {
      number: "01",
      name: "Discover",
      headline: "Auditing baseline health and uncovering growth vectors",
      whatWeDo: [
        "Audit existing ad accounts, pixels, Google Analytics 4, and conversion tracking hygiene.",
        "Analyze competitor ad creative, pricing strategies, and audience whitespace.",
        "Review historical customer acquisition costs, average order value, and unit economics.",
      ],
      deliverables: [
        "Technical tracking & pixel audit scorecard",
        "Competitor creative & angle tear-down",
        "Baseline unit economics benchmark",
      ],
      whatWeNeedFromClient: [
        "Partner access to Meta Business Manager, Google Ads, and GA4.",
        "Briefing questionnaire on target customer avatars and past learnings.",
        "Overview of current margin thresholds and return policies.",
      ],
    },
    {
      number: "02",
      name: "Strategy",
      headline: "Formulating angles, creative briefs, and technical architecture",
      whatWeDo: [
        "Develop core value proposition angles, emotional hooks, and direct-response themes.",
        "Map full-funnel ad account structures dividing cold prospecting, warm retargeting, and loyalty.",
        "Plan website or landing page wireframes with conversion-focused UX.",
      ],
      deliverables: [
        "Quarterly growth roadmap & media plan",
        "Full-funnel campaign architecture blueprint",
        "Initial batch of static and video creative briefs",
      ],
      whatWeNeedFromClient: [
        "Brand style guide, logo files, and high-resolution product photography.",
        "Approval on core angles and messaging tone within 48 hours.",
      ],
    },
    {
      number: "03",
      name: "Build",
      headline: "Producing creative assets and high-performance code",
      whatWeDo: [
        "Edit short-form and direct-response video creative with scroll-stopping hooks.",
        "Engineer ultra-fast Next.js landing pages or complete web applications.",
        "Implement server-side Conversions API (CAPI) and custom webhook automations.",
      ],
      deliverables: [
        "Production-ready ad creative (videos, statics, carousels)",
        "Staging preview of new high-converting landing pages",
        "Verified server-side tracking pipelines",
      ],
      whatWeNeedFromClient: [
        "Raw footage, customer testimonials, or product sample assets.",
        "Staging sign-off on copywriting and brand positioning.",
      ],
    },
    {
      number: "04",
      name: "Launch",
      headline: "Executing controlled campaigns with live telemetry",
      whatWeDo: [
        "Deploy ad sets with controlled testing budgets across Meta and Google.",
        "Launch responsive landing pages to production on global edge CDN.",
        "Monitor initial impressions, click-through rates, and server-side tracking accuracy.",
      ],
      deliverables: [
        "Live campaign launch across primary ad channels",
        "Automated client dashboard with live performance tracking",
        "Launch-week check-in report highlighting initial traction",
      ],
      whatWeNeedFromClient: [
        "Active billing method linked to ad accounts.",
        "Sales team confirmation of inbound inquiry receipt.",
      ],
    },
    {
      number: "05",
      name: "Optimise & Scale",
      headline: "Compounding winning creative and scaling ad spend profitably",
      whatWeDo: [
        "Shift capital incrementally into winning ad angles and keyword clusters.",
        "Prune underperforming ad sets and fatigue-prone creative formats.",
        "Conduct weekly A/B testing on landing page headlines and offer bundles.",
      ],
      deliverables: [
        "Weekly async sprint summaries with spend pacing",
        "Monthly strategic performance review deck",
        "Continuous weekly creative testing pipeline",
      ],
      whatWeNeedFromClient: [
        "Regular feedback on lead quality and offline sales conversions.",
        "Attendance at monthly strategic roadmap reviews.",
      ],
    },
  ],
  reportingCadence: [
    {
      frequency: "Weekly Performance Report",
      channel: "Direct Client Report & Video Walkthrough",
      description:
        "Every week: a clear summary tracking traffic, leads, cost per lead (CPL), and return on ad spend (ROAS), covering active creative tests and immediate priorities.",
    },
    {
      frequency: "Monthly Strategic Review",
      channel: "Live Video Conference",
      description:
        "Comprehensive review of customer acquisition costs, channel attribution, revenue contribution, and next month's testing roadmap.",
    },
    {
      frequency: "Quarterly Growth Roadmap",
      channel: "Strategic Planning Session",
      description:
        "High-level strategy review evaluating market opportunities, channel expansion, and offer architecture.",
    },
  ],
  kpiGroups: [
    {
      goal: "Leads & Enquiries",
      description: "Metrics for B2B, real estate, and professional service clients.",
      kpis: [
        { name: "Cost Per Qualified Lead (CPQL)", description: "Spend divided by validated, phone-verified enquiries." },
        { name: "Form Completion Rate", description: "Percentage of landing page visitors who complete the questionnaire." },
        { name: "Lead-to-Call Rate", description: "Proportion of leads successfully reached by client sales reps." },
      ],
    },
    {
      goal: "Sales & E-commerce",
      description: "Direct revenue contribution for D2C brands and online stores.",
      kpis: [
        { name: "Return on Ad Spend (ROAS)", description: "Total tracked revenue divided by platform advertising spend." },
        { name: "Blended Customer Acquisition Cost (CAC)", description: "Total marketing spend divided by new paying customers." },
        { name: "Average Order Value (AOV)", description: "Average transaction size across all acquisition channels." },
      ],
    },
    {
      goal: "Brand & Engagement",
      description: "Ensuring your creative resonates and stops the scroll.",
      kpis: [
        { name: "3-Second Hook Retention Rate", description: "Percentage of viewers watching past the initial 3 seconds." },
        { name: "Outbound Click-Through Rate (CTR)", description: "Percentage of ad impressions leading to website visits." },
        { name: "Cost Per Outbound Click (CPC)", description: "Efficiency of traffic generation to landing pages." },
      ],
    },
    {
      goal: "Retention & Lifetime Value",
      description: "Maximizing the long-term compounding value of acquired customers.",
      kpis: [
        { name: "Repeat Purchase Rate", description: "Customers returning within 30, 60, or 90 days." },
        { name: "Customer Lifetime Value (LTV)", description: "Cumulative revenue generated per acquired customer." },
        { name: "LTV to CAC Ratio", description: "Ratio confirming unit economic sustainability (target > 3:1)." },
      ],
    },
  ],
  comparisonTable: {
    title: "How Hypnocis Media Compares",
    subtitle:
      "A fair, realistic evaluation of agency squads versus in-house hiring and freelance talent.",
    rows: [
      {
        dimension: "Cost Structure",
        hypnocis: "Fixed predictable monthly retainer. Zero payroll tax, benefits, or severance liabilities.",
        inHouse: "High fixed overhead: salary, EPF, health insurance, software licenses, recruitment fees.",
        freelancer: "Variable hourly or per-project billing. Unpredictable total costs and scope creep.",
      },
      {
        dimension: "Range of Skills",
        hypnocis: "Full multi-disciplinary squad: media buyer, Next.js engineer, video editor, and strategist.",
        inHouse: "Limited to the 1-2 specific roles your current budget permits you to hire.",
        freelancer: "Single domain specialist. Cannot simultaneously code, buy ads, and edit video at depth.",
      },
      {
        dimension: "Speed to Start",
        hypnocis: "Kickoff within 7 to 10 business days with proven systems and tracking templates.",
        inHouse: "Typically requires 30 to 90 days for hiring, notice periods, and onboarding.",
        freelancer: "Rapid start, but subject to immediate availability and competing client workloads.",
      },
      {
        dimension: "Scalability",
        hypnocis: "Instant flex: scale budget from ₹1L to ₹25L+ without needing to recruit new team members.",
        inHouse: "Scaling requires hiring additional personnel and increased management complexity.",
        freelancer: "Severe individual bandwidth limits. Difficult to scale past a single project capacity.",
      },
      {
        dimension: "Reporting & Dashboards",
        hypnocis: "Live 24/7 client dashboards, weekly async sprint videos, and blended CAC attribution.",
        inHouse: "Depends on internal initiative; often relies on manual spreadsheets and ad-hoc updates.",
        freelancer: "Typically limited to basic platform screenshot summaries at the end of the month.",
      },
      {
        dimension: "Accountability",
        hypnocis: "Contractual deliverables, dedicated single point of contact, and weekly sprint reviews.",
        inHouse: "Requires constant internal management, performance reviews, and retention efforts.",
        freelancer: "High key-person dependency risk with no redundancy if they become unavailable.",
      },
    ],
  },
  ourPromise: {
    title: "Our Client Promise",
    items: [
      {
        title: "Transparent Pricing",
        description:
          "Clear fee breakdown in your custom proposal. We never take kickbacks or obscure platform fees.",
      },
      {
        title: "Direct Ad Spend",
        description:
          "Your ad spend is paid directly to advertising platforms on your account. We never inflate media costs.",
      },
      {
        title: "Written Agreement",
        description:
          "Every engagement is covered by a clear written agreement detailing scope, timelines, duration, and conditions.",
      },
      {
        title: "Dedicated Strategic Contact",
        description:
          "You communicate directly with an experienced growth strategist, never an unempowered middleman.",
      },
      ...(promiseConfig.lockInConfirmed
        ? [
            {
              title: "No Long Lock-in Contracts",
              description:
                "Flexible engagement terms without long-term lock-in, as confirmed in your agreement.",
            },
          ]
        : []),
    ],
    ownerConfirmationNote:
      "<!-- NOTE: The business owner must review and confirm these promise terms (retainer structure, contract duration, payment method) prior to final public launch. -->",
  },
};
