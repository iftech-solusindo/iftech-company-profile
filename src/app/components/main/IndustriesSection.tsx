"use client";

import {
  Building2,
  GraduationCap,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "../global/LanguageProvider";

const industries: {
  icon: LucideIcon;
  title: { ID: string; EN: string };
  text: { ID: string; EN: string };
}[] = [
  {
    icon: Landmark,
    title: { ID: "Institusi & Pemerintahan", EN: "Institutions & Government" },
    text: {
      ID: "Sistem informasi dan aplikasi layanan yang mengikuti proses kerja instansi.",
      EN: "Information systems and service applications that follow how the institution works.",
    },
  },
  {
    icon: Building2,
    title: { ID: "Perusahaan Besar", EN: "Big Enterprises" },
    text: {
      ID: "Custom software yang menyesuaikan alur kerja dan kebutuhan operasional.",
      EN: "Custom software shaped around workflows and operational needs.",
    },
  },
  {
    icon: GraduationCap,
    title: { ID: "Lembaga Pendidikan", EN: "Schools & Universities" },
    text: {
      ID: "Website, sistem informasi, dan perangkat IT untuk sekolah dan kampus.",
      EN: "Websites, information systems, and IT equipment for schools and campuses.",
    },
  },
];

export default function IndustriesSection() {
  const { language } = useLanguage();
  const isID = language === "ID";

  return (
    <section className="w-full bg-surface py-14 sm:py-20">
      <div className="container-main">
        <h2 data-reveal="" className="type-h2 text-heading">
          {isID ? "Industri yang Kami Layani" : "Industries We Serve"}
        </h2>
        <p
          data-reveal=""
          className="mt-3 max-w-[60ch] text-base leading-7 text-body"
        >
          {isID
            ? "Solusi teknologi untuk berbagai industri di Indonesia, disesuaikan dengan kebutuhan masing-masing."
            : "Technology solutions for industries across Indonesia, adapted to what each one needs."}
        </p>

        <ul className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-3 lg:gap-5">
          {industries.map((industry) => (
            <li
              key={industry.title.EN}
              data-reveal=""
              className="flex items-start gap-5 rounded-2xl border border-line bg-surface p-6"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-accent">
                <industry.icon aria-hidden="true" size={26} strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="type-h4 text-heading">
                  {industry.title[language]}
                </h3>
                <p className="mt-1 text-pretty text-base leading-6 text-body">
                  {industry.text[language]}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
