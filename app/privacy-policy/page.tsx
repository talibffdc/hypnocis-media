import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";
import { privacyPolicyContent } from "@/content/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy | Hypnocis Media",
  description:
    "Privacy Policy for Hypnocis Media (Hypnocis Ventures Pvt. Ltd.) in compliance with the Digital Personal Data Protection Act, 2023 (DPDPA) and the IT Act, 2000.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return <LegalPageLayout document={privacyPolicyContent} />;
}
