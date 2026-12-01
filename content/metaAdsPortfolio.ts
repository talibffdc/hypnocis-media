export type PortfolioCurrency = "INR" | "USD";

export type PortfolioCategory =
  | "real_estate"
  | "ecommerce_d2c"
  | "healthcare_wellness"
  | "services_travel_other";

export interface SampleCampaignRow {
  name: string;
  result: number;
  resultType: string;
  costPerResult?: number;
  currency?: PortfolioCurrency;
  amountSpent?: number;
  impressions?: number;
  reach?: number;
  frequency?: number;
}

export interface AccountLevelTotals {
  campaignCount: number;
  totalAmountSpent: {
    value: number;
    currency: PortfolioCurrency;
  };
  totalImpressions: number;
  totalReach?: number;
}

export interface MetaAdsClientPortfolio {
  slug: string;
  brand: string;
  website?: string;
  caseStudySlug?: string;
  industry: string;
  category: PortfolioCategory;
  accountSummary?: AccountLevelTotals;
  sampleCampaigns: SampleCampaignRow[];
}

export const portfolioCategories: { id: "all" | PortfolioCategory; label: string }[] = [
  { id: "all", label: "All Sectors (20)" },
  { id: "real_estate", label: "Real Estate & Property" },
  { id: "ecommerce_d2c", label: "E-commerce, Fitness & D2C" },
  { id: "healthcare_wellness", label: "Healthcare & Wellness" },
  { id: "services_travel_other", label: "Finance, Travel & Services" },
];

