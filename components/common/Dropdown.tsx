"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { NavDropdownItem } from "@/content/navigation";

interface DropdownProps {
  label: string;
  items: NavDropdownItem[];
  columns?: 1 | 2;
}

export function Dropdown({ label, items, columns = 2 }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  // Close on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="inline-flex items-center gap-1.5 py-1 text-[#0F2342] hover:text-[#2563EB] transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm font-medium text-[15px]"
      >
        <span>{label}</span>
        <svg
          className={`w-4 h-4 text-[#51607A] group-hover:text-[#2563EB] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Flyout Panel */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className={`absolute left-0 top-full pt-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150 ${
            columns === 2 ? "w-[580px] -left-12" : "w-[300px]"
          }`}
        >
          <div className="bg-white rounded-2xl shadow-[0_16px_48px_rgba(15,35,66,0.12)] border border-[#E3ECF8] p-4">
            <div
              className={`grid ${
                columns === 2 ? "grid-cols-2 gap-2" : "grid-cols-1 gap-1"
              }`}
            >
              {items.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  role="menuitem"
                  className="p-3 rounded-xl hover:bg-[#F5F9FF] group transition-colors block text-left"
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
          </div>
        </div>
      )}
    </div>
  );
}
