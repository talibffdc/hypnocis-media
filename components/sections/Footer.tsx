"use client";

import React from "react";
import Link from "next/link";
import { footerContent } from "@/content/footer";
import { Logo } from "@/components/common/Logo";
import { openCookieManager } from "@/lib/consent";

export function Footer() {
  return (
    <footer className="mt-20 sm:mt-28 pb-28 sm:pb-16 pt-16 border-t border-[#E3ECF8] bg-white text-[#51607A] text-[14px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid: 5 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-[#E3ECF8]">
          {/* Brand Info (2 Columns on large screens) */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="footer" />
            <p className="text-[14px] text-[#51607A] leading-relaxed max-w-sm">
              {footerContent.tagline}
            </p>
            <div className="pt-2 text-xs text-[#51607A] space-y-1">
              <div>
                <span className="font-semibold text-[#0F2342]">Inquiries:</span>{" "}
                <span className="select-all">{footerContent.contact.email}</span>
              </div>
              <div>
                <span className="font-semibold text-[#0F2342]">Phone:</span>{" "}
                <span className="select-all">{footerContent.contact.phone}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-2 font-medium">
              {footerContent.socialLinks.map((link, index) => (
                <React.Fragment key={link.label}>
                  <a
                    href={link.href}
                    className="relative py-0.5 text-[#51607A] hover:text-[#2563EB] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs text-xs"
                  >
                    <span>{link.label}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#2563EB] rounded-full transition-all duration-200 ease-out group-hover:w-full" />
                  </a>
                  {index < footerContent.socialLinks.length - 1 && (
                    <span className="text-[#8A9AB5]">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="font-bold text-[#0F2342] text-[15px] mb-4">
              {footerContent.columns.services.title}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {footerContent.columns.services.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Industries */}
          <div>
            <h3 className="font-bold text-[#0F2342] text-[15px] mb-4">
              {footerContent.columns.industries.title}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {footerContent.columns.industries.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Company */}
          <div>
            <h3 className="font-bold text-[#0F2342] text-[15px] mb-4">
              {footerContent.columns.company.title}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {footerContent.columns.company.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Legal & Trust */}
          <div>
            <h3 className="font-bold text-[#0F2342] text-[15px] mb-4">
              {footerContent.columns.legal.title}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {footerContent.columns.legal.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1.5">
                <button
                  type="button"
                  onClick={() => openCookieManager()}
                  className="text-[#2563EB] hover:text-[#1D4ED8] hover:underline font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs cursor-pointer text-left"
                >
                  Cookie settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Corporate Entity & Registered Details */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#475569]">
          <div>
            <div>{footerContent.ownerEntity}</div>
            <div className="text-[#334155] font-medium select-all mt-0.5">
              {footerContent.legalInfo}
            </div>
          </div>
          <div className="text-[#51607A]">{footerContent.copyright}</div>
        </div>
      </div>
    </footer>
  );
}
