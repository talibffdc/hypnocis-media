export interface ResultStat {
  id: string;
  value: number;
  decimals?: number;
  prefix: string;
  suffix: string;
  label: string;
  isCurrencySpend?: boolean;
}

export interface ResultsContent {
  tagline: string;
  stats: ResultStat[];
  footnoteText: string;
}

export const resultsContent: ResultsContent = {
  tagline: "Our results in numbers",
  stats: [
    {
      id: "brands",
      value: 150,
      decimals: 0,
      prefix: "",
      suffix: "+",
      label: "Brands served",
    },
    {
      id: "spend",
      value: 50,
      decimals: 0,
      prefix: "₹",
      suffix: " Cr+",
      label: "Ad spend managed",
      isCurrencySpend: true,
    },
    {
      id: "roas",
      value: 7.5,
      decimals: 1,
      prefix: "",
      suffix: "x",
      label: "Average ROAS",
    },
    {
      id: "retention",
      value: 78,
      decimals: 0,
      prefix: "",
      suffix: "%",
      label: "Client retention",
    },
  ],
  footnoteText:
    "Figures reflect Hypnocis Media's own client and campaign records. Results vary by client and are not a guarantee.",
};
