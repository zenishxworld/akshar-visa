import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aksharvisaimmigration.com";
  const now = new Date();

  const staticPages = [
    { url: baseUrl, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/about`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/contact`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/services`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/study-in-germany`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/study-in-canada`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/study-in-uk`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/ausbildung`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/medical-pg-germany`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/services/student-visa`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/services/work-visa`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/services/tourist-visa`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/services/residence-visa`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/services/family-reunion-visa`, priority: 0.75, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/services/internship-visa`, priority: 0.75, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/coaching`, priority: 0.75, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/coaching/ielts`, priority: 0.75, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/coaching/pte`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/coaching/toefl`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/coaching/german-language`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/blog`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/privacy-policy`, priority: 0.3, changeFrequency: "yearly" as const },
    { url: `${baseUrl}/terms-of-use`, priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return staticPages.map((page) => ({
    url: page.url,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
