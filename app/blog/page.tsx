import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { blogContent } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog | Hypnocis Media",
  description:
    "Practical perspectives on digital marketing, measurement, conversion, and customer acquisition from Hypnocis Media.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | Hypnocis Media",
    description:
      "Practical perspectives on digital marketing, measurement, conversion, and customer acquisition from Hypnocis Media.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Navbar />
      </div>

      <main className="flex-1">
        {/* Header Section */}
        <section className="pt-12 pb-16 sm:pb-20 border-b border-[#E3ECF8] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#51607A]"
            >
              <Link
                href="/"
                className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
              >
                Home
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                /
              </span>
              <span className="text-[#0F2342] font-semibold" aria-current="page">
                Blog
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F8F5] text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-5 border border-[#14B8A6]/20">
                <span className="w-2 h-2 rounded-full bg-[#14B8A6]" />
                Articles & Insights
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F2342] tracking-tight leading-[1.15] mb-5">
                Practical perspectives on marketing & growth
              </h1>
              <p className="text-lg text-[#51607A] leading-relaxed">
                Clear guides, actionable measurement principles, and honest commentary on building sustainable customer acquisition.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogContent.posts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-3xl overflow-hidden border border-[#E3ECF8] shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="h-44 w-full"
                      style={{ background: post.thumbGradient }}
                    />
                    <div className="p-7">
                      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-3">
                        <span>{post.category}</span>
                        <span className="text-[#94A3B8] font-normal lowercase">{post.readTime}</span>
                      </div>
                      <h2 className="text-xl font-bold text-[#0F2342] mb-3 leading-snug">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="hover:text-[#2563EB] transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-[#51607A] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 pb-7 pt-0">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 font-bold text-[#2563EB] hover:text-[#1D4ED8] text-sm group"
                    >
                      <span>Read article</span>
                      <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
