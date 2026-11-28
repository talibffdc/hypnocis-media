import { LegalDocument } from "./privacy";

export const disclaimerContent: LegalDocument = {
  title: "Disclaimer",
  badge: "Legal Notice & Limitations",
  lastUpdated: "23 November 2026",
  effectiveDate: "23 November 2026",
  summary:
    "Content on this website, including blogs, guides, tools and calculators, is for general information. It is not legal, financial, tax or other professional advice.",
  sections: [
    {
      id: "general-information",
      title: "General information only",
      content: [
        "Content on this website, including blogs, guides, tools and calculators, is for general information. It is not legal, financial, tax or other professional advice.",
      ],
    },
    {
      id: "no-guarantee-of-results",
      title: "No guarantee of results",
      content: [
        "Case studies, testimonials and statistics show results achieved for specific clients and are not a promise or a typical outcome. Your results will vary.",
      ],
    },
    {
      id: "estimates",
      title: "Estimates",
      content: [
        "Outputs from our tools and calculators are estimates only.",
      ],
    },
    {
      id: "third-party-platforms-and-links",
      title: "Third-party platforms and links",
      content: [
        "We do not control and are not responsible for third-party websites, platforms or tools, and a link is not an endorsement. All trademarks belong to their owners, and we are not affiliated with Google, Meta or any other platform unless we say so.",
      ],
    },
    {
      id: "accuracy",
      title: "Accuracy",
      content: [
        "We try to keep the website accurate and up to date, but it may contain errors or become outdated, and we make no warranty about it. You use the information at your own risk.",
      ],
    },
    {
      id: "limitation",
      title: "Limitation",
      content: [
        "To the extent permitted by law, we are not liable for any loss arising from your reliance on this website.",
      ],
    },
    {
      id: "changes",
      title: "Changes",
      content: [
        "We may update this disclaimer at any time by posting a new version here.",
      ],
    },
  ],
};
