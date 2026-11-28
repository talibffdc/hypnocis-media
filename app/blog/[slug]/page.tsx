import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogContent } from "@/content/blog";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/common/Button";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogContent.posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogContent.posts.find((p) => p.slug === slug);
  if (!post) return {};

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    title: `${post.title} | Hypnocis Media Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | Hypnocis Media`,
      description: post.excerpt,
      url: `${siteUrl}/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      authors: ["Hypnocis Media"],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogContent.posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // BreadcrumbList Structured Data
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
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteUrl}/blog/${slug}`,
      },
    ],
  };

  // Article Structured Data
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: "2026-11-23",
    dateModified: "2026-11-23",
    author: {
      "@type": "Organization",
      name: "Hypnocis Media",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Hypnocis Media",
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/blog/${slug}`,
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#0F2342] flex flex-col selection:bg-[#14B8A6]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Navbar />
      </div>

      <main className="flex-1">
        {/* Article Header */}
        <section className="pt-12 pb-16 sm:pb-20 border-b border-[#E3ECF8] bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <Link
                href="/blog"
                className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xs"
              >
                Blog
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                /
              </span>
              <span className="text-[#0F2342] font-semibold truncate max-w-[200px] sm:max-w-xs" aria-current="page">
                {post.title}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#0F766E] mb-5">
              <span className="px-3 py-1 rounded-full bg-[#E6F8F5] border border-[#14B8A6]/20">
                {post.category}
              </span>
              <span className="text-[#94A3B8]">·</span>
              <span className="text-[#51607A] font-medium">{post.readTime}</span>
              <span className="text-[#94A3B8]">·</span>
              <span className="text-[#51607A] font-medium">Published 23 November 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F2342] tracking-tight leading-[1.15] mb-6">
              {post.title}
            </h1>

            <p className="text-lg sm:text-xl text-[#51607A] leading-relaxed">
              {post.excerpt}
            </p>
          </div>
        </section>

        {/* Article Body */}
        <section className="py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E3ECF8] shadow-sm space-y-6 text-[#334155] leading-relaxed text-[16px] sm:text-[17px]">
              {post.paragraphs.map((para, idx) => (
                <div key={idx} className="whitespace-pre-line">
                  {para}
                </div>
              ))}
            </div>

            {/* In-Article CTA Banner */}
            <div className="mt-12 p-8 rounded-3xl bg-[#0F2342] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Want an honest assessment of your marketing?
                </h3>
                <p className="text-sm text-[#94A3B8] m-0">
                  Request a complimentary account audit. Receive practical recommendations within 1 business day.
                </p>
              </div>
              <Button href="/pricing#quote" variant="primary" size="md" className="shrink-0">
                Request Free Audit
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
