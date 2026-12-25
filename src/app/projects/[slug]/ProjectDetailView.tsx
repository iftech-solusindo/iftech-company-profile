"use client";

import Link from "next/link";
import Image from "next/image";
import type { ProjectDetail } from "../../lib/data";
import { canOptimizeImage } from "../../lib/image-utils";

import Footer from "../../components/global/Footer";
import NavbarMain from "../../components/global/NavbarMain";
import CTA from "../../components/main/CTA";
import { projectType } from "../project-type";
import { useLanguage } from "../../components/global/LanguageProvider";

export default function ProjectDetailView({
  project,
  loadError = false,
}: {
  project: ProjectDetail | null;
  loadError?: boolean;
}) {
  const { language } = useLanguage();
  const isID = language === "ID";

  const technologies = project?.technologies ?? [];
  const devices = project?.devices ?? [];
  const responsibilities = project?.responsibilities ?? [];

  const type = projectType(project?.type ?? null, isID);
  const facts = [
    { label: isID ? "Klien" : "Client", value: project?.client },
    { label: isID ? "Lokasi" : "Location", value: project?.clientLocation },
    { label: isID ? "Tahun" : "Year", value: project?.year },
    { label: "Platform", value: devices.join(", ") },
    {
      label: isID ? "Teknologi" : "Technology",
      value: technologies.join(", "),
    },
  ].filter((fact) => fact.value);

  const message = loadError
    ? isID
      ? "Proyek belum dapat dimuat. Silakan coba lagi nanti."
      : "This project is temporarily unavailable. Please try again later."
    : isID
      ? "Proyek tidak ditemukan."
      : "Project not found.";

  return (
    <main className="min-h-screen overflow-x-clip bg-surface text-ink">
      <NavbarMain />

      <div className="container-main py-10 sm:py-14">
        <Link
          href="/projects"
          className="text-sm font-semibold text-accent hover:underline"
        >
          {isID ? "← Kembali ke Proyek" : "← Back to Projects"}
        </Link>

        {project ? (
          <article className="mt-8">
            <header>
              <p className="text-sm font-semibold text-accent">
                {[project.category, type.label].filter(Boolean).join(" · ")}
              </p>
              <h1 className="type-h1 mt-3 break-words">{project.title}</h1>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex font-semibold text-accent hover:underline"
                >
                  {isID ? "Kunjungi proyek" : "Visit project"} ↗
                </a>
              )}
            </header>

            <Image
              src={project.imageUrl ?? type.picture}
              alt=""
              width={1600}
              height={900}
              unoptimized={
                !project.imageUrl || !canOptimizeImage(project.imageUrl)
              }
              preload
              fetchPriority="high"
              sizes="(max-width: 1180px) 100vw, 1132px"
              className="mt-8 aspect-[16/10] max-h-[520px] w-full rounded-2xl object-cover sm:mt-10"
            />

            {facts.length > 0 && (
              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 border-b border-line pb-8 sm:mt-10 sm:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] sm:pb-10">
                {facts.map((fact) => (
                  <div key={fact.label} className="min-w-0">
                    <dt className="text-sm text-body">{fact.label}</dt>
                    <dd className="mt-1 break-words text-base font-semibold leading-6">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {project.projectDetails && (
              <section
                data-reveal=""
                className="grid grid-cols-1 gap-4 border-b border-line py-8 sm:py-10 lg:grid-cols-12 lg:gap-16"
              >
                <h2 className="type-h3 lg:col-span-4">
                  {isID ? "Tentang Proyek" : "About the Project"}
                </h2>
                <p className="whitespace-pre-line break-words text-base leading-7 text-body lg:col-span-8">
                  {project.projectDetails}
                </p>
                {project.projectDetailsImageUrl && (
                  <Image
                    src={project.projectDetailsImageUrl}
                    alt=""
                    width={1600}
                    height={900}
                    unoptimized={
                      !canOptimizeImage(project.projectDetailsImageUrl)
                    }
                    sizes="(max-width: 1024px) 100vw, 740px"
                    className="mt-2 max-h-[440px] w-full rounded-2xl object-cover lg:col-span-8 lg:col-start-5"
                  />
                )}
              </section>
            )}

            {project.ourResponsibility && (
              <section
                data-reveal=""
                className="grid grid-cols-1 gap-4 border-b border-line py-8 sm:py-10 lg:grid-cols-12 lg:gap-16"
              >
                <h2 className="type-h3 lg:col-span-4">
                  {isID ? "Tanggung Jawab Kami" : "Our Responsibility"}
                </h2>
                <p className="whitespace-pre-line break-words text-base leading-7 text-body lg:col-span-8">
                  {project.ourResponsibility}
                </p>
                {project.ourResponsibilityImageUrl && (
                  <Image
                    src={project.ourResponsibilityImageUrl}
                    alt=""
                    width={1600}
                    height={900}
                    unoptimized={
                      !canOptimizeImage(project.ourResponsibilityImageUrl)
                    }
                    sizes="(max-width: 1024px) 100vw, 740px"
                    className="mt-2 max-h-[440px] w-full rounded-2xl object-cover lg:col-span-8 lg:col-start-5"
                  />
                )}
              </section>
            )}

            {responsibilities.length > 0 && (
              <section
                data-reveal=""
                className="grid grid-cols-1 gap-4 border-b border-line py-8 sm:py-10 lg:grid-cols-12 lg:gap-16"
              >
                <h2 className="type-h3 lg:col-span-4">
                  {isID ? "Lingkup Pekerjaan" : "Scope of Work"}
                </h2>
                <ul className="list-outside list-disc space-y-2 pl-5 text-base leading-7 text-body lg:col-span-8">
                  {responsibilities.map((item, index) => (
                    <li key={`${index}-${item}`}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.galleryImageUrls.length > 0 && (
              <section className="mt-10">
                <h2 className="type-h3">{isID ? "Galeri" : "Gallery"}</h2>
                <ul
                  className={`mt-5 grid gap-4 ${
                    project.galleryImageUrls.length > 1 ? "sm:grid-cols-2" : ""
                  }`}
                >
                  {project.galleryImageUrls.map((url, index) => (
                    <li key={url} data-reveal="">
                      <Image
                        src={url}
                        alt={`${project.title}, ${isID ? "gambar" : "image"} ${index + 1}`}
                        width={1600}
                        height={900}
                        unoptimized={!canOptimizeImage(url)}
                        sizes={
                          project.galleryImageUrls.length > 1
                            ? "(max-width: 640px) 100vw, 558px"
                            : "(max-width: 1180px) 100vw, 1132px"
                        }
                        className="aspect-[16/10] max-h-[520px] w-full rounded-2xl object-cover"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        ) : (
          <div
            className="mt-8 rounded-2xl border border-line bg-soft px-6 py-14 text-center text-body"
            role={loadError ? "alert" : "status"}
            aria-live="polite"
          >
            {message}
          </div>
        )}
      </div>

      <CTA />

      <Footer />
    </main>
  );
}
