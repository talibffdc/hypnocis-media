import React from "react";
import Image from "next/image";
import Link from "next/link";
import { publicClients, clientsContent } from "@/content/clients";

export function ClientLogos() {
  return (
    <section
      className="text-center pb-[72px] sm:pb-[88px] px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Trusted Clients"
    >
      <h2 className="text-[12px] sm:text-[13px] uppercase tracking-wider text-[#51607A] mb-8 font-semibold">
        {clientsContent.title}
      </h2>

      {/* Responsive Wrapped Grid: 3 per row on mobile, 4 on tablet, 6 on desktop */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4 md:gap-5 justify-items-center items-center">
        {publicClients.map((client) => {
          const cardClassName =
            "group w-full max-w-[160px] h-[52px] sm:h-[56px] px-3 py-2 rounded-xl bg-white border border-[#E3ECF8] shadow-xs hover:border-[#CBD5E1] hover:shadow-sm transition-all duration-200 flex items-center justify-center relative";

          const cardInner = client.logoPath ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={client.logoPath}
                alt={`${client.name} logo`}
                width={160}
                height={48}
                className="w-auto h-full max-h-[38px] object-contain filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
              />
            </div>
          ) : (
            <span className="text-[#334155] font-bold text-[11px] sm:text-xs leading-tight tracking-tight group-hover:text-[#0F2342] text-center line-clamp-2 transition-colors">
              {client.name}
            </span>
          );

          if (client.website) {
            return (
              <a
                key={client.slug}
                href={client.website}
                target="_blank"
                rel="noopener nofollow"
                title={`Visit ${client.name} (opens in new tab)`}
                className={cardClassName}
              >
                {cardInner}
              </a>
            );
          }

          if (client.internalHref) {
            return (
              <Link
                key={client.slug}
                href={client.internalHref}
                title={`View ${client.name} case study`}
                className={cardClassName}
              >
                {cardInner}
              </Link>
            );
          }

          return (
            <div key={client.slug} className={cardClassName}>
              {cardInner}
            </div>
          );
        })}
      </div>
    </section>
  );
}
