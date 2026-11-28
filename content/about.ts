export interface AboutContent {
  tag: string;
  title: string;
  brandStatement: string;
  story: {
    heading: string;
    paragraphs: string[];
  };
  founder: {
    name: string;
    role: string;
    initials: string;
    quote: string;
  };
  ownershipStatement: string;
}

export const aboutContent: AboutContent = {
  tag: "About Hypnocis Media",
  title: "Building growth through action and experience",
  brandStatement:
    "We are a digital marketing agency partnering with growing brands to build their digital foundations, execute disciplined performance marketing, and scale customer acquisition.",
  story: {
    heading: "Our story",
    paragraphs: [
      "Hypnocis Media started with a startup that did not make it.",
      "In 2023, two co-founders set out to build a HealthTech company to make a real difference to everyday Indians. Alongside it, we helped businesses with performance marketing.",
      "When the company ran short of funds, a well-known investment firm offered ₹1 crore. After reading the term sheet closely, we found clauses that conflicted with our long-term vision for the company, and we turned the offer down. Further funding never came, and we eventually closed the company.",
      "It was one of the hardest moments of our lives. But something unexpected happened. Businesses we had helped began reaching out to us directly. What felt like the end of one journey became the start of another, and that is how Hypnocis Media was born.",
      "Today we are building again, with more experience, more clarity and a much better understanding of what it takes to grow a business. The biggest lesson we carry with us: clarity does not come before action. It comes from action.",
    ],
  },
  founder: {
    name: "Harsha Pandey",
    role: "CEO and Co-founder, Hypnocis Media",
    initials: "HP",
    quote:
      "Most people wait for the perfect plan, the perfect timing or the perfect opportunity. In my experience, growth happens when you move first and work things out along the way. The startup I built with my co-founder Atharv Pathak did not survive, but the lesson did, and it shaped how we work with every client: start early, stay close to the business, and keep improving.",
  },
  ownershipStatement:
    "Hypnocis Media is owned by Hypnocis Ventures Pvt. Ltd. (CIN: U73100HP2026PTC013085), 124, Palampur 2231, Aima, Palampur, Kangra, Himachal Pradesh, India, 176061.",
};
