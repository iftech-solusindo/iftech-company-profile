"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { restoreTheme, toggleTheme } from "../../lib/theme";
import { useLanguage } from "./LanguageProvider";

export default function NavbarMain() {
  const { language, setLanguage } = useLanguage();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isID = language === "ID";

  const navItems = [
    {
      name: isID ? "Beranda" : "Home",
      href: "/",
    },
    {
      name: isID ? "Tentang Kami" : "About Us",
      href: "/about-us",
    },
    {
      name: isID ? "Solusi" : "Solutions",
      href: "/solutions",
    },
    {
      name: isID ? "Proyek" : "Projects",
      href: "/projects",
    },
    {
      name: "Blog",
      href: "/blogs",
    },
    {
      name: isID ? "Kontak" : "Contact Us",
      href: "/contactus",
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenus = () => {
    setIsMobileOpen(false);
  };

  useLayoutEffect(restoreTheme, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeMenus();
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenus();
    };

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-line bg-surface"
    >
      <div className="relative mx-auto w-full max-w-[1180px] px-4 sm:px-6">
        <div className="flex h-[68px] items-center justify-between md:h-[76px] lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            onClick={closeMenus}
            className="group flex shrink-0 items-center gap-2 sm:gap-3 lg:justify-self-start"
          >
            <Image
              src="/logo/iftech-logo.png"
              alt="IFTech Solusindo"
              width={42}
              height={42}
              loading="eager"
              className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[42px] sm:w-[42px]"
            />

            <div className="flex flex-col leading-none">
              <span className="text-[22px] font-semibold tracking-[-0.045em] text-brand sm:text-2xl">
                IFTECH
              </span>

              <span className="mt-[4px] text-[9px] font-medium tracking-[0.15em] text-ink sm:text-[11px]">
                SOLUSINDO
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-9">
            {navItems
              .filter((item) => item.href !== "/contactus")
              .map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative whitespace-nowrap text-sm transition-colors duration-200 ${
                      active
                        ? "font-semibold text-accent"
                        : "font-medium text-body hover:text-accent"
                    }`}
                  >
                    {item.name}

                    <span
                      className={`absolute -bottom-2 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-brand transition-[width,opacity] duration-300 ${
                        active ? "w-5 opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-1.5 lg:justify-self-end">
            <div
              role="group"
              aria-label={isID ? "Pilih bahasa" : "Select language"}
              className="hidden items-center rounded-full bg-[#F1F1F0] p-1 dark:bg-white/10 lg:flex"
            >
              <Globe
                aria-hidden="true"
                size={16}
                strokeWidth={1.8}
                className="ml-1.5 mr-1 shrink-0 text-body"
              />
              {(["ID", "EN"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setLanguage(option)}
                  aria-pressed={language === option}
                  title={option === "ID" ? "Bahasa Indonesia" : "English"}
                  className="h-8 rounded-full px-2.5 text-sm font-semibold text-body transition-colors hover:text-ink aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-sm dark:aria-pressed:bg-white/15"
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isID
                  ? "Ganti mode terang atau gelap"
                  : "Switch light or dark mode"
              }
              title={isID ? "Mode terang / gelap" : "Light / dark mode"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-brand/50 hover:text-accent lg:mr-1.5 lg:h-10 lg:w-10 lg:border-transparent"
            >
              <Moon aria-hidden="true" size={19} className="dark:hidden" />
              <Sun aria-hidden="true" size={19} className="hidden dark:block" />
            </button>

            <Link
              href="/contactus"
              aria-current={isActive("/contactus") ? "page" : undefined}
              className="hidden h-10 items-center rounded-full bg-brand px-4 text-sm font-semibold text-night transition-colors duration-200 hover:bg-brand-light lg:flex"
            >
              {isID ? "Hubungi Kami" : "Contact Us"}
            </Link>

            <button
              type="button"
              onClick={() => {
                setIsMobileOpen((prev) => !prev);
              }}
              aria-expanded={isMobileOpen}
              aria-controls="main-mobile-menu"
              aria-label={
                isMobileOpen
                  ? isID
                    ? "Tutup menu"
                    : "Close menu"
                  : isID
                    ? "Buka menu"
                    : "Open menu"
              }
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-brand/50 hover:text-accent lg:hidden"
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isMobileOpen && (
          <nav
            id="main-mobile-menu"
            aria-label={isID ? "Navigasi utama" : "Main navigation"}
            className="absolute left-4 right-4 top-full z-[60] mt-2 rounded-2xl border border-line bg-surface p-3 shadow-xl sm:left-6 sm:right-6 lg:hidden"
          >
            <div className="flex flex-col">
              {navItems.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors ${
                      active
                        ? "bg-brand/10 font-semibold text-accent"
                        : "font-medium text-ink hover:bg-mist hover:text-accent"
                    }`}
                  >
                    {item.name}

                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="mt-3 border-t border-line px-3 pt-3">
              <p className="mb-2 text-sm font-semibold text-body">
                {isID ? "Pilih Bahasa" : "Select Language"}
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("ID");
                    closeMenus();
                  }}
                  aria-pressed={isID}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-2 py-2.5 text-xs font-medium transition-colors ${
                    isID
                      ? "border-brand/40 bg-brand/10 text-accent"
                      : "border-line text-body hover:bg-mist"
                  }`}
                >
                  <span className="flex h-[12px] w-[19px] flex-col overflow-hidden rounded-[2px]">
                    <span className="h-1/2 w-full bg-red-600" />
                    <span className="h-1/2 w-full bg-white" />
                  </span>
                  Indonesia
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLanguage("EN");
                    closeMenus();
                  }}
                  aria-pressed={!isID}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-2 py-2.5 text-xs font-medium transition-colors ${
                    !isID
                      ? "border-brand/40 bg-brand/10 text-accent"
                      : "border-line text-body hover:bg-mist"
                  }`}
                >
                  <span className="flex h-[12px] w-[19px] items-center justify-center overflow-hidden rounded-[2px] bg-[#1D4ED8] text-[7px] font-bold text-white">
                    EN
                  </span>
                  English
                </button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
