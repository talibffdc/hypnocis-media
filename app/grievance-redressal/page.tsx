import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";
import { grievanceRedressalContent } from "@/content/legal/grievance";
import { GrievanceForm } from "@/components/forms/GrievanceForm";

export const metadata: Metadata = {
  title: "Grievance Redressal Mechanism | Hypnocis Media",
  description:
    "Designated Grievance Officer details and statutory redressal mechanism for Hypnocis Ventures Pvt. Ltd. under DPDPA 2023 and IT Rules.",
  alternates: {
    canonical: "/grievance-redressal",
  },
};

export default function GrievanceRedressalPage() {
  return (
    <LegalPageLayout document={grievanceRedressalContent}>
      <div id="grievance-form" className="scroll-mt-32">
        <GrievanceForm />
      </div>
    </LegalPageLayout>
  );
}
