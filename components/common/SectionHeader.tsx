import React from "react";

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeader({
  tag,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-[700px] mb-12 ${
        isCenter ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      <div className="text-[13px] font-bold tracking-[0.14em] uppercase text-[#0F766E] mb-3.5 select-none">
        {tag}
      </div>
      <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0F2342] mb-3.5">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#51607A] m-0">
          {subtitle}
        </p>
      )}
    </div>
  );
}
