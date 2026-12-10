import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllPostsForSeo } from "@/lib/blogService";
import { getProjectSlugsWithCaseStudy } from "@/lib/projectService";
import { getToolSlugs } from "@/lib/toolService";

// Built on each request. Cached as a static file it stayed as it was at
// deployment (a timed revalidate did not rebuild it), so new WordPress posts
// were missing. The WordPress requests themselves are still cached.
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // lastModified is set only where WordPress gives a real date. Stamping the
  // other pages with the current time would claim a change on every rebuild.
  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/projects`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blogs`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/tools`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/free-website-audit`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/website-developer-kolkata`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/website-developer-india`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/website-developer-uk`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/website-developer-usa`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const [posts, caseStudySlugs, tools] = await Promise.all([
    getAllPostsForSeo(),
    getProjectSlugsWithCaseStudy(),
    getToolSlugs(),
  ]);

  const toolUrls: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${SITE_URL}/tools/${tool.slug}`,
    lastModified: tool.modified ? new Date(tool.modified) : undefined,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const caseStudyUrls: MetadataRoute.Sitemap = caseStudySlugs.map((slug) => ({
    url: `${SITE_URL}/projects/${slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticUrls, ...toolUrls, ...blogUrls, ...caseStudyUrls];
}
