"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Globe,
  PackageCheck,
  Palette,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import Photo from "../global/Photo";
import { useLanguage } from "../global/LanguageProvider";

interface ServiceItem {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  wide?: boolean;
}

const services: Record<"ID" | "EN", ServiceItem[]> = {
  ID: [
    {
      slug: "web",
      icon: Globe,
      title: "Website",
      description:
        "Pengembangan website andal untuk mendukung kebutuhan digital Anda",
    },
    {
      slug: "mobile",
      icon: Smartphone,
      title: "Aplikasi Mobile",
      description: "Kembangkan aplikasi mobile yang efisien dan scalable",
    },
    {
      slug: "custom-software",
      icon: Code,
      title: "Custom Software",
      description:
        "Custom software yang scalable dan reliable untuk kebutuhan bisnis",
    },
    {
      slug: "ui-ux",
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Solusi desain UI/UX yang mendukung pengalaman pengguna dan bisnis",
    },
    {
      slug: "procurement",
      icon: PackageCheck,
      title: "Pengadaan Barang",
      description:
        "Penyediaan perangkat dan kebutuhan teknologi sesuai dengan kebutuhan bisnis Anda",
      wide: true,
    },
  ],

  EN: [
    {
      slug: "web",
      icon: Globe,
      title: "Website",
      description: "Reliable website development to support your digital needs",
    },
    {
      slug: "mobile",
      icon: Smartphone,
      title: "Mobile App",
      description: "Build efficient and scalable mobile applications",
    },
    {
      slug: "custom-software",
      icon: Code,
      title: "Custom Software",
      description:
        "Scalable and reliable custom software for your business needs",
    },
    {
      slug: "ui-ux",
      icon: Palette,
      title: "UI/UX Design",
      description:
        "UI/UX design solutions that enhance user experience and business performance",
    },
    {
      slug: "procurement",
      icon: PackageCheck,
      title: "Procurement",
      description:
        "Technology equipment and solutions tailored to your business needs",
      wide: true,
    },
  ],
};

export default function ServicesSection() {
  const { language } = useLanguage();
  const currentServices = services[language];

  return (
    <section
      id="solutions"
      className="w-full bg-surface pb-14 pt-8 sm:pb-20 sm:pt-12"
    >
      <div className="container-main">
        <div className="flex flex-col items-stretch gap-6 sm:gap-10 lg:flex-row lg:gap-12">
          <div
            data-reveal=""
            className="relative min-h-[240px] w-full overflow-hidden rounded-2xl bg-mist sm:min-h-[420px] sm:rounded-3xl lg:min-h-0 lg:w-5/12 lg:self-stretch"
          >
            <Photo
              src="/main/programming.jpg"
              alt={
                language === "ID"
                  ? "Tuts keyboard dengan logo berbagai bahasa pemrograman"
                  : "Keyboard keys showing programming language logos"
              }
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/50 via-black/15 to-black/15" />
          </div>

          <div className="flex w-full flex-col lg:w-7/12">
            <div data-reveal="" className="mb-5 sm:mb-8">
              <h2 className="type-h2 mb-4 text-heading">
                {language === "ID" ? "Layanan Kami" : "Our Services"}
              </h2>

              <p className="max-w-2xl text-base leading-7 text-body sm:text-base">
                {language === "ID" ? (
                  <>
                    IFTECH SOLUSINDO menyediakan berbagai solusi teknologi yang{" "}
                    <strong className="font-semibold text-ink">scalable</strong>{" "}
                    dan berfokus pada{" "}
                    <strong className="font-semibold text-ink">
                      reliability
                    </strong>
                    , mulai dari pengembangan software hingga pengadaan
                    perangkat teknologi untuk mendukung kebutuhan bisnis Anda.
                  </>
                ) : (
                  <>
                    IFTECH SOLUSINDO provides{" "}
                    <strong className="font-semibold text-ink">scalable</strong>{" "}
                    and{" "}
                    <strong className="font-semibold text-ink">reliable</strong>{" "}
                    technology solutions, from software development to
                    technology procurement, designed to support your business
                    needs.
                  </>
                )}
              </p>
            </div>

            <div className="mb-5 grid grid-cols-1 gap-3 sm:mb-8 sm:grid-cols-2 sm:gap-4">
              {currentServices.map((service) => (
                <Link
                  key={service.slug}
                  data-reveal=""
                  href={`/solutions#${service.slug}`}
                  className={`group relative grid grid-cols-[auto_1fr] gap-x-4 rounded-2xl border border-line bg-surface p-5 transition-[border-color,box-shadow] duration-300 hover:border-brand hover:shadow-[0_16px_32px_-16px_rgba(0,0,0,0.35)] sm:p-6 ${
                    service.wide
                      ? "sm:col-span-2 sm:items-center"
                      : "sm:grid-cols-1"
                  }`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-accent transition-colors duration-300 group-hover:bg-brand group-hover:text-night">
                    <service.icon
                      aria-hidden="true"
                      size={22}
                      strokeWidth={1.8}
                    />
                  </span>

                  <div
                    className={`min-w-0 pr-7 ${service.wide ? "" : "sm:mt-5 sm:pr-0"}`}
                  >
                    <h3 className="type-h4 text-heading">{service.title}</h3>

                    <p className="mt-1 text-pretty text-sm leading-6 text-body">
                      {service.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    size={20}
                    className="absolute right-5 top-5 text-body transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:right-6 sm:top-6"
                  />
                </Link>
              ))}
            </div>

            <div>
              <Link
                href="/contactus"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-brand-deep px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-deep"
              >
                {language === "ID"
                  ? "Konsultasikan Kebutuhan"
                  : "Discuss Your Needs"}

                <ArrowRight
                  aria-hidden="true"
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
