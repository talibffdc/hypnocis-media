export interface FooterColumnLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterColumnLink[];
}

export interface FooterContent {
  brandName: string;
  tagline: string;
  ownerEntity: string;
  legalInfo: string;
  columns: {
    services: FooterColumn;
    industries: FooterColumn;
    company: FooterColumn;
    legal: FooterColumn;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  socialLinks: FooterColumnLink[];
  copyright: string;
}

export const footerContent: FooterContent = {
  brandName: "Hypnocis Media",
  tagline: "Performance marketing, web engineering, and AI automation for ambitious brands.",
  ownerEntity: "Hypnocis Media is owned by Hypnocis Ventures Pvt. Ltd.",
  legalInfo:
    "CIN: U73100HP2026PTC013085 · Registered Office: 124, Palampur 2231, Aima, Palampur, Kangra, Himachal Pradesh, India, 176061",
  contact: {
    email: "hypnocismedia@gmail.com",
    phone: "+91 80919 55857",
    address: "124, Palampur 2231, Aima, Palampur, Kangra, Himachal Pradesh, India, 176061",
  },
  columns: {
    services: {
      title: "Services",
      links: [
        { label: "Performance Marketing", href: "/services/performance-marketing" },
        { label: "Web Development", href: "/services/web-development" },
        { label: "App Development", href: "/services/app-development" },
        { label: "AI & Automation", href: "/services/ai-automation" },
        { label: "SEO", href: "/services/seo" },
        { label: "Video Editing", href: "/services/video-editing" },
        { label: "Growth Consultancy", href: "/services/growth-consultancy" },
        { label: "Funnel Creation", href: "/services/funnel-creation" },
      ],
    },
    industries: {
      title: "Industries",
      links: [
        { label: "All Industries Overview", href: "/industries" },
        { label: "Travel & Tourism", href: "/industries/travel-and-tourism" },
        { label: "Real Estate", href: "/industries/real-estate" },
        { label: "Consumer Services (Mobile Repair)", href: "/industries/consumer-services" },
        { label: "E-commerce", href: "/industries/e-commerce" },
        { label: "D2C Brands", href: "/industries/d2c-brands" },
        { label: "Healthcare & Clinics", href: "/industries/healthcare" },
        { label: "Wellness & Fitness", href: "/industries/wellness" },
        { label: "Education & EdTech", href: "/industries/education" },
        { label: "Restaurants & Cafes", href: "/industries/restaurants-cafes" },
        { label: "Local Services", href: "/industries/local-services" },
        { label: "Fashion & Lifestyle", href: "/industries/fashion-lifestyle" },
        { label: "B2B Manufacturing", href: "/industries/manufacturing" },
      ],
    },
    company: {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Blog", href: "/blog" },
        { label: "How We Work", href: "/how-we-work" },
        { label: "Plans and pricing", href: "/pricing" },
        { label: "Careers", href: "/careers" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    legal: {
      title: "Legal & Trust",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Use", href: "/terms" },
        { label: "Refund Policy", href: "/refund-policy" },
        { label: "Performance Disclaimer", href: "/disclaimer" },
        { label: "Grievance Redressal", href: "/grievance-redressal" },
        { label: "Cookie Policy", href: "/cookie-policy" },
      ],
    },
  },
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/hypnocismedia" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/hypnocismedia/home/" },
  ],
  copyright: "© Hypnocis Media",
};
