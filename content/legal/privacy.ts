export interface LegalSection {
  id: string;
  title: string;
  content: string[];
  subsections?: {
    title: string;
    content: string[];
  }[];
}

export interface LegalDocument {
  title: string;
  badge: string;
  lastUpdated: string;
  effectiveDate: string;
  summary: string;
  sections: LegalSection[];
}

export const privacyPolicyContent: LegalDocument = {
  title: "Privacy Policy",
  badge: "Legal & Data Protection",
  lastUpdated: "23 November 2026",
  effectiveDate: "23 November 2026",
  summary:
    "This Privacy Policy explains how Hypnocis Ventures Pvt. Ltd. (“Hypnocis Media”, “we”, “us”) collects, uses, shares and protects personal information when you visit our website https://hypnocismedia.com, contact us or use our services. By using our website or sharing information with us, you agree to this policy.",
  sections: [
    {
      id: "information-we-collect",
      title: "5.1 Information we collect",
      content: [
        "Information you give us: name, email, phone or WhatsApp number, business name, job title, website URL, budget and requirements, shared through forms, calls, email, WhatsApp or chat.",
        "Client information: business details, brand assets, creatives, access to ad accounts, social media pages, analytics and other tools, and campaign data and results shared during our services.",
        "Billing information: business name, billing address and GST details needed to issue invoices.",
        "Technical information: IP address, device and browser type, pages visited and time spent, collected through cookies and similar technologies.",
        "Communication records: emails, messages and call notes.",
      ],
    },
    {
      id: "how-we-use-information",
      title: "5.2 How we use information",
      content: [
        "To respond to enquiries and prepare proposals and audits",
        "To deliver, manage and report on our services",
        "To send invoices, service updates and, where you have agreed, newsletters and marketing messages",
        "To improve our website and services through analytics",
        "To comply with the law, prevent fraud and enforce our agreements",
        "To acquire new clients (see 5.3)",
      ],
    },
    {
      id: "use-of-data-to-acquire-new-clients",
      title: "5.3 Use of data to acquire new clients",
      content: [
        "Unless a Non-Disclosure Agreement (NDA) or a confidentiality clause in your agreement says otherwise, we may use the information and data you share with us, and the data that arises from our work together, for our own business development and to acquire new clients. This can include your business name and logo, campaign data and performance results, creatives and content we produced, and your testimonial, in case studies, our portfolio, proposals, presentations, social media and other marketing material. We may also use the contact details you give us in an enquiry to follow up about our services.",
        "If you sign an NDA with us, we use your information only as the NDA permits and not to acquire new clients. To opt out of use in our marketing material or to stop receiving our messages, email hypnocismedia@gmail.com and we will stop from that point onward.",
      ],
    },
    {
      id: "who-we-share-information-with",
      title: "5.4 Who we share information with",
      content: [
        "We do not sell personal information. We share it only with:",
        "Service providers and tools that help us run our business, such as hosting, analytics, CRM, email, communication, project management and accounting tools",
        "Advertising and social media platforms (for example Google and Meta) as needed to run your campaigns",
        "Professional advisers, and authorities when required by law",
        "A successor, if our business is merged or sold",
        "Some of these providers may store data outside India.",
      ],
    },
    {
      id: "cookies",
      title: "5.5 Cookies",
      content: [
        "We use cookies and similar technologies to make the website work, understand how it is used and measure advertising (for example Google Analytics and Meta Pixel). You can manage your choices through our cookie banner and your browser settings.",
      ],
    },
    {
      id: "security-and-retention",
      title: "5.6 Security and retention",
      content: [
        "We use reasonable security safeguards to protect your information, but no method of transmission or storage is completely secure. We keep information only as long as needed for the purposes above, our agreements and legal requirements, and then delete or anonymise it.",
      ],
    },
    {
      id: "your-rights",
      title: "5.7 Your rights",
      content: [
        "You can ask us to give you access to your personal information, correct or update it, erase it, or withdraw your consent, and you can raise a grievance. Email hypnocismedia@gmail.com. Withdrawing consent does not affect processing done before the withdrawal. See our Grievance Redressal page for how complaints are handled.",
      ],
    },
    {
      id: "children",
      title: "5.8 Children",
      content: [
        "Our website and services are not directed at anyone under 18, and we do not knowingly collect their personal information.",
      ],
    },
    {
      id: "third-party-links-and-changes",
      title: "5.9 Third-party links and changes",
      content: [
        "Our website may link to other websites that we do not control, and we are not responsible for their privacy practices. We may update this policy from time to time and will post the new version here with a new date.",
      ],
    },
    {
      id: "contact",
      title: "5.10 Contact",
      content: [
        "Hypnocis Ventures Pvt. Ltd., 124, Palampur 2231, Aima, Palampur, Kangra, Himachal Pradesh, India, 176061. Email: hypnocismedia@gmail.com.",
      ],
    },
    {
      id: "website-and-careers-data",
      title: "Website and careers data",
      content: [
        "Analytics cookies (Google Analytics, Meta Pixel) are loaded only after affirmative user consent via our cookie consent banner.",
        "Form submissions are kept for as long as we need them for the purposes described in this policy, and we delete them when you ask us to.",
        "CVs and resumes are kept on file for recruitment and future roles until you ask us to delete them.",
        "Under applicable Indian law, you have rights to access, correction, erasure, and grievance redressal regarding your personal data. To exercise these rights, submit a request via our Grievance Redressal page (/grievance-redressal) or email hypnocismedia@gmail.com.",
      ],
    },
  ],
};
