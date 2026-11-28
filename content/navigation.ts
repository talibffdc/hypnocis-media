export interface NavDropdownItem {
  title: string;
  description: string;
  href: string;
  icon?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  isDropdown?: boolean;
  dropdownItems?: NavDropdownItem[];
}

export interface NavigationContent {
  links: NavLinkItem[];
  cta: {
    label: string;
    href: string;
  };
}

export const navigationContent: NavigationContent = {
  links: [
    {
      label: "Services",
      href: "/#services",
      isDropdown: true,
      dropdownItems: [
        {
          title: "Performance Marketing",
          description: "Data-led paid campaigns across Meta and Google focused on ROAS.",
          href: "/services/performance-marketing",
        },
        {
          title: "Web Development",
          description: "Fast, interactive, responsive websites engineered for conversions.",
          href: "/services/web-development",
        },
        {
          title: "App Development",
          description: "Custom mobile and web applications with seamless UX.",
          href: "/services/app-development",
        },
        {
          title: "AI & Automation",
          description: "Automated workflows and intelligent customer communication.",
          href: "/services/ai-automation",
        },
        {
          title: "SEO",
          description: "Technical search optimization driving compounding organic traffic.",
          href: "/services/seo",
        },
        {
          title: "Video Editing",
          description: "High-retention video creative and short-form marketing edits.",
          href: "/services/video-editing",
        },
        {
          title: "Growth Consultancy",
          description: "Strategic scaling roadmaps and channel evaluation advisory.",
          href: "/services/growth-consultancy",
        },
        {
          title: "Funnel Creation",
          description: "High-converting landing pages and customer acquisition funnels.",
          href: "/services/funnel-creation",
        },
      ],
    },
    {
      label: "Industries",
      href: "/industries",
      isDropdown: true,
      dropdownItems: [
        {
          title: "E-commerce",
          description: "Scalable customer acquisition, catalog optimization, and multi-channel ROAS.",
          href: "/industries/e-commerce",
        },
        {
          title: "D2C Brands",
          description: "High-tempo creative testing, retention loops, and sustainable cash returns.",
          href: "/industries/d2c-brands",
        },
        {
          title: "Real Estate",
          description: "High-intent buyer generation, verified site visits, and RERA-compliant funnels.",
          href: "/industries/real-estate",
        },
        {
          title: "Healthcare & Clinics",
          description: "Trust-centric patient acquisition and seamless appointment scheduling systems.",
          href: "/industries/healthcare",
        },
        {
          title: "Wellness & Fitness",
          description: "Ethical member acquisition, trial funnels, and churn-reduction workflows.",
          href: "/industries/wellness",
        },
        {
          title: "Education & EdTech",
          description: "Qualified student admissions, webinar show-up funnels, and counseling pipelines.",
          href: "/industries/education",
        },
        {
          title: "Restaurants & Cafes",
          description: "Local radius footfall campaigns and commission-free direct booking systems.",
          href: "/industries/restaurants-cafes",
        },
        {
          title: "Local Services",
          description: "Google Maps dominance, high-intent call generation, and automated response.",
          href: "/industries/local-services",
        },
        {
          title: "Fashion & Lifestyle",
          description: "High-retention UGC video ads, seasonal drop funnels, and mobile storefronts.",
          href: "/industries/fashion-lifestyle",
        },
        {
          title: "B2B Manufacturing",
          description: "Industrial RFQ pipelines, technical B2B SEO, and export buyer acquisition.",
          href: "/industries/manufacturing",
        },
        {
          title: "Travel & Tourism",
          description: "Destination awareness, tailored holiday packages, and qualified travel enquiries.",
          href: "/industries/travel-and-tourism",
        },
        {
          title: "Consumer Services",
          description: "Demand-driven customer acquisition, transparent service communication, and local bookings.",
          href: "/industries/consumer-services",
        },
      ],
    },
    { label: "Case studies", href: "/case-studies" },
    { label: "How we work", href: "/how-we-work" },
    { label: "Plans and pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
  ],
  cta: {
    label: "Book consultation",
    href: "/pricing#quote",
  },
};
