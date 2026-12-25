"use client";

import { useLanguage } from "./LanguageProvider";
import NavbarMain from "./NavbarMain";

function Bone({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`skeleton relative block rounded-lg ${className}`}
    />
  );
}

function Status() {
  const { language } = useLanguage();

  return (
    <p role="status" className="sr-only">
      {language === "ID" ? "Memuat halaman" : "Loading page"}
    </p>
  );
}

export default function PageSkeleton({ dark = false }: { dark?: boolean }) {
  return (
    <main className="min-h-screen overflow-x-clip bg-soft">
      <NavbarMain />
      <Status />

      <section
        className={
          dark ? "on-dark bg-night" : "border-b border-line bg-surface"
        }
      >
        <div className="container-main py-14 sm:py-20 lg:py-24">
          <Bone className="h-4 w-40" />
          <Bone className="mt-6 h-9 w-72 max-w-full" />
          <Bone className="mt-3 h-9 w-96 max-w-full" />
          <Bone className="mt-7 h-4 w-[520px] max-w-full" />
          <Bone className="mt-3 h-4 w-80 max-w-full" />
        </div>
      </section>

      <section className="container-main py-12 sm:py-16 lg:py-20">
        <Bone className="h-8 w-56" />

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {[0, 1, 2, 3].map((card) => (
            <div
              key={card}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface sm:flex-row"
            >
              <Bone className="aspect-[16/9] w-full rounded-none sm:aspect-auto sm:min-h-[250px] sm:w-[40%]" />
              <div className="flex-1 p-5 sm:p-6">
                <Bone className="h-4 w-36" />
                <Bone className="mt-4 h-5 w-full" />
                <Bone className="mt-5 h-4 w-full" />
                <Bone className="mt-3 h-4 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
