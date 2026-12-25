"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import {
  AppWindow,
  ArrowDown,
  ArrowRight,
  Check,
  Database,
  Laptop,
  Smartphone,
  Truck,
} from "lucide-react";

function Avatar({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <Image
      src={`/main/avatar-${name}.svg`}
      alt=""
      width={48}
      height={48}
      unoptimized
      className={`size-12 shrink-0 rounded-full ${className}`}
    />
  );
}

function SimpleFirst({ isID }: { isID: boolean }) {
  return (
    <div className="flex w-full max-w-[380px] flex-col gap-5">
      <div className="flex items-end gap-3">
        <Avatar name="client" />
        <p className="rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm font-medium leading-5">
          {isID
            ? "Pelanggan kami perlu melihat katalog dan harga."
            : "Our customers need to see the catalog and prices."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div
          data-reveal="pop"
          className="relative rounded-2xl border-2 border-brand bg-brand p-4"
        >
          <span className="absolute -right-2.5 -top-2.5 flex size-7 items-center justify-center rounded-full bg-brand-deep text-white">
            <Check size={16} strokeWidth={3} />
          </span>
          <AppWindow size={26} strokeWidth={1.8} />
          <p className="mt-4 text-base font-semibold leading-5">Website</p>
          <p className="mt-1 text-sm leading-5">
            {isID ? "Sudah cukup" : "Enough for this"}
          </p>
        </div>

        <div
          data-reveal="pop"
          className="rounded-2xl border-2 border-dashed border-[#b99a68] p-4 text-[#5f4e38]"
        >
          <Smartphone size={26} strokeWidth={1.8} />
          <p className="mt-4 text-base font-semibold leading-5">
            {isID ? "Aplikasi" : "App"}
          </p>
          <p className="mt-1 text-sm leading-5">
            {isID ? "Belum perlu" : "Not needed yet"}
          </p>
        </div>
      </div>
    </div>
  );
}

function StepIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#2b2523] text-brand">
      {children}
    </span>
  );
}

