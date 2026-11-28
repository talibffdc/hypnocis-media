import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";
import { termsOfUseContent } from "@/content/legal/terms";

export const metadata: Metadata = {
  title: "Terms of Use | Hypnocis Media",
  description:
    "Website terms of use, acceptable use policy, intellectual property rights, and liability limits for hypnocismedia.com (Hypnocis Ventures Pvt. Ltd.).",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return <LegalPageLayout document={termsOfUseContent} />;
}
