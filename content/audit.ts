export interface AuditContent {
  tag: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
}

export const auditContent: AuditContent = {
  tag: "Free account audit",
  title: "Find out what is holding your growth back",
  description:
    "We review your website, ad accounts and current marketing, then recommend what will make the biggest difference. You receive your audit report within 1 business day.",
  cta: {
    label: "Get my free audit",
    href: "#contact",
  },
};
