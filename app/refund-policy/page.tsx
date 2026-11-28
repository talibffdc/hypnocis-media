import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";
import { refundPolicyContent } from "@/content/legal/refund";

export const metadata: Metadata = {
  title: "Refund Policy | Hypnocis Media",
  description:
    "Refund Policy for Hypnocis Media (Hypnocis Ventures Pvt. Ltd.). Terms and conditions regarding service fees, ad spend, and refund eligibility.",
  alternates: {
    canonical: "/refund-policy",
  },
};

export default function RefundPolicyPage() {
  return <LegalPageLayout document={refundPolicyContent} />;
}
