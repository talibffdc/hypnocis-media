import { MetadataRoute } from "next";
import { servicesContent } from "@/content/services";
import { industriesContent } from "@/content/industries";
import { caseStudies } from "@/content/caseStudies";
import { blogContent } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const companyRoutes = [
    "/about",
    "/how-we-work",
    "/pricing",
    "/careers",
    "/contact",
    "/industries",
    "/case-studies",
    "/blog",
  ];

  const legalRoutes = [
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/cookie-policy",
    "/disclaimer",
    "/grievance-redressal",
  ];

  const serviceRoutes = servicesContent.services.map(
    (s) => `/services/${s.slug}`
  );

  const industryRoutes = industriesContent.industryList.map(
    (i) => `/industries/${i.slug}`
  );

  const caseStudyRoutes = caseStudies.map(
    (cs) => `/case-studies/${cs.slug}`
  );

  const blogPostRoutes = blogContent.posts.map(
    (p) => `/blog/${p.slug}`
  );

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...companyRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...serviceRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industryRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...caseStudyRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogPostRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...legalRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