export const metaAdsPortfolio: MetaAdsClientPortfolio[] = [
  {
    slug: "powermax-fitness",
    brand: "Powermax Fitness",
    website: "https://www.powermaxfitness.net/home.html",
    industry: "Fitness equipment",
    category: "ecommerce_d2c",
    accountSummary: {
      campaignCount: 854,
      totalAmountSpent: {
        value: 5866691.61,
        currency: "INR",
      },
      totalImpressions: 671448993,
    },
    sampleCampaigns: [
      {
        name: "Influencers & Celebs - Awareness - Website Visit",
        result: 55926197,
        resultType: "Reach",
        costPerResult: 24.98,
        currency: "INR",
        amountSpent: 278386.09,
        impressions: 167328200,
      },
      {
        name: "Post: The standard you set for your gym begins…",
        result: 248005,
        resultType: "ThruPlays",
        costPerResult: 0.11,
        currency: "INR",
        amountSpent: 26241.66,
        impressions: 2360166,
      },
    ],
  },
  {
    slug: "maxus-builder",
    brand: "Maxus Builder",
    website: "https://www.maxusbuilder.com/",
    industry: "Luxury real estate and heritage hospitality",
    category: "real_estate",
    accountSummary: {
      campaignCount: 164,
      totalAmountSpent: {
        value: 1617845.54,
        currency: "INR",
      },
      totalImpressions: 23904473,
      totalReach: 7197547,
    },
    sampleCampaigns: [
      {
        name: "French Mansion lead Generation Campaign",
        result: 1136,
        resultType: "Leads (Form)",
        costPerResult: 198.4,
        currency: "INR",
        amountSpent: 225384.34,
        impressions: 1299928,
        reach: 233110,
      },
      {
        name: "High Intent Lead Generation Campaign - Interest Based",
        result: 486,
        resultType: "Leads (Form)",
        costPerResult: 404.99,
        currency: "INR",
        amountSpent: 196827.56,
        impressions: 1343499,
        reach: 291767,
      },
      {
        name: "High Intent Lead Generation Campaign - Job Titles",
        result: 416,
        resultType: "Leads (Form)",
        costPerResult: 444.12,
        currency: "INR",
        amountSpent: 184753.15,
        impressions: 866274,
        reach: 206491,
      },
      {
        name: "Mandawa Kothi Lead Generation",
        result: 1112,
        resultType: "Leads (Form)",
        costPerResult: 121.09,
        currency: "INR",
        amountSpent: 134647.95,
        impressions: 525697,
        reach: 143909,
      },
      {
        name: "Icurus trillium",
        result: 806,
        resultType: "Messaging conversations",
        costPerResult: 157.32,
        currency: "INR",
        amountSpent: 126801.18,
        impressions: 1396002,
        reach: 345480,
      },
      {
        name: "WM - Copy",
        result: 2375,
        resultType: "Messaging conversations",
        costPerResult: 47.7,
        currency: "INR",
        amountSpent: 113298.07,
        impressions: 1548845,
        reach: 511586,
      },
    ],
  },
  {
    slug: "damac",
    brand: "DAMAC",
    website: "https://promotions.damacproperties.com/",
    industry: "Luxury real estate",
    category: "real_estate",
    sampleCampaigns: [
      {
        name: "Damac Island | UAE Instant Form Lead…",
        result: 244,
        resultType: "Messaging conversations",
        reach: 197701,
        frequency: 1.23,
        costPerResult: 8.45,
        currency: "USD",
      },
      {
        name: "Damac | UAE Instant Form Lead Campaign…",
        result: 3,
        resultType: "Leads (Form)",
        reach: 947,
        frequency: 1.38,
        costPerResult: 117.41,
        currency: "USD",
      },
    ],
  },
  {
    slug: "anantsri-infra",
    brand: "Anantsri Infra",
    caseStudySlug: "anantsri-infra",
    industry: "Real estate developer / consultancy",
    category: "real_estate",
    sampleCampaigns: [
      {
        name: "Anantsri | Shivan’s Luxury Instant…",
        result: 88,
        resultType: "as displayed in Ads Manager",
        reach: 12092,
        impressions: 24703,
      },
      {
        name: "Anantsri | R3 Plots Instant Form…",
        result: 185,
        resultType: "Leads (Form)",
        reach: 41197,
        impressions: 92065,
      },
    ],
  },
  {
    slug: "terratip",
    brand: "Terratip",
    website: "https://www.terratip.com/",
    industry: "Technology-enabled land / property platform",
    category: "real_estate",
    sampleCampaigns: [
      {
        name: "Terra Tip | Refer & Earn…",
        result: 1497,
        resultType: "Messaging conversations",
        frequency: 1.25,
        costPerResult: 312.18,
        currency: "INR",
      },
    ],
  },
  {
    slug: "the-first-planet",
    brand: "The First Planet",
    website: "https://www.thefirstplanet.com/",
    industry: "Property listings",
    category: "real_estate",
    sampleCampaigns: [
      {
        name: "First Planet R…",
        result: 7,
        resultType: "as displayed in Ads Manager",
        reach: 5554,
        frequency: 1.81,
        costPerResult: 3273.76,
        currency: "INR",
      },
      {
        name: "First Planet R…",
        result: 3,
        resultType: "as displayed in Ads Manager",
        reach: 296,
        frequency: 1.21,
        costPerResult: 761.62,
        currency: "INR",
      },
    ],
  },
  {
    slug: "the-little-trunk",
    brand: "The Little Trunk",
    website: "https://thelittletrunk.com/",
    industry: "Kids clothing ecommerce",
    category: "ecommerce_d2c",
    sampleCampaigns: [
      {
        name: "VLTG: Bestsellers With IN…",
        result: 134,
        resultType: "Website purchases",
        costPerResult: 2928.96,
        currency: "INR",
      },
      {
        name: "VLGV-Adv+shopping-Cam…",
        result: 83,
        resultType: "Website purchases",
        costPerResult: 2900.72,
        currency: "INR",
      },
      {
        name: "Advantage+ Bestsellers 2…",
        result: 66,
        resultType: "Website purchases",
        costPerResult: 2644.17,
        currency: "INR",
      },
    ],
  },
  {
    slug: "gurez",
    brand: "Gurez",
    website: "https://gurez.com/",
    industry: "Packaging, personal care and everyday essentials",
    category: "ecommerce_d2c",
    sampleCampaigns: [
      {
        name: "Packaging Boxes Carousel",
        result: 172,
        resultType: "Website purchases",
        reach: 37877,
        frequency: 4.72,
      },
      {
        name: "3 Ply White Cardboard",
        result: 266,
        resultType: "Website purchases",
        reach: 168631,
        frequency: 2.4,
      },
    ],
  },
  {
    slug: "dr-venture",
    brand: "Dr. Venture",
    website: "https://drventure.in/",
    industry: "Wellness products",
    category: "ecommerce_d2c",
    sampleCampaigns: [
      {
        name: "Dr Venture - CBO900/E (SCALE-1) X (MXV)",
        result: 58,
        resultType: "Website purchases",
      },
      {
        name: "Dr Venture - CBO820/E (SCALE-1) X LIVER CARE",
        result: 89,
        resultType: "Website purchases",
      },
    ],
  },
  {
    slug: "popup-kids",
    brand: "Popup Kids",
    website: "https://popupkids.in/",
    industry: "Kids products and lifestyle ecommerce",
    category: "ecommerce_d2c",
    sampleCampaigns: [
      {
        name: "Popup Kids | Sales Campaign | 13/01/2026",
        result: 1526,
        resultType: "as displayed in Ads Manager",
        frequency: 1.39,
      },
    ],
  },
  {
    slug: "creative-packers",
    brand: "Creative Packers",
    website: "https://creativepackers.shop/",
    industry: "Packaging and moving / gift packaging",
    category: "ecommerce_d2c",
    sampleCampaigns: [
      {
        name: "Creative Packers | WhatsApp Wholesale Lead Generation Campaign…",
        result: 175,
        resultType: "Messaging conversations",
        reach: 68318,
        frequency: 1.1,
      },
    ],
  },
  {
    slug: "fincrest-india",
    brand: "Fincrest India",
    website: "https://fincrestindia.com/",
    industry: "Financial services",
    category: "services_travel_other",
    sampleCampaigns: [
      {
        name: "Fincrest India Instant Form campaign",
        result: 991,
        resultType: "Leads (Form)",
        reach: 17645,
        costPerResult: 16.04,
        currency: "INR",
        amountSpent: 15894.31,
      },
    ],
  },
  {
    slug: "jivdani-hospital",
    brand: "Jivdani Hospital",
    website: "https://jivdanihospital.com/",
    industry: "Hospital / healthcare",
    category: "healthcare_wellness",
    sampleCampaigns: [
      {
        name: "Jivdani Hospital campaign",
        result: 696,
        resultType: "Calls placed",
        reach: 187745,
        costPerResult: 16.28,
        currency: "INR",
        amountSpent: 11330.91,
      },
    ],
  },
  {
    slug: "calyx-skin-lab",
    brand: "Calyx Skin Lab",
    website: "https://www.calyxskinlab.com/",
    industry: "Aesthetic and dermatology clinic",
    category: "healthcare_wellness",
    sampleCampaigns: [
      {
        name: "Calyx Skin Lab | LHR Instant Form Lead Campaign | 23/04/2026",
        result: 26,
        resultType: "Leads (Form)",
        costPerResult: 2323.67,
        currency: "INR",
      },
      {
        name: "Calyx Skin Lab | IV Instant Form Lead Campaign | 21/04/2026",
        result: 66,
        resultType: "Leads (Form)",
        costPerResult: 2214.58,
        currency: "INR",
      },
    ],
  },
  {
    slug: "little-ninja-gym",
    brand: "Little Ninja Gym",
    website: "https://littleninjagym.com/",
    industry: "Children’s fitness and activity centre",
    category: "healthcare_wellness",
    sampleCampaigns: [
      {
        name: "Post: From a dream to 365 days of Ninjas in training!",
        result: 54,
        resultType: "as displayed in Ads Manager",
        reach: 8031,
      },
    ],
  },
  {
    slug: "rks-tint-and-tire",
    brand: "RK’s Tint & Tire",
    website: "https://www.rktintandtire.com/",
    industry: "Automotive styling, tint and tire services",
    category: "services_travel_other",
    sampleCampaigns: [
      {
        name: "CERAMIC TINT - $99 Graphic (May 2026)",
        result: 416,
        resultType: "as displayed in Ads Manager",
        reach: 2637,
        frequency: 1.42,
      },
      {
        name: "Ceramic Tint $99 - May 2026",
        result: 19,
        resultType: "as displayed in Ads Manager",
        reach: 2658,
        frequency: 1.66,
      },
    ],
  },
  {
    slug: "vastu-by-anchal",
    brand: "Vastu by Anchal",
    website: "https://vastubyanchal.com/",
    industry: "Vastu consultation",
    category: "services_travel_other",
    sampleCampaigns: [
      {
        name: "Vastu by Anchal | Instant Form Lead Campaign…",
        result: 2,
        resultType: "Leads (Form)",
      },
      {
        name: "Vastu by Anchal | UAE WhatsApp Lead Campaign…",
        result: 757,
        resultType: "as displayed in Ads Manager",
      },
    ],
  },
  {
    slug: "gangasagar-tourism",
    brand: "Gangasagar Tourism",
    website: "https://www.gangasagar.in/",
    industry: "Pilgrimage and spiritual tourism",
    category: "services_travel_other",
    sampleCampaigns: [
      {
        name: "12/01/2026 · Pr…",
        result: 1351,
        resultType: "as displayed in Ads Manager",
        reach: 23877,
        impressions: 37824,
      },
    ],
  },
  {
    slug: "go-travelian",
    brand: "Go Travelian",
    website: "https://gotravellian.com/",
    caseStudySlug: "go-travelian",
    industry: "Travel services",
    category: "services_travel_other",
    sampleCampaigns: [
      {
        name: "Instagram post: Are we feeling a bit strange…",
        result: 10,
        resultType: "as displayed in Ads Manager",
        reach: 1784,
        frequency: 1.0,
      },
    ],
  },
  {
    slug: "eldearly",
    brand: "Eldearly",
    website: "https://giving.classy.org/campaign/605198/donate",
    industry: "Elderly care fundraising",
    category: "services_travel_other",
    sampleCampaigns: [
      {
        name: "Eldearly Donation Campaign | 13/11/2025",
        result: 13,
        resultType: "as displayed in Ads Manager",
        reach: 349719,
        frequency: 1.74,
        costPerResult: 48.17,
        currency: "USD",
      },
    ],
  },
];

export function formatPortfolioCurrency(
  amount: number,
  currency: PortfolioCurrency = "INR"
): string {
  const hasDecimals = amount % 1 !== 0;
  if (currency === "USD") {
    return (
      "$" +
      new Intl.NumberFormat("en-US", {
        minimumFractionDigits: hasDecimals ? 2 : 0,
        maximumFractionDigits: 2,
      }).format(amount) +
      " USD"
    );
  }
  return (
    "₹" +
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: 2,
    }).format(amount)
  );
}

export function formatPortfolioInteger(num: number): string {
  return new Intl.NumberFormat("en-IN").format(num);
}
