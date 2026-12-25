import type { MetadataRoute } from "next";
import { getBlogs, getProjects } from "./lib/data";
import { siteUrl } from "./lib/metadata";

export const revalidate = 3600;

const pages = [
  "/",
  "/about-us",
  "/solutions",
  "/projects",
  "/blogs",
  "/contactus",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];

  const [blogs, projects] = await Promise.all([getBlogs(), getProjects()]);
  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...(blogs ?? []).map((blog) => ({
      url: `${siteUrl}/blogs/${encodeURIComponent(blog.slug)}`,
      lastModified: blog.updatedAt,
    })),
    ...(projects ?? []).map((project) => ({
      url: `${siteUrl}/projects/${encodeURIComponent(project.slug)}`,
    })),
  ];
}
