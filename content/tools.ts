export interface FreeToolsContent {
  tag: string;
  title: string;
  description: string;
  adBudgetCalculator: {
    title: string;
    description: string;
    budgetLabel: string;
    cplLabel: string;
    conversionRateLabel: string;
    aovLabel: string;
    leadsLabel: string;
    salesLabel: string;
    revenueLabel: string;
    disclaimer: string;
  };
  roasCalculator: {
    title: string;
    description: string;
    spendLabel: string;
    revenueLabel: string;
    marginLabel: string;
    ordersLabel: string;
    roasLabel: string;
    breakEvenRoasLabel: string;
    netProfitLabel: string;
    costPerOrderLabel: string;
    disclaimer: string;
  };
}

export const freeToolsContent: FreeToolsContent = {
  tag: "Free growth tools",
  title: "Interactive planning calculators",
  description:
    "Test your campaign unit economics and break-even thresholds with transparent, formula-driven calculators.",
  adBudgetCalculator: {
    title: "Ad Budget & ROI Calculator",
    description: "Estimate lead volumes, customer acquisition, and potential revenue based on your budget.",
    budgetLabel: "Monthly Ad Budget (₹)",
    cplLabel: "Est. Cost Per Lead (CPL) (₹)",
    conversionRateLabel: "Lead-to-Sale Conversion Rate (%)",
    aovLabel: "Average Order Value (AOV) (₹) (Optional)",
    leadsLabel: "Estimated Leads",
    salesLabel: "Estimated Sales",
    revenueLabel: "Estimated Revenue",
    disclaimer:
      "Figures shown are planning estimates only and do not guarantee results. Actual CPL and conversion rates vary by industry, audience, and offer quality.",
  },
  roasCalculator: {
    title: "ROAS & Break-Even Calculator",
    description: "Calculate your true return on ad spend, break-even threshold, and net profit after ad costs.",
    spendLabel: "Total Ad Spend (₹)",
    revenueLabel: "Attributed Revenue from Ads (₹)",
    marginLabel: "Gross Profit Margin (%)",
    ordersLabel: "Total Orders Attributed (Optional)",
    roasLabel: "Return on Ad Spend (ROAS)",
    breakEvenRoasLabel: "Break-Even ROAS",
    netProfitLabel: "Profit / Loss After Ad Spend",
    costPerOrderLabel: "Cost Per Order (CPO)",
    disclaimer:
      "Formulas: ROAS = Revenue ÷ Ad Spend · Break-Even ROAS = 1 ÷ Profit Margin · Profit/Loss = (Revenue × Profit Margin) − Ad Spend · Cost Per Order = Ad Spend ÷ Orders.",
  },
};
