export interface PricingConfig {
  tag: string;
  title: string;
  introHeading: string;
  introParagraphs: string[];
  ctaLabel: string;
  adSpendNotice: string;
}

export const pricingConfig: PricingConfig = {
  tag: "Plans and pricing",
  title: "Custom Growth Plans Built Around Your Goals",
  introHeading: "No fixed packages. Every plan is custom.",
  introParagraphs: [
    "Every business has different goals, budgets, and acquisition channels. We build a custom plan for each client instead of selling fixed packages.",
    "The cost depends on the services you need, the scale of your campaigns, and the effort involved. Once we understand your requirements, we send you a clear proposal with a transparent fee breakdown.",
    "Requesting a custom plan and the discussion that follows are free. Nothing is binding until you sign an agreement with us.",
  ],
  ctaLabel: "Get a Custom Plan",
  adSpendNotice:
    "Ad spend is paid directly by you to advertising platforms (such as Meta and Google) and is separate from our fees.",
};
