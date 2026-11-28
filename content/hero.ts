export interface HeroStat {
  label: string;
  value?: string;
}

export interface HeroContent {
  pillBadge: string;
  headline: {
    prefix: string;
    gradient: string;
  };
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  features: string[];
  previewCard: {
    title: string;
    caption: string;
    liveBadge?: string;
    stats: HeroStat[];
    floatingBadge: string;
  };
}

export const heroContent: HeroContent = {
  pillBadge: "Web · Performance · Meta Ads · Social · AI",
  headline: {
    prefix: "Turn attention into ",
    gradient: "loyal customers.",
  },
  description:
    "Beautiful websites and data-driven campaigns that grow your brand steadily, with reporting you can actually understand.",
  primaryCta: {
    label: "Get a free audit",
    href: "#contact",
  },
  secondaryCta: {
    label: "See our work",
    href: "#work",
  },
  features: [
    "Transparent reporting",
    "Dedicated team",
    "Performance-first",
  ],
  previewCard: {
    title: "Growth overview",
    caption: "Illustrative",
    stats: [
      { label: "Leads" },
      { label: "ROAS" },
    ],
    floatingBadge: "New lead received",
  },
};
