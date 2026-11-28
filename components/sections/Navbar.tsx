"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationContent, NavLinkItem } from "@/content/navigation";
import { Logo } from "@/components/common/Logo";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileAccordion, setExpandedMobileAccordion] = useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  // Monitor window scroll for sticky appearance
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns and mobile menu on pathname change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Global keydown handler for Escape & click outside for desktop dropdowns
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openDropdown) setOpenDropdown(null);
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [openDropdown, mobileMenuOpen]);

  // Lock body scroll and trap focus when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const drawer = mobileDrawerRef.current;
      if (drawer) {
        const focusableElements = drawer.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];

        const trapFocus = (e: KeyboardEvent) => {
          if (e.key === "Tab") {
            if (e.shiftKey && document.activeElement === firstEl) {
              e.preventDefault();
              lastEl?.focus();
            } else if (!e.shiftKey && document.activeElement === lastEl) {
              e.preventDefault();
              firstEl?.focus();
            }
          }
        };

        drawer.addEventListener("keydown", trapFocus);
        firstEl?.focus();
        return () => drawer.removeEventListener("keydown", trapFocus);
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Helper: check if a link is currently active
  const isLinkActive = (link: NavLinkItem): boolean => {
    if (link.label === "Services") {
      return pathname.startsWith("/services");
    }
    if (link.label === "Industries") {
      return pathname.startsWith("/industries");
    }
    if (link.label === "Case studies") {
      return pathname.startsWith("/case-studies");
    }
    if (link.label === "Pricing") {
      return pathname.startsWith("/pricing");
    }
    if (link.label === "Company") {
      return (
        pathname === "/about" ||
        pathname === "/how-we-work" ||
        pathname.startsWith("/blog") ||
        pathname === "/careers"
      );
    }
    return pathname === link.href;
  };

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const toggleMobileAccordion = (label: string) => {
    setExpandedMobileAccordion(expandedMobileAccordion === label ? null : label);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-200 motion-reduce:transition-none ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(15,35,66,0.06)] border-b border-[#E3ECF8]"
          : "bg-white/80 backdrop-blur-xs border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-200 motion-reduce:transition-none ${
          isScrolled ? "h-[64px]" : "h-[72px]"
        }`}
      >
        {/* Left: Brand Logo */}
        <div className="flex-shrink-0 shrink-0 whitespace-nowrap">
          <Logo size="header" />
        </div>

        {/* Center: Primary Navigation (Desktop 1024px+) */}
        <div className="hidden lg:flex items-center gap-7 xl:gap-8 text-[15px] font-medium text-[#0F2342]">
          {navigationContent.links.map((link) => {
            const active = isLinkActive(link);
            const isOpen = openDropdown === link.label;

            if (link.isDropdown && link.dropdownItems) {
              const panelId = `nav-panel-${link.label.toLowerCase()}`;
              const isIndustries = link.label === "Industries";
              const isServices = link.label === "Services";

              return (
                <div
                  key={link.label}
                  className="relative py-2"
                  onMouseEnter={() => handleMouseEnter(link.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : link.label)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={panelId}
                    className={`inline-flex items-center gap-1.5 py-1 whitespace-nowrap transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm font-medium ${
                      active
                        ? "text-[#2563EB] font-semibold"
                        : "text-[#0F2342] hover:text-[#2563EB]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 text-[#51607A] group-hover:text-[#2563EB] ${
                        isOpen ? "rotate-180" : ""
                      } ${active ? "text-[#2563EB]" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                    {/* Active underline indicator */}
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#2563EB] rounded-full transition-all duration-200 ease-out ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>

                  {/* Dropdown Flyout with Hover Bridge (pt-2) */}
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-label={`${link.label} Submenu`}
                      className={`absolute top-full pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150 motion-reduce:animate-none ${
                        isIndustries
                          ? "w-[680px] -left-28"
                          : isServices
                          ? "w-[580px] -left-12"
                          : "w-[300px] left-0"
                      }`}
                      onMouseEnter={() => handleMouseEnter(link.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-white rounded-2xl shadow-[0_16px_48px_rgba(15,35,66,0.12)] border border-[#E3ECF8] p-4 overflow-hidden">
                        <div
                          className={`grid ${
                            link.columns === 2 ? "grid-cols-2 gap-2" : "grid-cols-1 gap-1"
                          }`}
                        >
                          {link.dropdownItems.map((item) => (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setOpenDropdown(null)}
                              className="p-3 rounded-xl hover:bg-[#F5F9FF] group transition-colors block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                            >
                              <div className="text-[14px] font-bold text-[#0F2342] group-hover:text-[#2563EB] transition-colors mb-0.5">
                                {item.title}
                              </div>
                              <div className="text-[12px] text-[#51607A] leading-relaxed line-clamp-2">
                                {item.description}
                              </div>
                            </Link>
                          ))}
                        </div>

                        {/* Optional View All Footer Bar */}
                        {link.viewAllHref && link.viewAllLabel && (
                          <div className="mt-3 pt-3 border-t border-[#E3ECF8] flex items-center justify-between px-2">
                            <span className="text-xs text-[#51607A]">
                              Explore all {link.label.toLowerCase()}
                            </span>
                            <Link
                              href={link.viewAllHref}
                              onClick={() => setOpenDropdown(null)}
                              className="text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
                            >
                              <span>{link.viewAllLabel}</span>
                              <span>→</span>
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative py-1 whitespace-nowrap transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm font-medium ${
                  active
                    ? "text-[#2563EB] font-semibold"
                    : "text-[#0F2342] hover:text-[#2563EB]"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#2563EB] rounded-full transition-all duration-200 ease-out ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Right: CTA Button */}
        <div className="hidden lg:flex items-center flex-shrink-0 shrink-0">
          <Link
            href={navigationContent.cta.href}
            className="inline-flex items-center justify-center gap-2 h-[44px] px-[22px] rounded-full bg-[#0F2342] hover:bg-[#1E3A8A] text-white text-[15px] font-bold whitespace-nowrap shrink-0 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <span>{navigationContent.cta.label}</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>

        {/* Mobile Hamburger Button (44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl text-[#0F2342] hover:bg-[#E3ECF8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] flex-shrink-0 shrink-0"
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

      {/* Mobile Drawer (Modal Dialog with Focus Trap) */}
      {mobileMenuOpen && (
        <div
          ref={mobileDrawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="lg:hidden fixed inset-0 top-[72px] z-50 bg-[#0F2342]/40 backdrop-blur-xs flex flex-col justify-start animate-in fade-in duration-200 motion-reduce:animate-none"
        >
          <div className="bg-white rounded-b-3xl shadow-2xl border-b border-[#E3ECF8] p-6 max-h-[calc(100vh-90px)] overflow-y-auto flex flex-col gap-4">
            <div className="flex flex-col space-y-1">
              {navigationContent.links.map((link) => {
                const active = isLinkActive(link);

                if (link.isDropdown && link.dropdownItems) {
                  const isExpanded = expandedMobileAccordion === link.label;

                  return (
                    <div key={link.label} className="border-b border-[#E3ECF8]/60 py-2">
                      <button
                        type="button"
                        onClick={() => toggleMobileAccordion(link.label)}
                        className={`w-full flex items-center justify-between text-left py-2 font-bold text-[16px] transition-colors ${
                          active ? "text-[#2563EB]" : "text-[#0F2342] hover:text-[#2563EB]"
                        }`}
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
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2.5"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>

                      {isExpanded && (
                        <div className="pl-3 pr-1 py-2 space-y-2">
                          {link.dropdownItems.map((item) => (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-2 px-3 rounded-lg hover:bg-[#F5F9FF] text-[14px] font-medium text-[#51607A] hover:text-[#2563EB] transition-colors"
                            >
                              <div className="font-semibold text-[#0F2342]">{item.title}</div>
                              <div className="text-xs text-[#51607A] line-clamp-1">
                                {item.description}
                              </div>
                            </Link>
                          ))}

                          {link.viewAllHref && link.viewAllLabel && (
                            <Link
                              href={link.viewAllHref}
                              onClick={() => setMobileMenuOpen(false)}
                              className="inline-flex items-center gap-1.5 py-1 px-3 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8]"
                            >
                              <span>{link.viewAllLabel}</span>
                              <span>→</span>
                            </Link>
                          )}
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
                    className={`text-[16px] font-semibold py-3 border-b border-[#E3ECF8]/60 transition-colors ${
                      active ? "text-[#2563EB]" : "text-[#0F2342] hover:text-[#2563EB]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Full-Width CTA */}
            <div className="pt-3">
              <Link
                href={navigationContent.cta.href}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full h-[48px] rounded-full bg-[#0F2342] hover:bg-[#1E3A8A] text-white text-[15px] font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95"
              >
                <span>{navigationContent.cta.label}</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
