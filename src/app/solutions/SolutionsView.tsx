"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

import Footer from "../components/global/Footer";
import { useLanguage } from "../components/global/LanguageProvider";
import NavbarMain from "../components/global/NavbarMain";
import CTA from "../components/main/CTA";
import { canOptimizeImage } from "../lib/image-utils";

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-sm font-bold text-accent">
      <span className="h-px w-7 bg-current" />
      {children}
    </div>
  );
}

const technologies = [
  {
    name: "Laravel",
    logo: "/hero-slider/laravel-96.png",
  },
  {
    name: "Java",
    logo: "/hero-slider/java.svg",
  },
  {
    name: "Spring Boot",
    logo: "/hero-slider/spring-boot.svg",
  },
  {
    name: "Node.js",
    logo: "/hero-slider/nodejs.svg",
  },
  {
    name: "Flutter",
    logo: "/hero-slider/flutter.svg",
  },
  {
    name: "Docker",
    logo: "/hero-slider/docker.svg",
  },
  {
    name: "Next JS",
    logo: "/hero-slider/nextjs.svg",
  },
  {
    name: ".NET",
    logo: "/hero-slider/dotnet.svg",
  },
  {
    name: "Golang",
    logo: "/hero-slider/golang.svg",
  },
];

export default function SolutionsView() {
  const { language } = useLanguage();
  const isID = language === "ID";

  const solutions = [
    {
      slug: "web",
      title: isID ? "Website" : "Websites",
      description: isID
        ? "Dari company profile sampai aplikasi web yang dipakai tim Anda setiap hari."
        : "From company profiles to web apps your team uses every day.",
      points: isID
        ? [
            "Company profile dan landing page",
            "Aplikasi web sesuai alur bisnis",
            "Nyaman dibuka di HP dan desktop",
          ]
        : [
            "Company profiles and landing pages",
            "Web apps that fit your business flow",
            "Comfortable on phones and desktops",
          ],
    },
    {
      slug: "mobile",
      title: isID ? "Aplikasi Mobile" : "Mobile Apps",
      description: isID
        ? "Aplikasi untuk pelanggan atau karyawan Anda, di Android dan iOS."
        : "Apps for your customers or your staff, on Android and iOS.",
      points: isID
        ? [
            "Aplikasi Android dan iOS",
            "Tampilan yang mudah digunakan",
            "Terhubung dengan sistem yang ada",
          ]
        : [
            "Android and iOS apps",
            "Interfaces that are easy to use",
            "Connected to your existing systems",
          ],
    },
    {
      slug: "ui-ux",
      title: isID ? "Desain UI/UX" : "UI/UX Design",
      description: isID
        ? "Tampilan dan alurnya dirancang dulu, supaya bisa Anda coba sebelum masuk ke tahap pembuatan."
        : "We design the screens and the flow first, so you can try them before development starts.",
      points: isID
        ? [
            "Riset kebutuhan pengguna",
            "Wireframe dan prototipe",
            "Desain siap dikembangkan",
          ]
        : [
            "User needs research",
            "Wireframes and prototypes",
            "Designs ready for development",
          ],
    },
    {
      slug: "custom-software",
      title: "Custom Software",
      description: isID
        ? "Software yang dibuat mengikuti proses di perusahaan Anda, untuk kebutuhan yang tidak terpenuhi aplikasi siap pakai."
        : "Software built around your company's process, for needs that ready-made apps do not cover.",
      points: isID
        ? [
            "Mengikuti alur kerja Anda",
            "Integrasi antar sistem",
            "Dapat dikembangkan bertahap",
          ]
        : [
            "Follows your workflow",
            "Integration between systems",
            "Can be extended step by step",
          ],
    },
    {
      slug: "procurement",
      title: isID ? "Pengadaan Barang" : "Procurement",
      description: isID
        ? "Kami carikan perangkat IT sesuai spesifikasi yang dibutuhkan perusahaan Anda."
        : "We source the IT equipment your company needs, to your specifications.",
      points: isID
        ? [
            "Perangkat IT dan perangkat keras",
            "Sesuai spesifikasi perusahaan",
            "Kebutuhan teknologi bisnis lainnya",
          ]
        : [
            "IT equipment and hardware",
            "Matched to company specifications",
            "Other business technology supplies",
          ],
    },
  ];

  const principles = [
    {
      title: isID ? "Relevan" : "Relevant",
      text: isID
        ? "Dibuat untuk masalah yang memang ada di bisnis Anda."
        : "Made for a problem your business really has.",
    },
    {
      title: isID ? "Bisa berkembang" : "Scalable",
      text: isID
        ? "Fitur dan kapasitasnya bisa ditambah saat bisnis Anda tumbuh."
        : "Features and capacity can be added as your business grows.",
    },
    {
      title: isID ? "Terukur" : "Measurable",
      text: isID
        ? "Hasilnya bisa diperiksa terhadap tujuan yang disepakati di awal."
        : "Results can be checked against the goals agreed at the start.",
    },
  ];

  return (
    <main className="min-h-screen overflow-x-clip bg-surface text-ink">
      <NavbarMain />

      <section className="relative overflow-hidden on-dark bg-night text-white">
        <div className="pointer-events-none absolute right-[-180px] top-[-180px] h-[420px] w-[420px] rounded-full border-[75px] border-[#F59E0B]/10 md:h-[520px] md:w-[520px]" />

        <div className="pointer-events-none absolute bottom-[-260px] left-[-180px] h-[440px] w-[440px] rounded-full border-[80px] border-white/[0.025]" />

        <div className="pointer-events-none absolute right-[18%] top-[30%] h-2 w-2 rounded-full bg-[#F59E0B]" />

        <div className="pointer-events-none absolute right-[22%] top-[32%] h-1 w-1 rounded-full bg-white/30" />

        <div className="relative mx-auto max-w-[1180px] px-6 py-14 md:py-18 lg:py-22">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <div className="mb-5 flex items-center gap-3 text-sm font-medium text-white/80">
                <span>IFTECH SOLUSINDO</span>
                <span className="h-px w-7 bg-white/20" />
                <span className="text-accent">
                  {isID ? "Solusi" : "Solutions"}
                </span>
              </div>

              <h1 className="type-h1 max-w-[900px]">
                {isID ? (
                  <>
                    Solusi digital untuk{" "}
                    <span className="text-accent">kebutuhan bisnis.</span>
                  </>
                ) : (
                  <>
                    Digital solutions for{" "}
                    <span className="text-accent">business needs.</span>
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-[650px] text-base leading-7 text-white/80 md:text-base">
                {isID
                  ? "Kami membantu perusahaan merancang, membangun, dan mengembangkan solusi teknologi yang relevan, scalable, dan siap digunakan."
                  : "We help businesses design, build, and evolve technology solutions that are relevant, scalable, and ready for real-world use."}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="border-l border-white/10 pl-5 lg:pl-7">
                <div className="text-3xl font-semibold tracking-[-0.025em] text-white">
                  {solutions.length}
                </div>

                <p className="mt-1 max-w-[180px] text-sm leading-5 text-white/80">
                  {isID ? "Area layanan teknologi" : "Technology service areas"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-2.5 md:mt-10">
            {["Business Focused", "Technology Driven", "Built to Grow"].map(
              (item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm font-medium text-white/80"
                >
                  <span className="text-accent">0{index + 1}</span>

                  <span className="h-1 w-1 rounded-full bg-white/20" />

                  <span>{item}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="container-main grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-16">
          <p data-reveal="" className="type-h2 lg:col-span-7">
            {isID
              ? "Satu tim untuk software dan perangkat IT Anda."
              : "One team for your software and IT equipment."}
          </p>

          <p
            data-reveal=""
            className="text-pretty text-base leading-7 text-body lg:col-span-5"
          >
            {isID
              ? "Layanan di bawah ini bisa dikerjakan sendiri-sendiri atau digabung dalam satu proyek, sesuai kebutuhan Anda."
              : "Each service below can stand alone or be combined in one project, depending on what you need."}
          </p>
        </div>
      </section>

      <section className="bg-soft py-16 sm:py-20 lg:py-24">
        <div className="container-main">
          <h2 data-reveal="" className="type-h2">
            {isID ? "Layanan Kami" : "Our Services"}
          </h2>

          <ul className="mt-8 space-y-14 sm:mt-12 md:space-y-20">
            {solutions.map((item, index) => (
              <li
                key={item.slug}
                id={item.slug}
                className="grid scroll-mt-6 items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-16"
              >
                <Image
                  data-reveal=""
                  src={`/main/solution-${item.slug}.svg`}
                  loading={index === 0 ? "eager" : "lazy"}
                  alt=""
                  width={800}
                  height={500}
                  unoptimized
                  className={`h-auto w-full rounded-2xl ${
                    index % 2 === 1 ? "md:order-last" : ""
                  }`}
                />

                <div data-reveal="">
                  <h3 className="type-h3">{item.title}</h3>

                  <p className="mt-3 max-w-[52ch] text-pretty text-base leading-7 text-body">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-base font-medium leading-6"
                      >
                        <Check
                          aria-hidden="true"
                          size={20}
                          strokeWidth={2.2}
                          className="mt-0.5 shrink-0 text-accent"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface py-10 md:py-12 lg:py-16">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionLabel>Technology Stack</SectionLabel>

              <h2 className="type-h2 mt-4 max-w-[520px]">
                {isID
                  ? "Teknologi yang mendukung setiap solusi."
                  : "Technology behind every solution."}
              </h2>

              <p className="mt-5 max-w-[450px] text-sm leading-6 text-body md:text-sm">
                {isID
                  ? "Kami memilih teknologi berdasarkan kebutuhan, skalabilitas, performa, dan keberlanjutan produk."
                  : "We select technologies based on requirements, scalability, performance, and long-term sustainability."}
              </p>

              <div className="mt-7 border-l-2 border-[#F59E0B] pl-4 md:mt-8">
                <p className="text-sm font-semibold text-ink">
                  Technology agnostic
                </p>

                <p className="mt-1.5 max-w-[350px] text-sm leading-6 text-body">
                  {isID
                    ? "Teknologi dipilih berdasarkan kebutuhan proyek, bukan sekadar mengikuti tren."
                    : "Technology is selected based on project needs, not simply because it is trending."}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                data-reveal=""
                className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3"
              >
                {technologies.map((technology, index) => (
                  <div
                    key={technology.name}
                    className="group relative flex min-h-[130px] flex-col justify-between border-b border-r border-line bg-surface p-4 transition-colors duration-500 ease-out hover:bg-gray-50/80 dark:hover:bg-white/5 md:min-h-[145px] md:p-5"
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F59E0B]/[0.035] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="relative z-10 text-sm font-bold text-body transition-colors duration-300 group-hover:text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="relative z-10 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-gray-50 p-2 transition-[translate,background-color,border-color] duration-500 ease-out group-hover:-translate-y-0.5 group-hover:border-[#F59E0B]/20 group-hover:bg-white">
                        <Image
                          src={technology.logo}
                          alt={`${technology.name} logo`}
                          width={64}
                          height={64}
                          unoptimized={!canOptimizeImage(technology.logo)}
                          sizes="40px"
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="break-words text-sm font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-ink md:text-sm">
                          {technology.name}
                        </p>

                        <p className="mt-1 text-sm text-body transition-colors duration-300 group-hover:text-accent">
                          Technology
                        </p>
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#F59E0B] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="container-main">
          <h2 className="type-h2">
            {isID
              ? "Yang kami jaga di setiap proyek"
              : "What we look after in every project"}
          </h2>

          <dl className="mt-8 grid grid-cols-1 divide-y divide-line border-y border-line sm:mt-10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {principles.map((item) => (
              <div
                key={item.title}
                data-reveal=""
                className="py-6 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0"
              >
                <dt className="type-h3">{item.title}</dt>
                <dd className="mt-2 text-pretty text-base leading-7 text-body">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CTA />

      <Footer />
    </main>
  );
}
