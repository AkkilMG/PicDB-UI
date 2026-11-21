import { MetadataRoute } from "next";
import { getAllPosts } from "@/content/blog";
import { guides } from "@/content/docs";

const BASE_URL = "https://www.pikdb.com";

export default async function SiteMap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/upload`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/docs`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/insights`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/testimonials`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const docRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${BASE_URL}/docs/${guide.slug}`,
    lastModified: new Date(guide.updated),
    changeFrequency: "monthly" as const,
    priority: guide.order <= 4 ? 0.8 : 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified || post.datePublished),
    changeFrequency: "monthly" as const,
    priority: post.featured ? 0.8 : 0.7,
  }));

  const policyRoutes: MetadataRoute.Sitemap = [
    "terms-of-service",
    "privacy",
    "cookies",
    "copyright-takedown",
    "data-security",
    "acceptable-use",
    "enforcement",
  ].map((slug) => ({
    url: `${BASE_URL}/policy/${slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: slug === "privacy" || slug === "terms-of-service" ? 0.5 : 0.4,
  }));

  return [...staticRoutes, ...docRoutes, ...blogRoutes, ...policyRoutes];
}
