export interface AiFeatureItem {
  title: string;
  description: string;
}

export interface AiMarketingContent {
  tag: string;
  title: string;
  features: AiFeatureItem[];
}

export const aiMarketingContent: AiMarketingContent = {
  tag: "Marketing in the AI era",
  title: "Smarter marketing, powered by AI",
  features: [
    {
      title: "AI creative testing",
      description: "Test more ads, faster, and keep what wins.",
    },
    {
      title: "WhatsApp automation",
      description: "Instant replies and follow-ups for every lead.",
    },
    {
      title: "Smarter targeting",
      description: "Data-led audiences that improve over time.",
    },
    {
      title: "AI search visibility",
      description: "Be the brand AI assistants recommend.",
    },
  ],
};
