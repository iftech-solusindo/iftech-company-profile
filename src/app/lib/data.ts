import "server-only";

import { cache } from "react";
import { prisma } from "./prisma";
import { readingMinutes } from "./reading-time";
import { sanitizeArticle } from "./sanitize";
import { shownDate } from "./shown-date";

const BLOG_BUCKET = "Iftech-blogs";
const PROJECT_BUCKET = "Iftech-projects";

function storageUrl(bucket: string, path: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;

  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return null;

  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `${base}/storage/v1/object/public/${bucket}/${encoded}`;
}

async function nullDuringBuild<R>(query: Promise<R>): Promise<R | null> {
  try {
    return await query;
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.error("Database unavailable during build:", error);
    return null;
  }
}

/** Published, and past its scheduled time when it has one. */
export function visibleBlogs() {
  return {
    published: true,
    OR: [{ publishAt: null }, { publishAt: { lte: new Date() } }],
  };
}

const blogFields = {
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  imageUrl: true,
  updatedAt: true,
  publishAt: true,
} as const;

export async function getBlogs() {
  const blogs = await nullDuringBuild(
    prisma.blog.findMany({
      where: visibleBlogs(),
      select: { ...blogFields, contentUrl: true },
    }),
  );

  if (!blogs) return null;

  const summaries = await Promise.all(
    blogs.map(async ({ contentUrl, publishAt, ...blog }) => ({
      ...blog,
      updatedAt: shownDate({ ...blog, publishAt }).toISOString(),
      imageUrl: storageUrl(BLOG_BUCKET, blog.imageUrl),
      minutes: await getArticleSource(contentUrl).then(readingMinutes, () => 0),
    })),
  );
  return summaries.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export type BlogSummary = NonNullable<
  Awaited<ReturnType<typeof getBlogs>>
>[number];

async function getArticleSource(path: string | null): Promise<string> {
  if (!path || /^[a-z][a-z\d+.-]*:|^\/\//i.test(path)) return "";

  const url = storageUrl(BLOG_BUCKET, path);
  if (!url) return "";

  const response = await fetch(url, {
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(8_000),
  });
  if (response.status >= 500) throw new Error("Article storage unavailable");
  if (!response.ok) return "";

  return response.text();
}

export const getBlog = cache(async (slug: string) => {
  const blog = await prisma.blog.findFirst({
    where: { slug, ...visibleBlogs() },
    select: { ...blogFields, contentUrl: true },
  });
  if (!blog) return null;

  const { contentUrl, publishAt, ...rest } = blog;
  const source = await getArticleSource(contentUrl);
  return {
    ...rest,
    updatedAt: shownDate({ ...rest, publishAt }).toISOString(),
    imageUrl: storageUrl(BLOG_BUCKET, blog.imageUrl),
    html: sanitizeArticle(source),
    minutes: readingMinutes(source),
  };
});

function technologyNames(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) =>
    typeof item?.name === "string" ? [item.name] : [],
  );
}

export type BlogDetail = NonNullable<Awaited<ReturnType<typeof getBlog>>>;

export async function getProjects() {
  const projects = await nullDuringBuild(
    prisma.project.findMany({
      where: { published: true },
      orderBy: [
        { featured: "desc" },
        { position: "asc" },
        { createdAt: "desc" },
      ],
      select: {
        id: true,
        title: true,
        slug: true,
        imageUrl: true,
        client: true,
        year: true,
        type: true,
        projectDetails: true,
        technologies: true,
      },
    }),
  );

  return (
    projects?.map((project) => ({
      ...project,
      technologies: technologyNames(project.technologies),
      imageUrl: storageUrl(PROJECT_BUCKET, project.imageUrl),
    })) ?? null
  );
}

export type ProjectSummary = NonNullable<
  Awaited<ReturnType<typeof getProjects>>
>[number];

export const getProject = cache(async (slug: string) => {
  const project = await prisma.project.findFirst({
    where: { slug, published: true },
  });
  if (!project) return null;

  // Older versions of the admin panel only fill the single column.
  const gallery =
    project.galleryImageUrls.length > 0
      ? project.galleryImageUrls
      : [project.galleryImageUrl];

  return {
    ...project,
    technologies: technologyNames(project.technologies),
    link:
      project.link && /^https?:\/\//i.test(project.link) ? project.link : null,
    imageUrl: storageUrl(PROJECT_BUCKET, project.imageUrl),
    projectDetailsImageUrl: storageUrl(
      PROJECT_BUCKET,
      project.projectDetailsImageUrl,
    ),
    ourResponsibilityImageUrl: storageUrl(
      PROJECT_BUCKET,
      project.ourResponsibilityImageUrl,
    ),
    galleryImageUrls: gallery.flatMap(
      (url) => storageUrl(PROJECT_BUCKET, url) ?? [],
    ),
  };
});

export type ProjectDetail = NonNullable<Awaited<ReturnType<typeof getProject>>>;

export function decodeSlug(slug: string): string | null {
  try {
    return decodeURIComponent(slug);
  } catch {
    return null;
  }
}
