export interface WhyUsItem {
  title: string;
  description: string;
}

export interface WhyUsContent {
  tag: string;
  title: string;
  items: WhyUsItem[];
}

export const whyUsContent: WhyUsContent = {
  tag: "Why choose us",
  title: "Built on clarity and results",
  items: [
    {
      title: "Performance-first",
      description: "Every decision is tied to leads and revenue.",
    },
    {
      title: "Transparent reporting",
      description: "Simple dashboards, honest numbers, no jargon.",
    },
    {
      title: "Dedicated team",
      description: "One point of contact who knows your brand.",
    },
    {
      title: "Design + marketing",
      description: "Website and ads built together, so nothing leaks.",
    },
  ],
};
