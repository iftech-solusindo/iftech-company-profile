"use client";

import Link from "next/link";
import Footer from "./Footer";
import { useLanguage } from "./LanguageProvider";
import NavbarMain from "./NavbarMain";

const copy = {
  missing: {
    ID: {
      title: "Halaman tidak ditemukan",
      text: "Alamatnya mungkin salah ketik, atau halamannya sudah dipindahkan.",
    },
    EN: {
      title: "Page not found",
      text: "The address may be mistyped, or the page has moved.",
    },
  },
  failed: {
    ID: {
      title: "Halaman belum dapat dimuat",
      text: "Ada gangguan di sisi kami. Silakan coba lagi sebentar lagi.",
    },
    EN: {
      title: "This page could not be loaded",
      text: "Something went wrong on our side. Please try again shortly.",
    },
  },
};

export default function StatusPage({
  kind,
  onRetry,
}: {
  kind: keyof typeof copy;
  onRetry?: () => void;
}) {
  const { language } = useLanguage();
  const isID = language === "ID";
  const { title, text } = copy[kind][language];

  return (
    <main className="min-h-screen bg-surface text-ink">
      <NavbarMain />

      <div
        role={kind === "failed" ? "alert" : undefined}
        className="container-main flex min-h-[55vh] flex-col items-center justify-center py-20 text-center"
      >
        <h1 className="type-h1">{title}</h1>
        <p className="mt-4 max-w-[46ch] text-pretty text-base leading-7 text-body">
          {text}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="min-h-12 rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#92400e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-deep"
            >
              {isID ? "Coba lagi" : "Try again"}
            </button>
          )}
          <Link
            href="/"
            className="inline-flex min-h-12 items-center rounded-full border border-line px-6 text-sm font-semibold transition-colors duration-200 hover:border-brand hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-deep"
          >
            {isID ? "Kembali ke Beranda" : "Back to Home"}
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
