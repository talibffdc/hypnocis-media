export interface CaseStudySection {
  title: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface CaseStudy {
  slug: string;
  client: string;
  clientNote?: string;
  industry: string;
  location?: string;
  founder?: string;
  website?: string;
  services: string[];
  partnershipStarted?: string;
  engagement: string;
  title: string;
  summary: string;
  sections: CaseStudySection[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "go-travelian",
    client: "Go Travelian",
    industry: "Travel & Tourism",
    services: [
      "Digital Growth Strategy",
      "Marketing Consultation",
      "Performance Marketing",
      "Meta Ads Management",
    ],
    partnershipStarted: "November 2025",
    engagement: "Ongoing",
    title: "Go Travelian: Building a Travel Brand from Day One to Scalable Growth",
    summary:
      "Partnered from brand launch with an initial ₹5,000 first-month ad spend, scaling to several lakhs of rupees in monthly advertising investment through strategic Meta advertising and customer acquisition.",
    sections: [
      {
        title: "The Beginning: Building from Scratch",
        paragraphs: [
          "Every successful brand starts with a vision. Go Travelian was no different.",
          "When Go Travelian entered the travel and tourism industry in November 2025, it had an ambitious vision of helping people explore destinations and create memorable travel experiences.",
          "However, starting a travel business is only the first step. Building brand awareness, establishing a digital presence, attracting potential travellers, and consistently acquiring customers require a well-defined marketing strategy.",
          "That’s where Hypnocis Media came in.",
          "We partnered with Go Travelian from its very first day, becoming part of its growth journey right from the foundation. Rather than simply managing advertising campaigns, we took a broader approach, contributing to the brand’s digital marketing foundation, growth strategy, and customer acquisition roadmap.",
        ],
      },
      {
        title: "The Challenge: Establishing a Brand in a Competitive Industry",
        paragraphs: [
          "The travel and tourism industry is highly competitive. Customers have countless options when choosing travel companies, making it essential for a new brand to establish its presence and build trust.",
          "As a newly launched business, Go Travelian needed to:",
        ],
        bulletPoints: [
          "Establish its digital marketing presence from scratch.",
          "Build awareness among potential travellers.",
          "Generate consistent enquiries and customer interest.",
          "Identify effective advertising strategies for travel packages.",
          "Develop a scalable customer acquisition approach.",
        ],
      },
      {
        title: "Our Approach: Building the Growth Foundation",
        paragraphs: [
          "We worked closely with Go Travelian to develop its digital marketing strategy and establish a performance-driven customer acquisition framework. Our involvement extended beyond campaign management. We focused on understanding the business, its travel offerings, target audience, and growth objectives before developing marketing strategies aligned with its business goals.",
          "Our approach included:",
          "1. Digital Marketing Strategy. We helped establish the brand’s digital marketing direction, focusing on its positioning, target audiences, promotional strategies, and customer acquisition opportunities.",
          "2. Performance Marketing. We implemented and continuously managed Meta advertising campaigns to attract potential travellers, generate enquiries, and bring prospective customers into Go Travelian’s sales pipeline.",
          "3. Customer Acquisition. Our focus remained on bringing relevant travel enquiries and potential customers to the business, helping Go Travelian build its customer base through paid advertising.",
          "4. Continuous Optimisation and Scaling. As the business evolved, we continuously worked on improving campaign performance, exploring new opportunities, and scaling advertising investments to support its growing requirements.",
        ],
      },
      {
        title: "The Results: From ₹5,000 to Several Lakhs in Monthly Ad Spend",
        paragraphs: [
          "One of the most significant indicators of Go Travelian’s growth has been the evolution of its advertising investment.",
          "When we started working together in November 2025, the brand’s first-month advertising budget was just ₹5,000.",
          "Today, after more than a year of continuous collaboration, Go Travelian operates with monthly advertising investments running into several lakhs of rupees.",
          "This growth reflects the journey from a newly launched travel business to an established operation with a significantly larger marketing scale.",
        ],
        bulletPoints: [
          "November 2025: Partnership initiated from the brand’s launch.",
          "Initial Ad Spend: ₹5,000 in the first month.",
          "Growth Phase: Continuous campaign management, optimisation, and strategic marketing support.",
          "Current Scale: Several lakhs of rupees in monthly advertising investment.",
        ],
      },
      {
        title: "Beyond Advertising: A Long-Term Growth Partnership",
        paragraphs: [
          "Our relationship with Go Travelian has always been about more than running advertisements.",
          "From laying the initial digital marketing foundation to managing increasingly larger advertising investments, Hypnocis Media has remained a strategic growth partner throughout the journey.",
          "We have worked alongside the business as it evolved, adapting marketing strategies to its changing requirements and focusing on consistent customer acquisition.",
          "Today, Go Travelian offers a diverse portfolio of domestic and international travel experiences, including group trips, honeymoon packages, and customised travel options.",
        ],
      },
      {
        title: "The Takeaway",
        paragraphs: [
          "We don’t just manage advertising budgets. We help businesses build their growth foundations and scale them with the right marketing strategy.",
          "Go Travelian is an example of what a long-term growth partnership can look like when strategic planning, consistent execution, and business-focused marketing come together.",
        ],
      },
    ],
  },
  {
    slug: "anantsri-infra",
    client: "Anantsri Infra",
    industry: "Real Estate",
    location: "Dehradun, Uttarakhand, India",
    founder: "Kavyang",
    services: [
      "Digital Marketing Strategy",
      "Performance Marketing",
      "Meta Ads Management",
      "Lead Generation & Growth Consultation",
    ],
    engagement: "Long-Term Growth Partnership",
    title: "Anantsri Infra: Building a Real Estate Brand from the Ground Up",
    summary:
      "Partnered in early stages to build the digital marketing foundation and qualified lead generation pipeline from the ground up for a Dehradun-based real estate brand using audience segmentation and Meta ads.",
    sections: [
      {
        title: "The Beginning: Turning a Vision into a Growing Real Estate Brand",
        paragraphs: [
          "Building a successful real estate business requires more than having the right properties. It requires a strong brand presence, market visibility, customer trust, and a consistent pipeline of potential buyers.",
          "Anantsri Infra, a Dehradun-based real estate company founded by Kavyang, started its journey with the ambition of establishing itself in the competitive real estate market.",
          "Hypnocis Media became part of this journey from the early stages of the business. We partnered with Anantsri Infra when it was building its foundation, taking responsibility for developing its digital marketing direction and establishing the strategies needed to support its growth.",
          "Our role extended beyond conventional advertising management. We worked as a strategic digital growth partner, helping the business build its online presence, identify marketing opportunities, and develop a structured approach to customer acquisition.",
        ],
      },
      {
        title: "The Challenge: Establishing a Brand in a Competitive Real Estate Market",
        paragraphs: [
          "The real estate industry is highly competitive, and customer acquisition comes with its own set of challenges.",
          "Property buyers typically take time to research, compare options, evaluate locations, and build confidence before making purchasing decisions.",
          "For an emerging real estate company like Anantsri Infra, establishing a strong market presence and reaching the right potential customers was essential.",
          "The key objectives were:",
        ],
        bulletPoints: [
          "Build a recognisable digital presence from the ground up.",
          "Establish the brand’s online positioning in the real estate market.",
          "Reach relevant property buyers and potential investors.",
          "Generate consistent property enquiries through digital channels.",
          "Develop an effective and scalable customer acquisition strategy.",
          "Build a marketing foundation that could support long-term business growth.",
        ],
      },
      {
        title: "Our Approach: Building the Digital Growth Foundation",
        paragraphs: [
          "We worked closely with Anantsri Infra to establish its digital marketing strategy, keeping the unique requirements of the real estate industry in mind. Our approach focused on building the right foundation before scaling marketing activities.",
          "1. Digital Marketing Strategy & Brand Establishment. We helped shape the company’s digital marketing direction, focusing on its positioning, online presence, target audience, and promotional strategy. The objective was to establish a consistent digital identity and create a foundation for future marketing initiatives.",
          "2. Strategic Audience Targeting. In real estate, reaching the right audience is more important than generating a high volume of random enquiries. We developed audience targeting strategies to connect with people interested in property opportunities, investments, and real estate offerings. Our focus remained on reaching relevant prospects with the potential to become genuine customers.",
          "3. Performance Marketing & Lead Generation. We leveraged Meta advertising as a key customer acquisition channel, developing campaigns designed to generate property enquiries and connect Anantsri Infra with prospective buyers. Our campaign strategies focused on audience segmentation, advertising communication, lead generation, and continuous performance monitoring.",
          "4. Campaign Optimisation & Growth Consultation. As the business evolved, we continued refining its marketing approach based on campaign performance and changing business requirements. From evaluating advertising performance to identifying new growth opportunities, we provided ongoing strategic support to strengthen its digital marketing operations.",
        ],
      },
      {
        title: "The Growth Journey: From the Ground Up",
        paragraphs: [
          "One of the most meaningful aspects of our partnership with Anantsri Infra is that we have been associated with the business since its early stages.",
          "We didn’t take over an already established marketing operation. We helped build the digital marketing foundation from scratch.",
          "Over time, our collaboration has focused on strengthening the brand’s digital presence, developing its customer acquisition capabilities, and supporting its evolving marketing requirements.",
          "This long-term association reflects our belief that meaningful business growth comes from consistent strategy, execution, optimisation, and a deep understanding of the client’s business.",
        ],
      },
      {
        title: "Beyond Advertising: A Long-Term Strategic Partnership",
        paragraphs: [
          "At Hypnocis Media, we believe that our responsibility goes beyond managing advertising campaigns.",
          "Every business has different challenges, growth objectives, and market requirements. Our approach is to understand these factors and build marketing strategies that align with the bigger business vision.",
          "Our partnership with Anantsri Infra reflects this philosophy.",
          "From the initial stages of establishing its digital marketing foundation to ongoing performance marketing and strategic consultation, we have worked alongside the business as an extended growth partner.",
          "Rather than focusing exclusively on advertising metrics, our approach has remained centred on helping the business strengthen its market presence and build a structured customer acquisition process.",
        ],
      },
      {
        title: "The Takeaway",
        paragraphs: [
          "We don’t just help businesses run advertisements. We help build their digital foundations, establish their marketing direction, and create growth opportunities through strategic execution.",
          "Anantsri Infra represents our approach to long-term partnerships: getting involved early, understanding the business from the ground up, and supporting its growth journey through consistent digital marketing and performance-driven strategies.",
        ],
      },
    ],
  },
  {
    slug: "repair-on-the-go",
    client: "Repair On The Go",
    industry: "Mobile Repair & Consumer Services",
    location: "Dehradun, Uttarakhand, India",
    website: "repaironthego.in",
    services: [
      "Digital Marketing Strategy",
      "Performance Marketing",
      "Meta Ads Management",
      "Customer Acquisition & Growth Consultation",
    ],
    engagement: "Long-Term Growth Partnership",
    title: "Repair On The Go: Transforming Digital Presence into Customer Acquisition",
    summary:
      "Formulated a doorstep-first digital marketing strategy and Meta advertising framework to generate high-intent repair bookings and educate customers on home device servicing in Dehradun.",
    sections: [
      {
        title: "The Business: Bringing Mobile Repair Services to Customers’ Doorsteps",
        paragraphs: [
          "In today’s fast-paced world, smartphones have become an essential part of everyday life. Whether it’s a broken screen, a deteriorating battery, or a charging issue, a malfunctioning phone can disrupt both personal and professional routines.",
          "However, getting a smartphone repaired often involves visiting repair shops, waiting in queues, dealing with uncertain pricing, and spending valuable time.",
          "Repair On The Go was built around a simple but powerful idea: Why should customers visit a repair shop when professional repair services can come directly to them?",
          "The company offers convenient doorstep smartphone repair services, allowing customers to get their devices serviced at their homes or workplaces.",
          "With services ranging from screen and battery replacements to other hardware repairs, Repair On The Go aims to make smartphone servicing more convenient, transparent, and accessible.",
          "Hypnocis Media has been associated with the brand for a considerable period, working as its digital marketing and growth partner.",
        ],
      },
      {
        title: "The Challenge: Reaching Customers at the Right Moment",
        paragraphs: [
          "Unlike traditional retail businesses, repair service companies operate in a demand-driven market.",
          "Customers generally look for repair services when they encounter an immediate problem with their devices. This makes reaching the right audience at the right time particularly important.",
          "For Repair On The Go, the marketing objective was to strengthen its digital presence and create awareness about a relatively convenient service model: professional smartphone repairs without visiting a physical repair shop.",
          "The broader marketing challenges included:",
        ],
        bulletPoints: [
          "Building awareness about doorstep mobile repair services.",
          "Educating potential customers about the convenience of home-based repairs.",
          "Reaching smartphone users actively looking for repair solutions.",
          "Generating relevant service enquiries and customer bookings.",
          "Establishing trust around repair quality, pricing, and service reliability.",
          "Creating a digital customer acquisition channel to support business growth.",
        ],
      },
      {
        title: "Our Approach: Building a Performance-Driven Marketing Strategy",
        paragraphs: [
          "At Hypnocis Media, our approach was centred on understanding the business model and identifying how digital marketing could help connect Repair On The Go with potential customers. Rather than treating it like a conventional mobile repair shop, we approached its marketing from the perspective of a convenient, doorstep-first service business.",
          "1. Digital Marketing & Brand Positioning. We focused on communicating the convenience and value proposition of Repair On The Go. The marketing direction highlighted the benefits of doorstep repairs, professional technicians, quality replacement parts, transparent pricing, and reduced customer effort. The objective was to help potential customers understand why the service was a convenient alternative to traditional repair shops.",
          "2. Performance Marketing & Customer Acquisition. We leveraged paid digital advertising to help Repair On The Go reach potential customers and generate service enquiries. Our performance marketing approach focused on connecting relevant audiences with the company’s repair offerings and encouraging them to enquire or book a service.",
          "3. Service-Focused Campaign Strategies. Different smartphone problems require different solutions. A customer looking for a screen replacement has different requirements from someone experiencing battery or charging issues. We structured our marketing approach around the company’s service categories, helping communicate relevant solutions to potential customers based on their requirements.",
          "4. Continuous Optimisation & Growth Consultation. Digital marketing is not a one-time activity. Our ongoing association with Repair On The Go has involved continuously working on its marketing requirements, evaluating opportunities, and refining strategies to support its evolving business objectives.",
        ],
      },
      {
        title: "The Partnership: Beyond Running Advertising Campaigns",
        paragraphs: [
          "One of the defining aspects of our association with Repair On The Go is its long-term nature.",
          "At Hypnocis Media, we don’t believe in treating every client engagement as an isolated advertising project.",
          "We aim to understand the client’s business model, customer behaviour, operational requirements, and long-term objectives.",
          "Our association with Repair On The Go reflects this approach.",
          "We have continued working alongside the brand, supporting its digital marketing initiatives and helping it explore opportunities to reach more potential customers through online channels.",
        ],
      },
      {
        title: "The Bigger Picture: Making Professional Repair Services More Accessible",
        paragraphs: [
          "Repair On The Go operates in a market where convenience, trust, and service experience play an important role in customer decisions.",
          "Its doorstep-first model addresses a genuine customer inconvenience by bringing smartphone repair services closer to the people who need them.",
          "Through our ongoing marketing partnership, Hypnocis Media aims to support this vision by strengthening the brand’s digital marketing efforts and helping connect its services with the right audience.",
        ],
      },
      {
        title: "The Takeaway",
        paragraphs: [
          "Great marketing starts with understanding the business, identifying what makes it different, and communicating that value to the right audience.",
          "Repair On The Go represents our approach to long-term growth partnerships: combining business understanding, strategic marketing, and performance-driven execution to help service-based businesses reach more customers.",
        ],
      },
    ],
  },
];

export interface CaseStudyItem {
  slug: string;
  service: string;
  clientName: string;
  result: string;
  thumbGradient: string;
}

export interface CaseStudiesContent {
  tag: string;
  title: string;
  studies: CaseStudyItem[];
}

export const caseStudiesContent: CaseStudiesContent = {
  tag: "Featured case studies",
  title: "Real growth journeys built together",
  studies: [
    {
      slug: "go-travelian",
      service: "Performance Marketing & Meta Ads",
      clientName: "Go Travelian",
      result: "From ₹5,000 first-month ad spend to several lakhs in monthly advertising investment.",
      thumbGradient: "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
    },
    {
      slug: "anantsri-infra",
      service: "Real Estate Growth & Lead Generation",
      clientName: "Anantsri Infra",
      result: "Digital marketing foundation and qualified buyer pipeline established from the ground up.",
      thumbGradient: "linear-gradient(135deg, #F0FDF4, #DCFCE7)",
    },
    {
      slug: "repair-on-the-go",
      service: "Consumer Services & Customer Acquisition",
      clientName: "Repair On The Go",
      result: "Doorstep smartphone repair customer acquisition model built through paid advertising.",
      thumbGradient: "linear-gradient(135deg, #FFFBEB, #FEF3C7)",
    },
  ],
};
