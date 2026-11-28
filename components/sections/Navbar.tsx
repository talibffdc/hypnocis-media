"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { navigationContent } from "@/content/navigation";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/common/Button";
import { Dropdown } from "@/components/common/Dropdown";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>(null);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const toggleAccordion = (name: string) => {
    setExpandedAccordion(expandedAccordion === name ? null : name);
  };

  return (
    <header className="relative z-50">
      <nav
        className="flex items-center justify-between py-6 gap-4"
        aria-label="Main Navigation"
      >
        {/* Brand Logo */}
        <Logo />

        {/* Desktop Navigation Links with Animated Underline & Dropdowns */}
        <div className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#0F2342]">
          {navigationContent.links.map((link) => {
            if (link.isDropdown && link.dropdownItems) {
              return (
                <Dropdown
                  key={link.label}
                  label={link.label}
                  items={link.dropdownItems}
                  columns={link.label === "Services" ? 2 : 2}
                />
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                className="relative py-1 text-[#0F2342] hover:text-[#2563EB] transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#2563EB] rounded-full transition-all duration-200 ease-out group-hover:w-full" />
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <Button
            href={navigationContent.cta.href}
            variant="dark"
            size="sm"
            showArrow
          >
            {navigationContent.cta.label}
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-[#0F2342] hover:bg-[#E3ECF8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="lg:hidden fixed inset-0 top-[88px] z-50 bg-[#0F2342]/40 backdrop-blur-xs flex flex-col justify-start animate-in fade-in duration-200"
        >
          <div className="bg-white rounded-b-3xl shadow-2xl border-b border-[#E3ECF8] p-6 max-h-[calc(100vh-100px)] overflow-y-auto flex flex-col gap-4">
            <div className="flex flex-col space-y-1">
              {navigationContent.links.map((link) => {
                if (link.isDropdown && link.dropdownItems) {
                  const isExpanded = expandedAccordion === link.label;
                  return (
                    <div
                      key={link.label}
                      className="border-b border-[#E3ECF8]/60 py-2"
                    >
                      <button
                        type="button"
                        onClick={() => toggleAccordion(link.label)}
                        className="w-full flex items-center justify-between text-left py-2 font-bold text-[#0F2342] text-[16px] hover:text-[#2563EB]"
                        aria-expanded={isExpanded}
                      >
                        <span>{link.label}</span>
                        <svg
                          className={`w-4 h-4 text-[#51607A] transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>

                      {isExpanded && (
                        <div className="pl-3 pr-1 py-2 space-y-2.5">
                          {link.dropdownItems.map((item) => (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1.5 px-3 rounded-lg hover:bg-[#F5F9FF] text-[14px] font-medium text-[#51607A] hover:text-[#2563EB]"
                            >
                              <div className="font-semibold text-[#0F2342]">
                                {item.title}
                              </div>
                              <div className="text-xs text-[#51607A]">
                                {item.description}
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[16px] font-semibold text-[#0F2342] hover:text-[#2563EB] py-3 border-b border-[#E3ECF8]/60 transition-colors"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Mobile CTA */}
            <div className="pt-3">
              <Button
                href={navigationContent.cta.href}
                onClick={() => setMobileMenuOpen(false)}
                variant="dark"
                size="md"
                showArrow
                className="w-full text-center justify-center"
              >
                {navigationContent.cta.label}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
