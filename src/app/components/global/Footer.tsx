"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";

export default function Footer() {
  const { language } = useLanguage();

  const isID = language === "ID";

  return (
    <footer className="bg-soft text-ink">
      <ScrollReveal />
      <div className="container-main">
        <div className="border-b border-line pb-16 footer-lead pt-16 md:pb-20 md:pt-20">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Link href="/" className="group inline-flex items-center gap-3">
                <Image
                  src="/logo/iftech-logo.png"
                  alt="IFTech Solusindo"
                  width={46}
                  height={46}
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />

                <div className="flex flex-col leading-none">
                  <span className="text-[22px] font-semibold tracking-[-0.025em] text-brand">
                    IFTECH
                  </span>

                  <span className="mt-[5px] text-[10px] font-medium tracking-[0.18em] text-ink">
                    SOLUSINDO
                  </span>
                </div>
              </Link>

              <p className="mt-7 max-w-sm text-sm leading-6 text-body">
                {isID
                  ? "Mitra teknologi untuk membantu bisnis membangun solusi digital yang inovatif, scalable, dan reliable."
                  : "Your technology partner for building innovative, scalable, and reliable digital solutions."}
              </p>

              <div className="mt-7">
                <h3 className="text-sm font-bold text-accent">
                  {isID ? "Jam Operasional" : "Business Hours"}
                </h3>

                <div className="mt-3">
                  <p className="text-sm font-medium text-body">
                    {isID ? "Senin - Jumat" : "Monday - Friday"}
                  </p>

                  <p className="mt-1 text-sm leading-5 text-body">
                    8 AM - 5 PM {isID ? "(WIB)" : "(Western Indonesia Time)"}
                  </p>
                </div>
              </div>

              <div className="mt-7 h-[2px] w-8 rounded-full bg-brand" />

              <p className="mt-5 text-sm font-medium text-body">
                Technology • Innovation • Growth
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-accent">
                {isID ? "Navigasi" : "Navigation"}
              </h3>

              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm lg:grid-cols-1 lg:gap-y-4 text-body">
                <li>
                  <Link
                    href="/"
                    className="transition-colors duration-200 hover:text-accent"
                  >
                    {isID ? "Beranda" : "Home"}
                  </Link>
                </li>

                <li>
                  <Link
                    href="/about-us"
                    className="transition-colors duration-200 hover:text-accent"
                  >
                    {isID ? "Tentang Kami" : "About Us"}
                  </Link>
                </li>

                <li>
                  <Link
                    href="/solutions"
                    className="transition-colors duration-200 hover:text-accent"
                  >
                    {isID ? "Solusi" : "Solutions"}
                  </Link>
                </li>

                <li>
                  <Link
                    href="/projects"
                    className="transition-colors duration-200 hover:text-accent"
                  >
                    {isID ? "Proyek" : "Projects"}
                  </Link>
                </li>

                <li>
                  <Link
                    href="/blogs"
                    className="transition-colors duration-200 hover:text-accent"
                  >
                    Blog
                  </Link>
                </li>

                <li>
                  <Link
                    href="/contactus"
                    className="transition-colors duration-200 hover:text-accent"
                  >
                    {isID ? "Kontak" : "Contact"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 lg:justify-self-end">
              <div className="lg:max-w-[330px]">
                <h3 className="text-sm font-bold text-accent">
                  {isID ? "Hubungi Kami" : "Get in Touch"}
                </h3>

                <div className="mt-7 space-y-6">
                  <a
                    href="mailto:iftechsolusindo@gmail.com"
                    className="group block"
                  >
                    <span className="block text-sm font-medium text-body">
                      Email
                    </span>

                    <span className="mt-1.5 block text-sm text-body transition-colors group-hover:text-accent">
                      iftechsolusindo@gmail.com
                    </span>
                  </a>

                  <a href="tel:+6285174320326" className="group block">
                    <span className="block text-sm font-medium text-body">
                      {isID ? "Telepon" : "Phone"}
                    </span>

                    <span className="mt-1.5 block text-sm text-body transition-colors group-hover:text-accent">
                      0851-7432-0326
                    </span>
                  </a>

                  <div>
                    <span className="block text-sm font-medium text-body">
                      {isID ? "Kantor" : "Office"}
                    </span>

                    <p className="mt-1.5 text-sm leading-6 text-body">
                      Perumahan Arga Jaya Jalan Wilis CXVIII,
                      <br />
                      RT.06/RW.3, Maliyan, Kalinegoro,
                      <br />
                      Kec. Mertoyudan, Kabupaten Magelang,
                      <br />
                      Jawa Tengah 56172
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">
          <div suppressHydrationWarning className="text-sm text-body">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-body">CV IFTECH Solusindo</span>.{" "}
            {isID ? "Seluruh hak cipta dilindungi." : "All rights reserved."}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://id.linkedin.com/company/iftech-solusindo"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-body transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-night"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10.12H5.67V18h2.67v-7.88ZM7 6a1.55 1.55 0 1 0 0 3.1A1.55 1.55 0 0 0 7 6Zm11.33 7.48c0-2.37-1.27-3.48-2.96-3.48a2.57 2.57 0 0 0-2.32 1.28v-1.16h-2.67V18h2.67v-4.14c0-1.09.2-2.14 1.56-2.14 1.34 0 1.36 1.24 1.36 2.21V18h2.36v-4.52Z" />
              </svg>
            </a>

            <a
              href="https://instagram.com/iftechsolusindo?obrf=MWFmZGI2cXhmZ25yYg%3D%3D"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-body transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-night"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
