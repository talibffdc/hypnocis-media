import React from "react";
import Link from "next/link";
import { blogContent } from "@/content/blog";
import { SectionHeader } from "@/components/common/SectionHeader";

export function Blog() {
  return (
    <section id="blog" className="pb-24 sm:pb-28 scroll-mt-20">
      <SectionHeader
        tag={blogContent.tag}
        title={blogContent.title}
        subtitle={blogContent.subtitle}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogContent.posts.map((post) => (
          <article
            key={post.slug}
            className="bg-white rounded-[24px] p-0 overflow-hidden shadow-[0_12px_40px_rgba(15,35,66,0.08)] border border-[#E3ECF8] hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,35,66,0.12)] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail Gradient */}
              <div
                className="h-[170px] w-full"
                style={{ background: post.thumbGradient }}
              />

              <div className="p-6">
                <div className="flex items-center justify-between text-[13px] font-bold text-[#0F766E] uppercase tracking-wider mb-2">
                  <span>{post.category}</span>
                  <span className="text-[#94A3B8] font-normal lowercase">{post.readTime}</span>
                </div>
                <h3 className="text-[20px] font-bold text-[#0F2342] mb-3 leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-[14px] text-[#51607A] leading-relaxed m-0">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-0">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:text-[#1D4ED8] text-[15px] group"
              >
                <span>Read article</span>
                <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
