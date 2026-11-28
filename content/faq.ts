export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  category: string;
  items: FAQItem[];
}

/**
 * FAQ content from content-pack/faq.md (single source of truth).
 * Wording is exact and unchanged.
 */
export const groupedFaqs: FAQCategory[] = [
  {
    category: "Plans and pricing",
    items: [
      {
        question: "Do you have fixed plans or packages?",
        answer:
          "No. Every business has different goals, budgets and channels, so we build a custom plan for each client instead of selling fixed packages.",
      },
      {
        question: "How much does a plan cost?",
        answer:
          "The cost depends on the services you need, the scale of your campaigns and the effort involved. Once we understand your requirements, we send you a proposal with a clear fee breakdown.",
      },
      {
        question: "How do I get a custom plan?",
        answer:
          "Click “Get a Custom Plan”, fill in the short form about your business and goals, and our team will contact you within 4 business hours (Monday to Saturday, 9 AM to 7 PM IST) to discuss your requirements and share a proposal.",
      },
      {
        question: "Is there any obligation when I request a plan?",
        answer:
          "No. Requesting a custom plan and the discussion that follows are free. Nothing is binding until you sign an agreement with us.",
      },
    ],
  },
  {
    category: "Our services",
    items: [
      {
        question: "Which services do you offer?",
        answer:
          "Performance Marketing, Web Development, App Development, AI & Automation, SEO, Video Editing, Growth Consultancy and Funnel Creation. You can choose one service or combine several.",
      },
      {
        question: "Can I start with one service and add more later?",
        answer:
          "Yes. Plans can be changed, extended or scaled up as your business grows, as set out in your agreement.",
      },
      {
        question: "I am not sure what I need. What should I do?",
        answer:
          "Request a free account audit. We review your website, ad accounts and current marketing, then recommend what will make the biggest difference.",
      },
      {
        question: "Which industries do you work with?",
        answer:
          "We have worked with businesses in travel and tourism, real estate, mobile repair and other consumer services, wellness, e-commerce and more. See our industry pages and case studies for examples.",
      },
      {
        question: "Can I see examples of your work?",
        answer:
          "Yes. Our case studies describe how we have worked with brands such as Go Travelian, Anantsri Infra and Repair On The Go.",
      },
    ],
  },
  {
    category: "Budgets and ad spend",
    items: [
      {
        question: "Is ad spend included in your fees?",
        answer:
          "No, unless your agreement says otherwise. Our fees cover strategy, setup, management and reporting. Ad spend is the money paid to platforms such as Google and Meta, and it is separate.",
      },
      {
        question: "What budget do I need?",
        answer:
          "Your budget depends on your goals, industry and competition. We will discuss it with you during the consultation and recommend what is realistic.",
      },
    ],
  },
  {
    category: "Results and reporting",
    items: [
      {
        question: "How soon will I see results?",
        answer:
          "Paid ads can bring traffic and leads within weeks once campaigns are live and optimised. SEO and organic growth usually take several months to build. Your proposal will include a realistic timeline for each service.",
      },
      {
        question: "Do you guarantee results?",
        answer:
          "No agency can honestly guarantee rankings, sales or a specific return, because outcomes also depend on your product, pricing, market, competition and platform changes. What we commit to is a clear strategy, careful execution and transparent reporting.",
      },
      {
        question: "How will I know how my campaigns are performing?",
        answer:
          "You receive regular reports on the metrics agreed for your goals, such as traffic, leads, cost per lead and return on ad spend. The frequency is set in your agreement, and our team can walk you through each report.",
      },
    ],
  },
  {
    category: "Agreements, payments and policies",
    items: [
      {
        question: "Do I need to sign an agreement?",
        answer:
          "Yes. Every engagement is covered by a written agreement that sets out the services, fees, duration, payment terms and other conditions.",
      },
      {
        question: "Are your fees refundable?",
        answer:
          "No. Fees are non-refundable unless your agreement specifically says otherwise. By entering into an agreement with us, you accept our Refund Policy, so please read it before signing.",
      },
      {
        question: "How do you handle my business information? Will you showcase my work?",
        answer:
          "Unless an NDA is signed, we may use your business information, campaign results and creatives to showcase our work and acquire new clients, as explained in our Privacy Policy. If your information is sensitive, please ask us to sign an NDA before you share it.",
      },
      {
        question: "What if I want to stop working with you?",
        answer:
          "Termination and notice terms are set out in your agreement. We will explain them before you sign.",
      },
      {
        question: "Where are you based?",
        answer:
          "Our registered office is in Palampur, Kangra, Himachal Pradesh, India.",
      },
      {
        question: "How can I raise a complaint?",
        answer:
          "Write to our Grievance Officer using the details on our Grievance Redressal page.",
      },
    ],
  },
];

// Flat array of all FAQs for JSON-LD generation
export const allFaqs: FAQItem[] = groupedFaqs.flatMap((group) => group.items);

// Curated 6 questions for Home page FAQ
export const homeFaqs: FAQItem[] = [
  groupedFaqs[0].items[0], // Do you have fixed plans or packages?
  groupedFaqs[0].items[1], // How much does a plan cost?
  groupedFaqs[1].items[0], // Which services do you offer?
  groupedFaqs[2].items[0], // Is ad spend included in your fees?
  groupedFaqs[3].items[1], // Do you guarantee results?
  groupedFaqs[4].items[0], // Do I need to sign an agreement?
];
