"use client";

import Link from "next/link";
import { useLanguage } from "../global/LanguageProvider";

export default function CTA() {
  const { language } = useLanguage();
  const isID = language === "ID";

  return (
    <section className="cta-overlap container-main relative z-10 -mb-[70px]">
      <div
        data-reveal=""
        className="flex flex-col items-start justify-between gap-7 rounded-3xl bg-brand-deep px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:gap-10 lg:px-14 lg:py-14"
      >
        <div>
          <h2 className="type-h2">{isID ? "Mari Bicara!" : "Let's Talk!"}</h2>
          <p className="mt-3 max-w-[54ch] text-pretty text-base leading-7">
            {isID
              ? "Hubungi kami dan temukan solusi teknologi yang tepat untuk kebutuhan Anda."
              : "Contact us and find the right technology solution for your needs."}
          </p>
        </div>

        <Link
          href="/contactus"
          className="inline-flex min-h-[52px] shrink-0 items-center rounded-full bg-white px-8 text-base font-semibold text-brand-deep transition-colors duration-200 hover:bg-[#FFF1D6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {isID ? "Hubungi Kami" : "Get in Touch"}
        </Link>
      </div>
    </section>
  );
}
