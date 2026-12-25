"use client";

import { useState } from "react";
import Image from "next/image";
import Photo from "../components/global/Photo";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";

import Footer from "../components/global/Footer";
import { useLanguage } from "../components/global/LanguageProvider";
import NavbarMain from "../components/global/NavbarMain";
import HowWeWork from "./HowWeWork";

function Principles({ isID }: { isID: boolean }) {
  const [active, setActive] = useState(0);

  const principles = [
    {
      image: "/main/principle-business.svg",
      title: isID ? "Pahami bisnisnya dulu" : "Understand the business first",
      description: isID
        ? "Pembahasan pertama selalu soal masalah yang ingin diselesaikan dan siapa yang terdampak. Pilihan teknologi menyusul setelah itu jelas."
        : "The first conversation is always about the problem to solve and who it affects. Technology choices come once that is clear.",
    },
    {
      image: "/main/principle-technology.svg",
      title: isID
        ? "Pilih teknologi yang sesuai"
        : "Choose technology that fits",
      description: isID
        ? "Teknologi kami pilih berdasarkan kebutuhan proyek, bukan karena sedang tren. Sistemnya harus andal dan mudah dirawat."
        : "We choose technology for what the project needs, not because it is trending. The system has to be reliable and easy to maintain.",
    },
    {
      image: "/main/principle-open.svg",
      title: isID
        ? "Terbuka selama proyek berjalan"
        : "Stay open throughout the project",
      description: isID
        ? "Anda tahu apa yang sedang dikerjakan dan apa yang masih perlu diputuskan. Kendala kami sampaikan sejak awal."
        : "You know what is being worked on and what still needs a decision. We raise problems early.",
    },
  ];

  return (
    <div
      data-reveal=""
      className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-surface sm:mt-14 md:grid-cols-2"
    >
      <div className="relative min-h-[260px] bg-[#fff6e6] sm:min-h-[320px] md:min-h-[480px]">
        {principles.map((item, index) => (
          <Image
            key={item.image}
            src={item.image}
            alt=""
            fill
            unoptimized
            className={`object-contain object-bottom px-4 pt-4 transition-opacity duration-500 ${
              active === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:p-12">
        <h2 className="type-h2">{isID ? "Prinsip Kami" : "Our Principles"}</h2>

        <div className="divide-y divide-line border-t border-line">
          {principles.map((item, index) => {
            const isOpen = active === index;
            const Icon = isOpen ? Minus : Plus;

            return (
              <div key={item.image}>
                <h3 className="type-h4">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-expanded={isOpen}
                    aria-controls={`principle-${index}`}
                    className="flex w-full items-center justify-between gap-4 rounded-sm py-4 text-left transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
                  >
                    {item.title}
                    <Icon
                      aria-hidden="true"
                      size={18}
                      className="shrink-0 text-accent"
                    />
                  </button>
                </h3>

                <div
                  id={`principle-${index}`}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-pretty pb-5 text-base leading-7 text-body">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function AboutView() {
  const { language } = useLanguage();
  const isID = language === "ID";

  const facts = [
    {
      value: isID ? "Sejak 2024" : "Since 2024",
      label: isID ? "Mengerjakan proyek IT" : "Working on IT projects",
    },
    {
      value: isID ? "5 layanan" : "5 services",
      label: isID ? "Software dan perangkat IT" : "Software and IT equipment",
    },
    {
      value: "Magelang",
      label: isID ? "Kantor di Jawa Tengah" : "Office in Central Java",
    },
  ];

  const steps = [
    {
      title: isID ? "Memahami Kebutuhan" : "Understanding Needs",
      text: isID
        ? "Kami pelajari siapa yang akan memakai sistemnya dan bagaimana mereka bekerja sekarang."
        : "We learn who will use the system and how they work today.",
    },
    {
      title: isID ? "Merancang Solusi" : "Designing Solutions",
      text: isID
        ? "Kami buat wireframe dan prototipe, supaya alurnya bisa Anda periksa sebelum dibangun."
        : "We make wireframes and a prototype, so you can check the flow before we build it.",
    },
    {
      title: isID ? "Membangun & Mengembangkan" : "Building & Extending",
      text: isID
        ? "Sistem kami bangun sesuai rancangan, lalu kami tambah bertahap saat kebutuhannya berubah."
        : "We build to the agreed design, then extend the system in stages as needs change.",
    },
  ];

  const services = [
    {
      image: "/main/web.jpg",
      href: "/solutions#web",
      title: isID ? "Website & Aplikasi Mobile" : "Websites & Mobile Apps",
      description: isID
        ? "Company profile, aplikasi web, dan aplikasi Android maupun iOS, termasuk desain UI/UX-nya."
        : "Company profiles, web apps, and Android and iOS apps, including the UI/UX design.",
      link: isID ? "Lihat layanan web" : "See web services",
    },
    {
      image: "/main/laptop.jpg",
      href: "/solutions#custom-software",
      title: "Custom Software",
      description: isID
        ? "Sistem yang dibuat mengikuti proses operasional perusahaan dan terintegrasi dengan sistem lain."
        : "Systems built around how your company operates and integrated with your other systems.",
      link: isID ? "Lihat custom software" : "See custom software",
    },
    {
      image: "/main/procurement.jpg",
      href: "/solutions#procurement",
      title: isID ? "Pengadaan Perangkat IT" : "IT Procurement",
      description: isID
        ? "Perangkat IT, perangkat keras, dan kebutuhan teknologi lain sesuai spesifikasi perusahaan Anda."
        : "IT equipment, hardware, and other technology supplies that match your company's specifications.",
      link: isID ? "Lihat pengadaan" : "See procurement",
    },
  ];

  return (
    <main className="min-h-screen overflow-x-clip bg-surface text-ink">
      <NavbarMain />

      <section className="relative overflow-hidden bg-[#B9470B] text-white">
        <div className="container-main relative z-10 flex flex-col justify-center pb-10 pt-10 sm:pb-14 sm:pt-14 lg:min-h-[600px] lg:pb-32 lg:pt-20 xl:min-h-[650px]">
          <div className="lg:w-[47%]">
            <nav
              aria-label={isID ? "Lokasi halaman" : "Breadcrumb"}
              className="flex items-center gap-2.5 text-sm font-medium"
            >
              <Link href="/" className="hover:underline">
                {isID ? "Beranda" : "Home"}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">
                {isID ? "Tentang Kami" : "About Us"}
              </span>
            </nav>

            <h1 className="type-h1 mt-6 sm:mt-8 sm:whitespace-nowrap">
              {isID ? "Mengenal" : "About"}
              <br />
              IFTECH SOLUSINDO
            </h1>

            <p className="mt-5 max-w-[52ch] text-pretty text-base leading-7 sm:mt-6 sm:leading-8">
              {isID
                ? "CV. Information Technology Solusi Indonesia membuat website, aplikasi mobile, dan custom software, serta menyediakan perangkat IT untuk kebutuhan bisnis Anda."
                : "CV. Information Technology Solusi Indonesia builds websites, mobile apps, and custom software, and supplies IT equipment for your business."}
            </p>

            <dl className="mt-8 grid max-w-[520px] grid-cols-3 divide-x divide-white/25 sm:mt-10">
              {facts.map((fact) => (
                <div
                  key={fact.value}
                  className="flex flex-col-reverse justify-end px-3 first:pl-0 sm:px-6"
                >
                  <dt className="mt-2 text-balance text-sm font-medium leading-5">
                    {fact.label}
                  </dt>
                  <dd className="whitespace-nowrap text-base font-bold leading-tight sm:text-lg">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="relative h-[250px] sm:h-[360px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[55%]">
          <Photo
            src="/main/team.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-[50%_30%]"
          />

          <div className="absolute inset-0 bg-black/15" />

          <div className="absolute inset-0 bg-linear-to-b from-[#B9470B] to-transparent to-50% lg:bg-linear-to-r" />
        </div>
      </section>

      <section className="container-main relative z-20 -mt-6 sm:-mt-12">
        <ol className="grid grid-cols-1 divide-y divide-line rounded-2xl border border-line bg-surface shadow-[0_16px_45px_rgba(0,0,0,0.07)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="type-h4 tabular-nums text-accent"
              >
                {index + 1}
              </span>

              <div>
                <h2 className="type-h4">{step.title}</h2>

                <p className="mt-1.5 text-pretty text-sm leading-6 text-body">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-main py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-16">
          <p data-reveal="" className="type-h2 lg:col-span-7">
            {isID
              ? "Kami membuat sistem yang dipakai orang untuk bekerja setiap hari."
              : "We build systems people use to do their work every day."}
          </p>

          <p
            data-reveal=""
            className="text-pretty text-base leading-7 text-body lg:col-span-5"
          >
            {isID
              ? "Klien kami adalah institusi dan pemerintahan, perusahaan besar, dan lembaga pendidikan. Untuk mereka, kami mengerjakan aplikasi, layanan digital, mobile, AI, dan security."
              : "Our clients are institutions and government, big enterprises, and schools and universities. For them, we work on applications, digital services, mobile, AI, and security."}
          </p>
        </div>

        <Principles isID={isID} />
      </section>

      <section className="bg-night py-16 text-white sm:py-20 lg:py-24">
        <div className="container-main grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/20">
          <div data-reveal="" className="md:pr-10 lg:pr-14">
            <h2 className="type-h2">{isID ? "Misi Kami" : "Our Mission"}</h2>

            <p className="mt-4 text-pretty text-base leading-7 text-white/85">
              {isID
                ? "Menghadirkan solusi teknologi yang inovatif, andal, dan tepat guna dengan memahami kebutuhan bisnis, membangun kemitraan yang kuat, serta membantu pelanggan meningkatkan efisiensi dan mencapai tujuan mereka."
                : "To deliver innovative, reliable, and effective technology solutions by understanding business needs, building strong partnerships, and helping customers improve efficiency and achieve their goals."}
            </p>
          </div>

          <div data-reveal="" className="md:pl-10 lg:pl-14">
            <h2 className="type-h2">{isID ? "Visi Kami" : "Our Vision"}</h2>

            <p className="mt-4 text-pretty text-base leading-7 text-white/85">
              {isID
                ? "Menjadi mitra teknologi terpercaya yang mendorong transformasi digital dan menciptakan dampak positif bagi bisnis serta masyarakat melalui solusi teknologi yang berkelanjutan."
                : "To become a trusted technology partner that drives digital transformation and creates a positive impact on businesses and society through sustainable technology solutions."}
            </p>
          </div>
        </div>
      </section>

      <HowWeWork isID={isID} />

      <section className="py-16 sm:py-20 lg:py-28">
        <div className="container-main">
          <div
            data-reveal=""
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-10"
          >
            <h2 className="type-h2">
              {isID ? "Apa yang Kami Lakukan" : "What We Do"}
            </h2>

            <p className="text-base leading-7 text-body">
              {isID
                ? "Cakupan tiap layanan bisa Anda lihat di halaman Solusi."
                : "The Solutions page shows what each service covers."}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 sm:mt-12 md:grid-cols-3 md:gap-6 lg:gap-8">
            {services.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                data-reveal=""
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-line">
                  <Photo
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover object-[50%_35%] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <h3 className="type-h3 mt-6 transition-colors duration-300 group-hover:text-accent">
                  {item.title}
                </h3>

                <p className="mt-2 text-pretty text-base leading-7 text-body">
                  {item.description}
                </p>

                <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-accent">
                  {item.link}

                  <ArrowRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
