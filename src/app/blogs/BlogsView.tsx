"use client";

import { useMemo, useState } from "react";
import Photo from "../components/global/Photo";
import Link from "next/link";
import type { BlogSummary } from "../lib/data";
import { canOptimizeImage } from "../lib/image-utils";

import Footer from "../components/global/Footer";
import LinkSkeleton from "../components/global/LinkSkeleton";
import CTA from "../components/main/CTA";
import NavbarMain from "../components/global/NavbarMain";

import { useLanguage } from "../components/global/LanguageProvider";

type Blog = BlogSummary;

function BlogCard({ blog, isID }: { blog: Blog; isID: boolean }) {
  const formattedDate = new Intl.DateTimeFormat(isID ? "id-ID" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(blog.updatedAt));

  return (
    <article
      data-reveal=""
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[translate,border-color,box-shadow] duration-300 focus-within:border-brand hover:-translate-y-1 hover:border-[#F59E0B]/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.07)] sm:flex-row"
    >
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-line sm:aspect-auto sm:min-h-[250px] sm:w-[40%]">
        <Photo
          src={blog.imageUrl ?? "/main/blog-article.svg"}
          alt=""
          fill
          unoptimized={!blog.imageUrl || !canOptimizeImage(blog.imageUrl)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 230px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            Blog
          </span>

          <span className="h-3 w-px bg-line" />

          <time dateTime={blog.updatedAt} className="text-sm text-body">
            {formattedDate}
            {blog.minutes > 0 &&
              (isID
                ? `, ${blog.minutes} menit baca`
                : `, ${blog.minutes} min read`)}
          </time>
        </div>

        <h3 className="type-h4 mt-3 line-clamp-2 break-words text-ink transition-colors duration-300 group-hover:text-accent">
          <Link
            href={`/blogs/${encodeURIComponent(blog.slug)}`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:underline"
          >
            {blog.title}
            <LinkSkeleton />
          </Link>
        </h3>

        <p className="mb-5 mt-2 line-clamp-3 break-words text-base leading-6 text-body">
          {blog.excerpt ||
            (isID
              ? "Jelajahi insight dan informasi terbaru dari IFTECH Solusindo."
              : "Explore the latest insights and information from IFTECH Solusindo.")}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="min-w-0 truncate text-sm font-medium text-body">
            IFTECH SOLUSINDO
          </span>

          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-accent"
          >
            {isID ? "Baca Artikel" : "Read Article"}

            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            >
              <path
                d="M4 10H16M10 4L16 10L10 16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}

export default function BlogsView({ data }: { data: Blog[] | null }) {
  const { language } = useLanguage();
  const isID = language === "ID";

  const blogs = useMemo(() => data ?? [], [data]);
  const error = data
    ? ""
    : isID
      ? "Artikel belum dapat dimuat. Silakan coba kembali."
      : "Articles could not be loaded. Please try again.";
  const [search, setSearch] = useState("");

  const filteredBlogs = useMemo(() => {
    const locale = isID ? "id-ID" : "en-US";
    const searchValue = search.trim().toLocaleLowerCase(locale);

    if (!searchValue) {
      return blogs;
    }

    return blogs.filter((blog) => {
      const title = blog.title.toLocaleLowerCase(locale);
      const excerpt = (blog.excerpt || "").toLocaleLowerCase(locale);

      return title.includes(searchValue) || excerpt.includes(searchValue);
    });
  }, [blogs, search, isID]);

  return (
    <main className="min-h-screen overflow-x-clip bg-soft text-ink">
      <NavbarMain />

      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-black/[0.035] dark:border-white/[0.06] sm:-right-24 sm:-top-28 sm:h-80 sm:w-80 md:h-96 md:w-96" />

        <div className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full border border-black/[0.04] dark:border-white/[0.06] sm:-right-10 sm:-top-14 sm:h-60 sm:w-60 md:h-72 md:w-72" />

        <div className="pointer-events-none absolute -bottom-36 left-[35%] h-80 w-80 bg-[radial-gradient(closest-side,rgb(245_158_11/0.1),transparent)] sm:left-[40%]" />

        <div className="container-main relative pb-10 pt-14 sm:pb-12 sm:pt-20 lg:pb-16 lg:pt-24">
          <div className="grid grid-cols-1 items-end gap-6 sm:gap-8 md:grid-cols-[1fr_auto] md:gap-10">
            <div className="max-w-4xl">
              <div className="mb-4 flex flex-wrap items-center gap-2.5 text-sm font-semibold text-body sm:mb-5 sm:gap-3">
                <span>IFTECH SOLUSINDO</span>
                <span className="h-px w-6 bg-[#F59E0B] sm:w-8" />
                <span className="text-accent">Blog</span>
              </div>

              <h1 className="type-h1 max-w-4xl">
                {isID ? (
                  <>
                    Ide besar.
                    <br />
                    <span className="text-accent">Perspektif baru.</span>
                  </>
                ) : (
                  <>
                    Big ideas.
                    <br />
                    <span className="text-accent">Fresh perspectives.</span>
                  </>
                )}
              </h1>

              <p className="mt-4 max-w-[60ch] text-pretty text-base leading-7 text-body sm:mt-5 sm:leading-8">
                {isID
                  ? "Temukan wawasan seputar teknologi, pengembangan perangkat lunak, dan transformasi digital untuk membantu bisnis terus berkembang."
                  : "Explore insights on technology, software development, and digital transformation to help businesses move forward."}
              </p>
            </div>

            <div className="flex items-center gap-4 border-t border-line pt-4 sm:pt-5 md:min-w-[170px] md:border-l md:border-t-0 md:pl-7 md:pt-0">
              <div>
                <p className="text-3xl font-semibold tracking-[-0.025em]">
                  {blogs.length}
                </p>

                <p className="mt-1.5 text-sm font-medium text-body sm:mt-2">
                  {isID ? "Artikel dipublikasikan" : "Published articles"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 sm:mt-9">
            <span className="h-1 w-10 rounded-full bg-[#F59E0B]" />
            <span className="h-1 w-3 rounded-full bg-line" />
            <span className="h-1 w-3 rounded-full bg-line" />
          </div>
        </div>
      </section>

      <section className="container-main py-12 sm:py-16 lg:py-20">
        <div className="mb-6 flex flex-col gap-5 border-b border-line pb-5 sm:mb-7 sm:gap-5 sm:pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />

              <p className="text-sm font-semibold text-body">
                {isID ? "Jelajahi Artikel" : "Explore Articles"}
              </p>
            </div>

            <h2 className="type-h2 mt-2.5 sm:mt-3">
              {isID ? "Artikel Terbaru" : "Latest Articles"}
              <span className="text-accent">.</span>
            </h2>

            <p className="mt-2 text-base leading-7 text-body">
              {isID
                ? "Ide, informasi, dan perspektif terbaru dari kami."
                : "The latest ideas, information, and perspectives from our team."}
            </p>
          </div>

          <div className="w-full md:max-w-[300px] md:flex-shrink-0">
            <label
              htmlFor="blog-search"
              className="mb-2 block text-sm font-medium text-body"
            >
              {isID ? "Cari artikel" : "Search articles"}
            </label>

            <div className="relative">
              <input
                id="blog-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={
                  isID
                    ? "Ketik judul atau topik..."
                    : "Enter a title or topic..."
                }
                className="w-full rounded-xl border border-line bg-surface px-4 py-3.5 pr-11 text-sm text-ink outline-none transition placeholder:text-neutral-500 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/10 sm:py-3"
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />

                <path
                  d="m16 16 4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {!error && (
          <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
            <p className="text-sm leading-5 text-body sm:text-sm">
              {isID
                ? `Menampilkan ${filteredBlogs.length} dari ${blogs.length} artikel`
                : `Showing ${filteredBlogs.length} of ${blogs.length} articles`}
            </p>

            {search.trim() && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="shrink-0 text-sm font-semibold text-body transition-colors hover:text-accent"
              >
                {isID ? "Hapus pencarian" : "Clear search"}
              </button>
            )}
          </div>
        )}

        {error && (
          <div
            className="rounded-2xl border border-red-200 dark:border-red-400/30 bg-surface px-5 py-10 text-center sm:py-16"
            role="alert"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-400/10 dark:text-red-300">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
              >
                <path
                  d="M12 8v5m0 3h.01M10.3 3.9 2.9 17a2 2 0 0 0 1.75 3h14.7a2 2 0 0 0 1.75-3l-7.4-13.1a2 2 0 0 0-3.4 0Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3 className="type-h4 mt-4">
              {isID ? "Artikel gagal dimuat" : "Unable to load articles"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-body sm:text-sm">
              {error}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 min-h-11 rounded-xl on-dark bg-night px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#333333] dark:bg-white/10 dark:hover:bg-white/15"
            >
              {isID ? "Coba Lagi" : "Try Again"}
            </button>
          </div>
        )}

        {!error && filteredBlogs.length > 0 && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} isID={isID} />
            ))}
          </div>
        )}

        {!error && filteredBlogs.length === 0 && (
          <div className="rounded-2xl border border-line bg-surface px-5 py-10 text-center sm:py-16">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F59E0B]/10 text-accent">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />

                <path
                  d="m16 16 4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3 className="type-h4 mt-4">
              {search.trim()
                ? isID
                  ? "Artikel tidak ditemukan"
                  : "No articles found"
                : isID
                  ? "Belum ada artikel"
                  : "No articles yet"}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-body sm:text-sm">
              {search.trim()
                ? isID
                  ? "Coba gunakan kata kunci lain atau periksa kembali ejaan pencarian."
                  : "Try another keyword or check your search spelling."
                : isID
                  ? "Artikel baru akan ditampilkan di sini setelah tersedia."
                  : "New articles will appear here when they become available."}
            </p>

            {search.trim() && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-5 min-h-11 text-sm font-semibold text-accent hover:underline"
              >
                {isID ? "Tampilkan semua artikel" : "Show all articles"}
              </button>
            )}
          </div>
        )}
      </section>

      <CTA />

      <Footer />
    </main>
  );
}
