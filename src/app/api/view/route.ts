import { clientAddress, isRateLimited } from "../../lib/contact";
import { decodeSlug, visibleBlogs } from "../../lib/data";
import { prisma } from "../../lib/prisma";

const PAGES = [
  "/",
  "/about-us",
  "/solutions",
  "/projects",
  "/blogs",
  "/contactus",
];
const MAX_VIEWS_PER_WINDOW = 100;
const dayOf = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta" });

/** The path to count, or null. Unknown paths must not fill the table. */
async function knownPath(path: unknown): Promise<string | null> {
  if (typeof path !== "string" || path.length > 300) return null;
  if (PAGES.includes(path)) return path;

  const [, section, encoded] =
    path.match(/^\/(blogs|projects)\/([^/]+)$/) ?? [];
  const slug = encoded && decodeSlug(encoded);
  if (!slug) return null;

  const found =
    section === "blogs"
      ? await prisma.blog.count({ where: { slug, ...visibleBlogs() } })
      : await prisma.project.count({ where: { slug, published: true } });
  return found > 0 ? `/${section}/${slug}` : null;
}

export async function POST(request: Request) {
  const done = () => new Response(null, { status: 204 });

  // JSON only, so other sites cannot send views from a visitor's browser.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return new Response(null, { status: 415 });
  }
  if (/bot|crawl|spider/i.test(request.headers.get("user-agent") ?? "")) {
    return done();
  }
  const client = clientAddress(request.headers.get("x-forwarded-for"));
  if (isRateLimited(`view|${client}`, Date.now(), MAX_VIEWS_PER_WINDOW)) {
    return done();
  }

  try {
    const body = await request.json().catch(() => null);
    const path = await knownPath(body?.path);
    if (path) {
      await prisma.$executeRaw`
        insert into page_views as v ("path", "day", "count")
        values (${path}, ${dayOf.format(new Date())}::date, 1)
        on conflict ("path", "day") do update set "count" = v."count" + 1
      `;
    }
  } catch (error) {
    console.error("Page view was not counted:", error);
  }
  return done();
}
