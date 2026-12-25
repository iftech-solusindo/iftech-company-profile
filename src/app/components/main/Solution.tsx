"use client";

import Photo from "../global/Photo";
import { useLanguage } from "../global/LanguageProvider";

interface StrengthCardProps {
  title: string;
  description: string;
  imageSrc: string;
  colSpanClass: string;
}

const strengths: Record<"ID" | "EN", StrengthCardProps[]> = {
  ID: [
    {
      title: "Standar Internasional",
      description:
        "Proses pengembangan terstruktur dengan hasil yang bisa dievaluasi.",
      imageSrc: "/main/laptop.jpg",
      colSpanClass: "lg:col-span-2",
    },
    {
      title: "Tim Profesional",
      description:
        "Memahami kebutuhan bisnis Anda dulu, baru menentukan teknologinya.",
      imageSrc: "/main/teamwork.jpg",
      colSpanClass: "",
    },
    {
      title: "Layanan yang Beragam",
      description:
        "Website, aplikasi mobile, custom software, UI/UX, hingga pengadaan perangkat.",
      imageSrc: "/main/developer.jpg",
      colSpanClass: "",
    },
    {
      title: "Model Kerja Sama Variatif",
      description:
        "Cakupan kerja menyesuaikan kebutuhan dan skala proyek Anda.",
      imageSrc: "/main/office.jpg",
      colSpanClass: "lg:col-span-2",
    },
    {
      title: "Dipercaya Banyak Perusahaan",
      description:
        "Melayani institusi dan pemerintahan, perusahaan besar, dan lembaga pendidikan.",
      imageSrc: "/main/meeting.jpg",
      colSpanClass: "md:col-span-2",
    },
  ],

  EN: [
    {
      title: "International Standards",
      description:
        "A structured development process with results you can evaluate.",
      imageSrc: "/main/laptop.jpg",
      colSpanClass: "lg:col-span-2",
    },
    {
      title: "Professional Team",
      description:
        "We understand your business needs first, then choose the technology.",
      imageSrc: "/main/teamwork.jpg",
      colSpanClass: "",
    },
    {
      title: "Diverse Services",
      description:
        "Websites, mobile apps, custom software, UI/UX, and equipment procurement.",
      imageSrc: "/main/developer.jpg",
      colSpanClass: "",
    },
    {
      title: "Flexible Cooperation Models",
      description: "The scope of work adapts to your needs and project scale.",
      imageSrc: "/main/office.jpg",
      colSpanClass: "lg:col-span-2",
    },
    {
      title: "Trusted by Many Companies",
      description:
        "Serving institutions and government, big enterprises, and schools and universities.",
      imageSrc: "/main/meeting.jpg",
      colSpanClass: "md:col-span-2",
    },
  ],
};

export default function OurStrengthSection() {
  const { language } = useLanguage();
  const currentStrengths = strengths[language];

  return (
    <section id="strength" className="w-full bg-mist py-14 sm:py-20">
      <div className="container-main">
        <div
          data-reveal=""
          className="mb-6 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end md:gap-10"
        >
          <div className="shrink-0">
            <h2 className="type-h2 text-heading">
              {language === "ID" ? (
                <>
                  Mengapa Memilih
                  <br />
                  IFTECH SOLUSINDO?
                </>
              ) : (
                <>
                  Why Choose
                  <br />
                  IFTECH SOLUSINDO?
                </>
              )}
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-pretty text-base leading-7 text-body md:text-base">
              {language === "ID"
                ? "5 alasan mengapa IFTECH SOLUSINDO adalah solusi yang tepat untuk memenuhi berbagai kebutuhan teknologi bisnis Anda."
                : "5 reasons why IFTECH SOLUSINDO is the right solution for your business technology needs."}
            </p>
          </div>
        </div>

        <ul className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-5 [scrollbar-color:var(--color-brand)_transparent] [scrollbar-width:thin] md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:p-0 lg:grid-cols-4">
          {currentStrengths.map((item) => (
            <li
              key={item.title}
              data-reveal=""
              className={`group relative h-72 w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-night shadow-[0_3px_14px_-6px_rgba(0,0,0,0.14)] sm:w-[46%] md:h-80 md:w-auto ${item.colSpanClass}`}
            >
              <Photo
                src={item.imageSrc}
                alt=""
                fill
                sizes="(max-width: 768px) 80vw, 580px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/30" />

              <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

              <div className="absolute bottom-0 left-0 z-10 w-full p-5 sm:p-6">
                <h3 className="type-h4 text-white">{item.title}</h3>

                <p className="mt-1.5 max-w-[40ch] text-pretty text-sm leading-6 text-white/85">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
