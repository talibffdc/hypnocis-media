import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";
import { cookiePolicyContent } from "@/content/legal/cookies";
import { CookiePolicyInteractive } from "@/components/common/CookiePolicyInteractive";

export const metadata: Metadata = {
  title: "Cookie Policy | Hypnocis Media",
  description:
    "Learn how Hypnocis Media uses cookies, how to manage your cookie choices, and review our complete cookie audit inventory.",
  alternates: {
    canonical: "/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout document={cookiePolicyContent}>
      <CookiePolicyInteractive />
    </LegalPageLayout>
  );
}
