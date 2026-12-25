"use client";

import Photo from "../components/global/Photo";

import Footer from "../components/global/Footer";
import NavbarMain from "../components/global/NavbarMain";

import { useLanguage } from "../components/global/LanguageProvider";
import { useContactForm } from "../components/global/useContactForm";

export default function ContactView() {
  const { language } = useLanguage();
  const isID = language === "ID";

  const { handleSubmit, submitting, submitMessage, submitError } =
    useContactForm();

  return (
    <main className="min-h-screen bg-surface font-sans text-ink">
      <NavbarMain />

      <section className="on-dark bg-night text-white">
        <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-28 sm:px-10 sm:pb-14 sm:pt-32 md:px-14 md:pb-16 md:pt-36 lg:px-20 lg:pb-20 xl:px-24">
          <div className="grid grid-cols-1 items-stretch gap-9 lg:grid-cols-12 lg:gap-12">
            <div className="relative min-h-[320px] overflow-hidden rounded-xl bg-neutral-800 sm:min-h-[400px] lg:col-span-5 lg:min-h-[530px]">
              <Photo
                src="/main/workspace.jpg"
                alt={
                  isID
                    ? "Interior kantor modern dengan area kerja profesional"
                    : "Modern office interior with a professional workspace"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                preload
                fetchPriority="high"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/20" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-9">
                <div className="mb-4 flex items-center gap-3 text-sm font-semibold text-accent">
                  <span className="h-px w-7 bg-current" />
                  IFTECH SOLUSINDO
                </div>

                <h2 className="type-h2 max-w-md">
                  {isID
                    ? "Tempat ide bertemu dengan teknologi."
                    : "Where ideas meet technology."}
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/80 sm:text-sm">
                  {isID
                    ? "Mari berkolaborasi untuk membangun solusi digital yang memberikan dampak nyata."
                    : "Let's collaborate to build digital solutions that make a meaningful impact."}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7 lg:py-5">
              <div className="flex items-center gap-3 text-sm font-semibold text-accent">
                <span className="h-px w-7 bg-current" />
                {isID ? "Hubungi Kami" : "Get in Touch"}
              </div>

              <h1 className="type-h1 mt-5 max-w-2xl">
                {isID ? (
                  <>
                    Mari mulai
                    <br />
                    <span className="text-accent">sesuatu yang hebat.</span>
                  </>
                ) : (
                  <>
                    Let&apos;s build
                    <br />
                    <span className="text-accent">something great.</span>
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-base sm:leading-8">
                {isID
                  ? "Apakah Anda membutuhkan partner pengembangan software untuk bisnis? Ceritakan kebutuhan Anda kepada kami. Tim IFTECH siap membantu merancang dan mengembangkan solusi digital yang sesuai dengan tujuan Anda."
                  : "Looking for a software development partner for your business? Tell us about your needs. The IFTECH team is ready to help design and develop digital solutions aligned with your goals."}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <a
                  href="mailto:iftechsolusindo@gmail.com"
                  className="group flex min-w-0 items-start gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-[#F59E0B]/50 hover:bg-white/[0.07] sm:p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/10 text-accent">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white/80">Email</p>

                    <p className="mt-2 break-words text-sm font-medium text-white transition-colors group-hover:text-accent sm:text-sm">
                      iftechsolusindo@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex min-w-0 items-start gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/10 text-accent">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.5 3.5h3l1.5 4-2.2 1.8a14.5 14.5 0 006 6l1.8-2.2 4 1.5v3a2 2 0 01-2 2C11.5 19.6 4.4 12.5 4.4 5.5a2 2 0 012.1-2z"
                      />
                    </svg>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white/80">
                      {isID ? "Telepon" : "Phone"}
                    </p>

                    <p className="mt-2 text-sm font-medium text-white sm:text-sm">
                      0851-7432-0326
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/10 text-accent">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white/80">
                      {isID ? "Lokasi" : "Location"}
                    </p>

                    <p className="mt-2 text-sm font-medium leading-5 text-white sm:text-sm">
                      Perumahan Arga Jaya Jalan Wilis CXVIII, RT.06/RW.3,
                      Maliyan, Kalinegoro, Kec. Mertoyudan, Kabupaten Magelang,
                      Jawa Tengah 56172
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/10 text-accent">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 7v5l3 2"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white/80">
                      {isID ? "Jam Operasional" : "Business Hours"}
                    </p>

                    <p className="mt-2 text-sm font-medium leading-5 text-white sm:text-sm">
                      {isID ? "Senin – Jumat" : "Monday – Friday"}
                      <br />
                      08:00 – 17:00
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-5 text-white/80">
                {isID
                  ? "Punya pertanyaan? Kirimkan pesan melalui formulir di bawah ini."
                  : "Have a question? Send us a message using the form below."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-14 md:px-14 md:py-16 lg:px-20 lg:py-20 xl:px-24">
          <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-16">
            <div data-reveal="" className="lg:col-span-4">
              <div className="flex items-center gap-3 text-sm font-semibold text-accent">
                <span className="h-px w-7 bg-current" />
                {isID ? "Kontak" : "Contact"}
              </div>

              <h2 className="type-h2 mt-5">
                {isID ? (
                  <>
                    Punya proyek
                    <br />
                    <span className="text-accent">dalam pikiran?</span>
                  </>
                ) : (
                  <>
                    Have a project
                    <br />
                    <span className="text-accent">in mind?</span>
                  </>
                )}
              </h2>

              <p className="mt-4 max-w-md text-base leading-7 text-body">
                {isID
                  ? "Ceritakan ide, kebutuhan, atau tantangan bisnis Anda. Kami akan membantu mengeksplorasi solusi yang paling sesuai."
                  : "Tell us about your ideas, requirements, or business challenges. We will help you explore the solution that best fits your needs."}
              </p>

              <div className="mt-7 border-l-2 border-[#F59E0B] pl-4">
                <p className="text-sm font-semibold text-ink">
                  {isID
                    ? "Mari mulai percakapan."
                    : "Let's start a conversation."}
                </p>

                <p className="mt-1 text-sm leading-5 text-body">
                  {isID
                    ? "Lengkapi formulir dan tim kami akan menindaklanjuti pesan Anda."
                    : "Complete the form and our team will follow up on your message."}
                </p>
              </div>
            </div>

            <div data-reveal="" className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-line bg-[#FAFAF8] dark:bg-soft p-5 sm:p-7 md:p-9"
              >
                <div className="grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-semibold text-body"
                    >
                      {isID ? "Nama Lengkap" : "Full Name"}
                      <span className="ml-1 text-accent">*</span>
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      maxLength={120}
                      autoComplete="name"
                      disabled={submitting}
                      placeholder={
                        isID ? "Masukkan nama Anda" : "Enter your name"
                      }
                      className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-neutral-500 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/10 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-semibold text-body"
                    >
                      Email
                      <span className="ml-1 text-accent">*</span>
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      disabled={submitting}
                      placeholder="nama@email.com"
                      className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-neutral-500 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/10 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-sm font-semibold text-body"
                    >
                      {isID ? "Subjek" : "Subject"}
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      maxLength={200}
                      disabled={submitting}
                      placeholder={
                        isID
                          ? "Topik yang ingin dibahas"
                          : "What would you like to discuss?"
                      }
                      className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-neutral-500 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/10 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-sm font-semibold text-body"
                    >
                      {isID ? "Nomor Telepon" : "Phone Number"}
                    </label>

                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      maxLength={30}
                      autoComplete="tel"
                      disabled={submitting}
                      placeholder="+62"
                      className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-neutral-500 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/10 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-semibold text-body"
                  >
                    {isID ? "Pesan Anda" : "Your Message"}
                    <span className="ml-1 text-accent">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={5}
                    maxLength={5000}
                    rows={5}
                    disabled={submitting}
                    placeholder={
                      isID
                        ? "Ceritakan proyek atau kebutuhan yang ingin Anda diskusikan..."
                        : "Tell us about the project or requirements you would like to discuss..."
                    }
                    className="w-full resize-y rounded-lg border border-line bg-surface px-4 py-3 text-sm leading-6 text-ink outline-none transition placeholder:text-neutral-500 focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/10 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>

                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {submitMessage && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 rounded-lg border border-green-200 bg-green-50 dark:border-green-400/30 dark:bg-green-400/10 dark:text-green-300 px-4 py-3 text-sm leading-6 text-green-700"
                  >
                    {submitMessage}
                  </div>
                )}

                {submitError && (
                  <div
                    role="alert"
                    className="mt-5 rounded-lg border border-red-200 bg-red-50 dark:border-red-400/30 dark:bg-red-400/10 dark:text-red-300 px-4 py-3 text-sm leading-6 text-red-700"
                  >
                    {submitError}
                  </div>
                )}

                <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-sm text-sm leading-5 text-body">
                    {isID
                      ? "Kolom bertanda * wajib diisi. Informasi Anda digunakan untuk menindaklanjuti permintaan ini."
                      : "Fields marked * are required. Your information will be used to follow up on your inquiry."}
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex shrink-0 items-center justify-center gap-4 rounded-lg bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-night transition-colors duration-300 hover:bg-[#D97706] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? isID
                        ? "Mengirim Pesan..."
                        : "Sending Message..."
                      : isID
                        ? "Kirim Pesan"
                        : "Send Message"}

                    {!submitting && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <path
                          d="M3 10H17M10 3L17 10L10 17"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
