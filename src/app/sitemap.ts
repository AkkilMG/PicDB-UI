import { MetadataRoute } from "next";

const BASE_URL = "https://www.pikdb.com";

export default async function SiteMap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date();
    return [
        {
            url: `${BASE_URL}/`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 1.0
        }, {
            url: `${BASE_URL}/docs`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.9
        }, {
            url: `${BASE_URL}/docs/how-to-upload`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.8
        }, {
            url: `${BASE_URL}/docs/how-to-download`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.8
        }, {
            url: `${BASE_URL}/docs/navigation-guide`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.7
        }, {
            url: `${BASE_URL}/docs/group-rooms`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.7
        }, {
            url: `${BASE_URL}/upload`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.9
        }, {
            url: `${BASE_URL}/insights`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.8
        }, {
            url: `${BASE_URL}/testimonials`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.6
        }, {
            url: `${BASE_URL}/policy/terms-of-service`,
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.5
        }, {
            url: `${BASE_URL}/policy/privacy`,
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.5
        }, {
            url: `${BASE_URL}/policy/cookies`,
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.5
        }, {
            url: `${BASE_URL}/policy/copyright-takedown`,
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.4
        }, {
            url: `${BASE_URL}/policy/data-security`,
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.4
        }, {
            url: `${BASE_URL}/policy/acceptable-use`,
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.4
        }, {
            url: `${BASE_URL}/policy/enforcement`,
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.4
        }
    ]
}
