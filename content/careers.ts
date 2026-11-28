export interface CareersContent {
  tag: string;
  heroTitle: string;
  heroSubtitle: string;
  noOpeningsMessage: string;
  internship: {
    title: string;
    description: string;
  };
}

export const careersContent: CareersContent = {
  tag: "Careers at Hypnocis Media",
  heroTitle: "Work with Hypnocis Media",
  heroSubtitle:
    "We partner with growing brands to build their digital foundations, execute disciplined performance marketing, and scale customer acquisition.",
  noOpeningsMessage:
    "There are no open positions right now. New openings will be announced here soon.",
  internship: {
    title: "Internship Opportunities",
    description:
      "We offer internships. The stipend depends on the candidate's skills and performance. Apply using the form below.",
  },
};
