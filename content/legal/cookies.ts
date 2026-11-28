import { LegalDocument } from "./privacy";

export interface CookieItem {
  name: string;
  provider: string;
  category: "Necessary" | "Analytics" | "Marketing";
  purpose: string;
  duration: string;
  type: "First-Party Cookie" | "Local Storage" | "Third-Party Cookie";
  status: "Active" | "Prospective / Gated";
}

export const activeCookiesList: CookieItem[] = [
  {
    name: "hypnocis_cookie_consent",
    provider: "Hypnocis Media (First-Party)",
    category: "Necessary",
    purpose:
      "Stores your cookie consent preferences, chosen categories, schema version, and timestamp under DPDPA requirements.",
    duration: "180 Days (6 Months)",
    type: "First-Party Cookie",
    status: "Active",
  },
  {
    name: "preferred_currency",
    provider: "Hypnocis Media (First-Party)",
    category: "Necessary",
    purpose:
      "Stores your selected currency preference for ad-spend figures in the Results section (persisted only with consent).",
    duration: "Persistent",
    type: "Local Storage",
    status: "Active",
  },
  {
    name: "_ga, _ga_<container-id>",
    provider: "Google Analytics",
    category: "Analytics",
    purpose:
      "Calculates visitor, session, and campaign metrics to measure website performance. Gated; loads only after affirmative Analytics consent.",
    duration: "13 Months / 2 Years",
    type: "Third-Party Cookie",
    status: "Prospective / Gated",
  },
  {
    name: "_fbp",
    provider: "Meta Pixel",
    category: "Marketing",
    purpose:
      "Used by Meta to measure advertising conversion effectiveness and deliver tailored digital ad campaigns. Gated; loads only after affirmative Marketing consent.",
    duration: "90 Days (3 Months)",
    type: "Third-Party Cookie",
    status: "Prospective / Gated",
  },
];

export const cookiePolicyContent: LegalDocument = {
  title: "Cookie Policy",
  badge: "Cookie Governance & Privacy",
  lastUpdated: "23 November 2026",
  effectiveDate: "23 November 2026",
  summary:
    "This Cookie Policy explains what cookies and local storage technologies are used on hypnocismedia.com by Hypnocis Ventures Pvt. Ltd., how they function, and how you can manage or withdraw your consent at any time.",
  sections: [
    {
      id: "what-are-cookies",
      title: "1. What Are Cookies and Local Storage?",
      content: [
        "Cookies are small text files placed on your device by websites you visit. They are widely used to make websites function efficiently, remember your preferences, and provide analytical telemetry to site owners.",
        "Local Storage is an HTML5 technology that allows websites to store small pieces of data locally within your browser with no expiration date, unless cleared by the user or programmatically.",
      ],
    },
    {
      id: "categories",
      title: "2. Cookie Categories We Employ",
      content: [
        "In compliance with the Digital Personal Data Protection Act, 2023 (DPDPA) and international privacy frameworks, we classify all cookies into three clear, transparent categories:",
        "• Necessary Cookies: Strictly required for essential site operations, network security, and storing your consent choices. These cannot be disabled.",
        "• Analytics Cookies: Collect aggregated, anonymous metrics regarding page visits, bounce rates, and traffic sources to help us improve performance.",
        "• Marketing Cookies: Used to evaluate digital ad campaign effectiveness and conversion tracking across advertising platforms (such as Meta and Google).",
      ],
    },
    {
      id: "table",
      title: "3. Complete Inventory of Active & Prospective Cookies",
      content: [
        "The following table details every first-party cookie or local storage item set by this website, as well as prospective third-party cookies that remain strictly gated behind your affirmative consent:",
      ],
    },
    {
      id: "manage",
      title: "4. Managing and Withdrawing Your Cookie Consent",
      content: [
        "Under Section 6(4) of the DPDPA 2023, you have the right to withdraw or modify your consent at any time as easily as it was given.",
        "You can reopen our Cookie Preferences Manager at any time by clicking the 'Cookie settings' link in the footer of any page, or by clicking the button below:",
      ],
    },
    {
      id: "browser-controls",
      title: "5. Browser-Level Cookie Management",
      content: [
        "Most web browsers permit you to manage cookie settings through their options or preferences menus. You can configure your browser to reject all cookies, notify you when a cookie is issued, or delete existing cookies:",
        "• Google Chrome: Settings > Privacy and Security > Third-party cookies",
        "• Apple Safari: Settings > Safari > Advanced > Block All Cookies",
        "• Mozilla Firefox: Options > Privacy & Security > Cookies and Site Data",
        "• Microsoft Edge: Settings > Cookies and site permissions > Manage and delete cookies",
        "Please note that disabling strictly necessary cookies may impact the proper rendering and functionality of our website.",
      ],
    },
    {
      id: "contact",
      title: "6. Questions Regarding Our Cookie Practices",
      content: [
        "If you have questions regarding this Cookie Policy or our data protection measures, please reach out to our Grievance Officer at atharv05p@gmail.com or write to our registered office at 124, Palampur 2231, Aima, Palampur, Kangra, Himachal Pradesh, India, 176061.",
      ],
    },
  ],
};
