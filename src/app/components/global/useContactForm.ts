"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "./LanguageProvider";

type Status = "idle" | "sending" | "sent" | "limited" | "invalid" | "failed";

const messages = {
  sent: {
    ID: "Pesan berhasil dikirim. Terima kasih telah menghubungi kami.",
    EN: "Your message has been sent successfully. Thank you for contacting us.",
  },
  limited: {
    ID: "Terlalu banyak pesan terkirim. Coba lagi dalam 10 menit.",
    EN: "Too many messages sent. Try again in 10 minutes.",
  },
  invalid: {
    ID: "Periksa kembali nama, email, dan pesan Anda.",
    EN: "Please check your name, email, and message.",
  },
  failed: {
    ID: "Gagal mengirim pesan. Silakan coba kembali.",
    EN: "Failed to send your message. Please try again.",
  },
};

export function useContactForm() {
  const { language } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });

      if (response.ok) {
        form.reset();
        setStatus("sent");
      } else if (response.status === 429) {
        setStatus("limited");
      } else {
        setStatus(response.status < 500 ? "invalid" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  const isError =
    status === "limited" || status === "invalid" || status === "failed";

  return {
    handleSubmit,
    submitting: status === "sending",
    submitMessage: status === "sent" ? messages.sent[language] : "",
    submitError: isError ? messages[status][language] : "",
  };
}
