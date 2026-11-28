import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/common/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Navbar />
      </div>

      <main className="flex-1 flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl w-full text-center p-8 sm:p-12 rounded-3xl bg-white border border-[#E3ECF8] shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center text-3xl font-extrabold mx-auto mb-6">
            404
          </div>

          <div className="inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-xs font-bold uppercase tracking-wider mb-3">
            Page Not Found
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2342] tracking-tight mb-4">
            We couldn't find that page
          </h1>

          <p className="text-sm sm:text-base text-[#51607A] leading-relaxed mb-8">
            The link you followed may be broken, or the page may have been moved. Explore our core services or return to the homepage below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <Button href="/" variant="primary" size="md">
              ← Back to Homepage
            </Button>
            <Button href="/services/performance-marketing" variant="secondary" size="md">
              Explore Services
            </Button>
            <Button href="/pricing" variant="secondary" size="md">
              View Pricing
            </Button>
          </div>

          <div className="pt-6 border-t border-[#F1F5F9] text-xs text-[#51607A]">
            Looking for something specific?{" "}
            <Link
              href="/contact"
              className="text-[#2563EB] font-semibold hover:underline"
            >
              Contact our team directly →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
