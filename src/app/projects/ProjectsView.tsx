"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Photo from "../components/global/Photo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectSummary } from "../lib/data";
import { canOptimizeImage } from "../lib/image-utils";
import { projectType } from "./project-type";

import NavbarMain from "../components/global/NavbarMain";
import Footer from "../components/global/Footer";
import LinkSkeleton from "../components/global/LinkSkeleton";
import CTA from "../components/main/CTA";

import { useLanguage } from "../components/global/LanguageProvider";

type ProjectType = "SOFTWARE" | "GOVERNMENT";
type ActiveType = "All" | ProjectType;

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="h-2 w-2 shrink-0 rounded-full bg-[#F59E0B]" />

      <span className="text-sm font-semibold text-body [.on-dark_&]:text-white/80">
        {children}
      </span>
    </div>
  );
}

export default function ProjectsView({
  data,
}: {
  data: ProjectSummary[] | null;
}) {
  const { language } = useLanguage();

  const isID = language === "ID";

  const projects = data ?? [];
  const [activeType, setActiveType] = useState<ActiveType>("All");
  const error = data
    ? ""
    : isID
      ? "Proyek belum dapat dimuat. Silakan coba kembali."
      : "Projects could not be loaded. Please try again.";

  const filteredProjects = projects.filter((project) => {
    if (activeType === "All") {
      return true;
    }

    return project.type === activeType;
  });

  const countOf = (type: ActiveType) =>
    type === "All"
      ? projects.length
      : projects.filter((project) => project.type === type).length;

  const facts = [
    {
      value: "2024",
      label: isID
        ? "Mulai mengerjakan proyek IT"
        : "Started working on IT projects",
    },
    {
      value: isID ? "5 layanan" : "5 services",
      label: isID
        ? "Software dan pengadaan barang"
        : "Software and procurement",
    },
    {
      value: isID ? "3 kelompok klien" : "3 client groups",
      label: isID
        ? "Pemerintahan, perusahaan besar, dan pendidikan"
        : "Government, big enterprises, and education",
    },
  ];

  return (
    <main className="overflow-x-clip bg-surface text-ink">
      <NavbarMain />

      <section className="relative overflow-hidden on-dark bg-night py-16 text-white sm:py-20 md:py-24 lg:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/[0.06] md:h-96 md:w-96" />

        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/[0.08] md:h-72 md:w-72" />

        <div className="pointer-events-none absolute -bottom-52 -left-36 h-96 w-96 bg-[radial-gradient(closest-side,rgb(245_158_11/0.1),transparent)]" />

        <div className="container-main relative">
          <SectionLabel>
            {isID ? "Portofolio Kami" : "Our Portfolio"}
          </SectionLabel>

          <div className="mt-6 max-w-4xl">
            <h1 className="type-h1">
              {isID ? (
                <>
                  Proyek yang
                  <br />
                  sudah kami <span className="text-accent">kerjakan.</span>
                </>
              ) : (
                <>
                  Projects we
                  <br />
                  have <span className="text-accent">delivered.</span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-base sm:leading-8">
              {isID
                ? "Lihat masalah yang dihadapi klien, bagian yang kami kerjakan, dan teknologi yang kami pakai di tiap proyek."
                : "See the problem each client had, the part we worked on, and the technology behind every project."}
            </p>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-7 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-8 md:mt-14 md:pt-8">
            {facts.map((fact) => (
              <div
                key={fact.value}
                className="flex flex-col-reverse justify-end"
              >
                <dt className="mt-2 text-pretty text-sm leading-5 text-white/80">
                  {fact.label}
                </dt>
                <dd className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-main grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div data-reveal="">
            <h2 className="type-h2">
              {isID
                ? "Hasil akhirnya harus terpakai"
                : "The result has to be used"}
            </h2>

            <p className="mt-4 text-pretty text-base leading-7 text-body sm:mt-5">
              {isID
                ? "Proyek kami anggap berhasil kalau sistemnya dipakai orang yang membutuhkannya. Karena itu, hasil pekerjaan kami periksa bersama klien sebelum dinyatakan selesai."
                : "We call a project a success when the people who need the system use it. That is why we go through the work with the client before we call it finished."}
            </p>

            <p className="mt-4 text-pretty text-base leading-7 text-body">
              {isID
                ? "Buka salah satu proyek di bawah untuk membaca kebutuhan klien, lingkup pekerjaan kami, dan teknologinya."
                : "Open a project below to read what the client needed, our scope of work, and the technology."}
            </p>
          </div>

          <Image
            data-reveal=""
            src="/main/project-review.svg"
            alt=""
            width={800}
            height={500}
            unoptimized
            className="h-auto w-full rounded-2xl"
          />
        </div>
      </section>

      <section className="bg-soft py-16 sm:py-20 lg:py-24">
        <div className="container-main">
          <div
            data-reveal=""
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <h2 className="type-h2">{isID ? "Proyek Kami" : "Our Projects"}</h2>

            <div
              role="group"
              aria-label={isID ? "Saring proyek" : "Filter projects"}
              className="flex flex-wrap gap-2"
            >
              {(["All", "SOFTWARE", "GOVERNMENT"] as ActiveType[]).map(
                (type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setActiveType(type)}
                    aria-pressed={activeType === type}
                    className="flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-body transition-colors duration-200 hover:border-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep aria-pressed:border-brand-deep aria-pressed:bg-brand-deep aria-pressed:text-white sm:px-5"
                  >
                    {type === "All"
                      ? isID
                        ? "Semua"
                        : "All"
                      : projectType(type, isID).label}
                    <span className="font-medium tabular-nums">
                      {countOf(type)}
                    </span>
                  </button>
                ),
              )}
            </div>
          </div>

          {error && (
            <div
              className="mt-9 rounded-xl border border-red-200 dark:border-red-400/30 bg-surface px-5 py-10 text-center"
              role="alert"
            >
              <p className="text-sm text-red-600 dark:text-red-300">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 rounded-full on-dark bg-night px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white/10 dark:hover:bg-white/15"
              >
                {isID ? "Coba Lagi" : "Try Again"}
              </button>
            </div>
          )}

          {!error && filteredProjects.length === 0 && (
            <div className="mt-9 rounded-xl border border-line bg-surface px-5 py-14 text-center">
              <p className="text-base font-medium text-ink">
                {isID ? "Belum ada proyek" : "No projects yet"}
              </p>

              <p className="mt-3 text-sm leading-6 text-body">
                {isID
                  ? "Proyek untuk kategori ini belum tersedia."
                  : "There are no projects available in this category yet."}
              </p>
            </div>
          )}

          {!error && filteredProjects.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
              {filteredProjects.map((project, index) => {
                const type = projectType(project.type, isID);
                const isWide = index === 0;

                return (
                  <article
                    key={project.id}
                    data-reveal=""
                    className={`group relative min-w-0 transition-opacity duration-500 starting:opacity-0 ${
                      isWide
                        ? "grid gap-6 sm:col-span-full md:grid-cols-2 md:items-center md:gap-12 lg:gap-16"
                        : "flex flex-col gap-5"
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-line">
                      <Photo
                        src={project.imageUrl ?? type.picture}
                        alt=""
                        fill
                        unoptimized={
                          !project.imageUrl ||
                          !canOptimizeImage(project.imageUrl)
                        }
                        sizes={
                          isWide
                            ? "(max-width: 768px) 100vw, 540px"
                            : "(max-width: 640px) 100vw, 360px"
                        }
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col items-start">
                      <p className="text-sm font-semibold text-accent">
                        {[type.label, project.year].filter(Boolean).join(" · ")}
                      </p>

                      <h3
                        className={`mt-2 break-words transition-colors duration-200 group-hover:text-accent ${
                          isWide ? "type-h2" : "type-h3"
                        }`}
                      >
                        <Link
                          href={`/projects/${encodeURIComponent(project.slug)}`}
                          className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand-deep"
                        >
                          {project.title}
                          <LinkSkeleton />
                        </Link>
                      </h3>

                      {project.client && (
                        <p className="mt-2 text-base font-medium">
                          {project.client}
                        </p>
                      )}

                      {project.projectDetails && (
                        <p
                          className={`mt-2 text-pretty text-base leading-7 text-body ${
                            isWide ? "line-clamp-4" : "line-clamp-3"
                          }`}
                        >
                          {project.projectDetails}
                        </p>
                      )}

                      {project.technologies.length > 0 && (
                        <p className="mt-3 text-sm leading-6 text-body">
                          {project.technologies.slice(0, 4).join(", ")}
                          {project.technologies.length > 4 &&
                            `, +${project.technologies.length - 4}`}
                        </p>
                      )}

                      <span
                        aria-hidden="true"
                        className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-accent"
                      >
                        {isID ? "Lihat proyek" : "View project"}
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