function Flow({
  steps,
}: {
  steps: { visual: ReactNode; who: string; action: string }[];
}) {
  return (
    <div className="flex w-full max-w-[600px] flex-col items-stretch sm:flex-row">
      {steps.map((step, index) => (
        <div key={step.who} className="contents">
          {index > 0 && (
            <span className="flex shrink-0 items-center justify-center py-1.5 text-white sm:px-2 sm:py-0">
              <ArrowDown size={20} className="sm:hidden" />
              <ArrowRight size={20} className="hidden sm:block" />
            </span>
          )}
          <div
            data-reveal="pop"
            className="flex flex-1 items-center gap-4 rounded-2xl bg-white p-4 sm:flex-col sm:items-start sm:gap-6"
          >
            {step.visual}
            <div>
              <p className="text-base font-semibold leading-5">{step.who}</p>
              <p className="mt-1 text-sm leading-5 text-[#5c524a]">
                {step.action}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function YourWorkflow({ isID }: { isID: boolean }) {
  return (
    <Flow
      steps={[
        {
          visual: <Avatar name="staff" />,
          who: isID ? "Staf" : "Staff",
          action: isID ? "Mengisi permintaan" : "Fills in a request",
        },
        {
          visual: <Avatar name="manager" />,
          who: isID ? "Manajer" : "Manager",
          action: isID ? "Memberi persetujuan" : "Gives approval",
        },
        {
          visual: (
            <StepIcon>
              <Database size={22} strokeWidth={1.8} />
            </StepIcon>
          ),
          who: isID ? "Sistem lama Anda" : "Your current system",
          action: isID ? "Datanya ikut tercatat" : "Gets the data too",
        },
      ]}
    />
  );
}

function InStages({ isID }: { isID: boolean }) {
  const stages = [
    {
      name: isID ? "Pesanan" : "Orders",
      status: isID ? "Sudah dipakai" : "In use",
      className: "h-[45%] bg-[#2b2523] text-white",
    },
    {
      name: isID ? "Laporan" : "Reports",
      status: isID ? "Sedang dibuat" : "Being built",
      className: "h-[70%] bg-white",
    },
    {
      name: isID ? "Aplikasi mobile" : "Mobile app",
      status: isID ? "Menyusul" : "Later",
      className:
        "h-[95%] border-2 border-b-0 border-dashed border-[#2b2523]/60",
    },
  ];

  return (
    <div className="grid w-full max-w-[600px] grid-cols-3 items-end gap-2 self-stretch sm:gap-3">
      {stages.map((stage) => (
        <div
          key={stage.name}
          data-reveal="grow"
          className={`rounded-t-2xl p-2.5 sm:p-5 ${stage.className}`}
        >
          <p className="text-sm font-semibold leading-5 sm:text-base">
            {stage.name}
          </p>
          <p className="mt-1 text-sm leading-5">{stage.status}</p>
        </div>
      ))}
    </div>
  );
}

function StillHere({ isID }: { isID: boolean }) {
  return (
    <div className="flex w-full max-w-[380px] flex-col gap-4">
      <p className="text-center text-sm font-medium text-[#5f4e38]">
        {isID ? "Setelah proyek selesai" : "After the project is finished"}
      </p>

      <div className="flex items-end gap-3">
        <Avatar name="client" />
        <p className="rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm font-medium leading-5">
          {isID
            ? "Bisa ditambah laporan bulanan?"
            : "Can we add a monthly report?"}
        </p>
      </div>

      <div data-reveal="pop" className="flex items-end justify-end gap-3">
        <p className="rounded-2xl rounded-br-sm bg-[#2b2523] px-4 py-3 text-sm font-medium leading-5 text-white">
          {isID
            ? "Bisa. Kami pelajari dulu kebutuhannya, ya."
            : "Yes. Let us look at what you need first."}
        </p>
        <Avatar name="team" />
      </div>
    </div>
  );
}

function MatchingSpecs({ isID }: { isID: boolean }) {
  const specs = ["RAM 16 GB", "SSD 512 GB", "Windows 11 Pro"];

  return (
    <div className="w-full max-w-[320px] rounded-2xl bg-white p-5">
      <div className="flex items-center gap-4">
        <StepIcon>
          <Laptop size={22} strokeWidth={1.8} />
        </StepIcon>
        <div>
          <p className="text-base font-semibold leading-5">
            {isID ? "Laptop kerja" : "Work laptops"}
          </p>
          <p className="mt-1 text-sm leading-5 text-[#5c524a]">
            {isID ? "Untuk 10 staf" : "For 10 staff"}
          </p>
        </div>
      </div>

      <ul className="mt-4 divide-y divide-[#eee3d0] border-t border-[#eee3d0] text-sm font-medium">
        {specs.map((spec) => (
          <li key={spec} className="flex items-center justify-between py-2.5">
            {spec}
            <span className="flex size-5 items-center justify-center rounded-full bg-brand-deep text-white">
              <Check size={12} strokeWidth={3.5} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuoteFirst({ isID }: { isID: boolean }) {
  return (
    <Flow
      steps={[
        {
          visual: <Avatar name="client" />,
          who: isID ? "Anda" : "You",
          action: isID ? "Kirim daftar kebutuhan" : "Send your list",
        },
        {
          visual: <Avatar name="team" />,
          who: "IFTECH",
          action: isID ? "Kirim penawaran" : "Sends a quotation",
        },
        {
          visual: (
            <StepIcon>
              <Truck size={22} strokeWidth={1.8} />
            </StepIcon>
          ),
          who: isID ? "Pengiriman" : "Delivery",
          action: isID ? "Setelah Anda setuju" : "Once you approve",
        },
      ]}
    />
  );
}

interface Practice {
  title: string;
  text: string;
  picture: ReactNode;
}

const slots = [
  { column: "lg:col-span-5", panel: "items-center bg-[#fde8c4] py-8" },
  { column: "lg:col-span-7", panel: "items-center bg-brand-deep py-8" },
  { column: "lg:col-span-7", panel: "bg-brand pt-6" },
  { column: "lg:col-span-5", panel: "items-center bg-[#fde8c4] py-8" },
];

export default function HowWeWork({ isID }: { isID: boolean }) {
  const [active, setActive] = useState(0);

  const tabs: {
    id: string;
    label: string;
    intro: string;
    practices: Practice[];
  }[] = [
    {
      id: "software",
      label: "Software",
      intro: isID
        ? "Ini yang bisa Anda harapkan, dari diskusi pertama sampai setelah sistemnya dipakai."
        : "What you can expect, from the first conversation until after the system is in use.",
      practices: [
        {
          title: isID ? "Mulai dari yang sederhana" : "Start simple",
          text: isID
            ? "Kalau website sudah cukup untuk menyelesaikan masalahnya, kami tidak akan menyarankan aplikasi."
            : "If a website is enough to solve the problem, we will not suggest an app.",
          picture: <SimpleFirst isID={isID} />,
        },
        {
          title: isID ? "Mengikuti alur kerja Anda" : "Follow your workflow",
          text: isID
            ? "Software menyesuaikan proses di tim Anda dan bisa dihubungkan dengan sistem yang sudah berjalan."
            : "The software fits your team's process and can connect to the systems you already run.",
          picture: <YourWorkflow isID={isID} />,
        },
        {
          title: isID ? "Dikembangkan bertahap" : "Extend in stages",
          text: isID
            ? "Bagian yang paling dibutuhkan dikerjakan lebih dulu. Fitur lain menyusul saat bisnis memerlukannya."
            : "The part you need most comes first. Other features follow when the business needs them.",
          picture: <InStages isID={isID} />,
        },
        {
          title: isID ? "Tetap mendampingi" : "Stay available",
          text: isID
            ? "Setelah proyek pertama selesai, Anda tetap bisa menghubungi kami untuk perbaikan dan pengembangan."
            : "After the first project is finished, you can still come to us for fixes and further development.",
          picture: <StillHere isID={isID} />,
        },
      ],
    },
    {
      id: "procurement",
      label: isID ? "Pengadaan Barang" : "Procurement",
      intro: isID
        ? "Ini yang bisa Anda harapkan, dari daftar kebutuhan sampai barangnya Anda terima."
        : "What you can expect, from your list of needs until you receive the goods.",
      practices: [
        {
          title: isID ? "Sesuai spesifikasi Anda" : "Matched to your specs",
          text: isID
            ? "Kami mencari perangkat yang memenuhi spesifikasi perusahaan Anda, bukan yang sekadar tersedia."
            : "We look for equipment that meets your company's specifications, not whatever is in stock.",
          picture: <MatchingSpecs isID={isID} />,
        },
        {
          title: isID ? "Penawaran lebih dulu" : "Quotation first",
          text: isID
            ? "Anda melihat rincian barang dan harganya sebelum memutuskan. Pesanan baru diproses setelah Anda setuju."
            : "You see the items and prices before you decide. We process the order only after you approve it.",
          picture: <QuoteFirst isID={isID} />,
        },
        {
          title: isID
            ? "Berbagai perangkat lewat satu tim"
            : "Different equipment, one team",
          text: isID
            ? "Perangkat IT, perangkat keras, dan kebutuhan teknologi lain bisa Anda minta sekaligus."
            : "Ask for IT equipment, hardware, and other technology supplies in one request.",
          picture: (
            <Image
              src="/main/procurement-shelf.svg"
              alt=""
              fill
              unoptimized
              className="object-cover"
            />
          ),
        },
        {
          title: isID ? "Dicek sebelum diserahkan" : "Checked before handover",
          text: isID
            ? "Jenis dan jumlah barang kami cocokkan dengan pesanan sebelum kami serahkan kepada Anda."
            : "We check the type and number of items against the order before handing them over.",
          picture: (
            <Image
              src="/main/procurement-handover.svg"
              alt=""
              fill
              unoptimized
              className="object-contain object-bottom px-4 pt-5"
            />
          ),
        },
      ],
    },
  ];

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const next = 1 - active;
    setActive(next);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  }

  return (
    <section className="bg-soft py-16 sm:py-20 lg:py-28">
      <div className="container-main">
        <div
          data-reveal=""
          className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-6"
        >
          <h2 className="type-h2 lg:col-span-7">
            {isID ? "Cara kami bekerja dengan Anda" : "How we work with you"}
          </h2>

          <p className="text-pretty text-base leading-7 text-body lg:col-span-5">
            {tabs[active].intro}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={isID ? "Jenis layanan" : "Type of service"}
          onKeyDown={onKeyDown}
          className="mt-8 grid grid-cols-2 gap-1 rounded-full border border-line bg-surface p-1 sm:inline-grid"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls={`panel-${tab.id}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              className={`min-h-11 whitespace-nowrap rounded-full px-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep sm:px-7 sm:text-base ${
                active === index
                  ? "bg-brand-deep text-white"
                  : "text-body hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={active !== index}
            className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 transition-opacity duration-500 starting:opacity-0 sm:mt-10 lg:grid-cols-12 lg:gap-y-16"
          >
            {tab.practices.map((item, slot) => (
              <div
                key={item.title}
                data-reveal=""
                className={slots[slot].column}
              >
                <div
                  aria-hidden="true"
                  className={`relative flex min-h-[300px] justify-center overflow-hidden rounded-2xl px-5 text-[#2b2523] sm:px-8 ${slots[slot].panel}`}
                >
                  {item.picture}
                </div>

                <h3 className="type-h3 mt-6">{item.title}</h3>

                <p className="mt-2 max-w-[56ch] text-pretty text-base leading-7 text-body">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
