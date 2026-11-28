export interface FinalCtaContent {
  title: string;
  subtitle: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export const finalCtaContent: FinalCtaContent = {
  title: "Ready to grow with confidence?",
  subtitle: "Tell us about your brand. We reply within one working day.",
  primaryCta: {
    label: "Book a consultation",
    href: "#contact",
  },
  secondaryCta: {
    label: "Chat on WhatsApp",
    href: "#contact",
  },
};
