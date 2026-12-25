"use client";

import Link from "next/link";
import Image from "next/image";
import type { BlogDetail } from "../../lib/data";
import { canOptimizeImage } from "../../lib/image-utils";

import Footer from "../../components/global/Footer";
import NavbarMain from "../../components/global/NavbarMain";
import { useLanguage } from "../../components/global/LanguageProvider";

export default function BlogDetailView({
  blog,
  loadError = false,
}: {
  blog: BlogDetail | null;
  loadError?: boolean;
}) {
  const { language } = useLanguage();
  const isID = language === "ID";

  const message = loadError
    ? isID
      ? "Artikel belum dapat dimuat. Silakan coba lagi nanti."
      : "This article is temporarily unavailable. Please try again later."
    : isID
      ? "Artikel tidak ditemukan."
      : "Article not found.";

  return (
    <main className="min-h-screen bg-soft text-ink">
      <NavbarMain />

      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-10 sm:py-16">
        <Link
          href="/blogs"
          className="text-sm font-semibold text-accent hover:underline"
        >
          {isID ? "← Kembali ke Blog" : "← Back to Blog"}
        </Link>

        {blog ? (
          <article className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface">
            {blog.imageUrl && (
              <Image
                src={blog.imageUrl}
                alt={blog.title}
                width={1600}
                height={900}
                unoptimized={!canOptimizeImage(blog.imageUrl)}
                preload
                fetchPriority="high"
                sizes="(max-width: 896px) 100vw, 816px"
                className="max-h-[480px] w-full object-cover"
              />
            )}

            <div className="p-6 sm:p-10">
              <time
                dateTime={blog.updatedAt}
                className="text-sm font-medium text-body"
              >
                {new Intl.DateTimeFormat(isID ? "id-ID" : "en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "Asia/Jakarta",
                }).format(new Date(blog.updatedAt))}
                {blog.minutes > 0 &&
                  (isID
                    ? `, ${blog.minutes} menit baca`
                    : `, ${blog.minutes} min read`)}
              </time>
              <h1 className="type-h1 mt-3">{blog.title}</h1>
              {blog.excerpt && (
                <p className="mt-6 whitespace-pre-line text-base leading-8 text-body">
                  {blog.excerpt}
                </p>
              )}
              {blog.html && (
                <div
                  className="article mt-6 text-base leading-8 text-body"
                  dangerouslySetInnerHTML={{ __html: blog.html }}
                />
              )}
            </div>
          </article>
        ) : (
          <div
            className="mt-8 rounded-2xl border border-line bg-surface px-6 py-14 text-center text-body"
            role={loadError ? "alert" : "status"}
            aria-live="polite"
          >
            {message}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
