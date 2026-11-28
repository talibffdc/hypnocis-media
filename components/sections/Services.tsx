import React from "react";
import Link from "next/link";
import { servicesContent, ServiceItem } from "@/content/services";
import { SectionHeader } from "@/components/common/SectionHeader";

function ServiceIcon({ type }: { type: ServiceItem["icon"] }) {
  const commonProps = {
    className: "w-[26px] h-[26px] fill-none stroke-white",
    strokeWidth: "2",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };

  switch (type) {
    case "performance":
      return (
        <svg {...commonProps}>
          <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
        </svg>
      );
    case "web-dev":
      return (
        <svg {...commonProps}>
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
        </svg>
      );
    case "app-dev":
      return (
        <svg {...commonProps}>
          <rect x="5" y="2" width="14" height="20" rx="3" ry="3" />
          <line x1="12" y1="18" x2="12" y2="18.01" />
        </svg>
      );
    case "ai":
      return (
        <svg {...commonProps}>
          <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 16l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
        </svg>
      );
    case "seo":
      return (
        <svg {...commonProps}>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
      );
    case "video":
      return (
        <svg {...commonProps}>
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      );
    case "consultancy":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      );
    case "funnel":
      return (
        <svg {...commonProps}>
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
      );
  }
}

export function Services() {
  return (
    <section id="services" className="pb-24 sm:pb-28 scroll-mt-20">
      <SectionHeader
        tag={servicesContent.tag}
        title={servicesContent.title}
        subtitle={servicesContent.subtitle}
      />

      {/* 4 columns on desktop, 2 on tablet, 1 on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {servicesContent.services.map((service) => (
          <Link
            key={service.id}
            href={`/services/${service.slug}`}
            className="group block bg-white rounded-[24px] p-7 shadow-[0_12px_40px_rgba(15,35,66,0.08)] border border-[#E3ECF8] hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(15,35,66,0.12)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#2563EB]"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#14B8A6] flex items-center justify-center mb-5 shadow-sm group-hover:scale-105 transition-transform duration-300">
              <ServiceIcon type={service.icon} />
            </div>
            <h3 className="text-[19px] font-bold text-[#0F2342] mb-2.5 group-hover:text-[#2563EB] transition-colors duration-200">
              {service.title}
            </h3>
            <p className="text-[14px] leading-[1.65] text-[#51607A] m-0">
              {service.description || service.promise}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
