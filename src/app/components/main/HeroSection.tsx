"use client";

import Link from "next/link";
import Photo from "../global/Photo";
import { useLanguage } from "../global/LanguageProvider";

export default function HeroSection() {
  const { language } = useLanguage();
  const isID = language === "ID";

  return (
    <section id="home" className="w-full pt-4 sm:pt-5">
      <div className="container-main">
        <div className="relative flex min-h-[500px] overflow-hidden rounded-2xl bg-night sm:min-h-[540px] sm:rounded-3xl lg:min-h-[600px] lg:rounded-[32px]">
          <Photo
            src="/main/hero.jpg"
            alt="IFTECH SOLUSINDO"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 768px) calc(100vw - 3rem), 1180px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 bg-linear-to-b from-black/25 via-black/25 to-black/70" />

          <div className="relative z-10 flex w-full flex-col items-center justify-center px-4 py-12 text-center text-white sm:px-8 sm:py-14 md:px-10 lg:py-16">
            <div className="mb-6 max-w-full rounded-full border border-white/30 bg-black/20 px-3.5 py-2 text-xs font-medium leading-relaxed text-white/90 sm:mb-8 sm:px-6 sm:py-2.5">
              CV. Information Technology Solusi Indonesia
            </div>

            <h1 className="type-h1 max-w-[980px]">
              {isID ? (
                <>
                  <span className="text-[#FFD078]">Solusi Teknologi</span> untuk
                  Menjawab Tantangan dan Kebutuhan Bisnis Anda di Era Digital
                </>
              ) : (
                <>
                  <span className="text-[#FFD078]">Technology Solutions</span>{" "}
                  for Your Business Challenges and Needs in the Digital Era
                </>
              )}
            </h1>

            <p className="mt-5 max-w-[680px] text-pretty text-base leading-7 text-white/90 sm:mt-6 md:text-base md:leading-8">
              {isID
                ? "IFTECH SOLUSINDO hadir sebagai mitra teknologi yang membantu bisnis menemukan solusi yang tepat untuk berbagai kebutuhan, mulai dari pengembangan perangkat lunak dan sistem, pengadaan barang dan perangkat teknologi, hingga solusi IT yang terintegrasi dan disesuaikan dengan kebutuhan Anda."
                : "IFTECH SOLUSINDO is your technology partner, helping businesses find the right solutions for various needs, from software and system development to technology procurement and integrated IT solutions tailored to your requirements."}
            </p>

            <div className="mt-7 flex w-full max-w-[360px] flex-col justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:gap-4">
              <Link
                href="/contactus"
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-night transition-colors duration-300 hover:bg-gray-100 sm:w-auto sm:min-w-[190px] sm:px-7 md:min-h-[50px] md:text-base"
              >
                {isID ? "Konsultasikan Kebutuhan" : "Discuss Your Needs"}
              </Link>

              <a
                href="#solutions"
                className="flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-night sm:w-auto sm:min-w-[165px] sm:px-7 md:min-h-[50px] md:text-base"
              >
                {isID ? "Lihat Solusi" : "Explore Solutions"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
