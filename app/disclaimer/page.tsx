import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";
import { disclaimerContent } from "@/content/legal/disclaimer";

export const metadata: Metadata = {
  title: "Performance & Earnings Disclaimer | Hypnocis Media",
  description:
    "Performance, earnings, and calculator disclaimer for Hypnocis Media (Hypnocis Ventures Pvt. Ltd.). Projections are illustrative planning estimates only.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return <LegalPageLayout document={disclaimerContent} />;
}
