import type { ContactInput } from "./contact";

export async function notifyContact(input: ContactInput): Promise<void> {
  const { RESEND_API_KEY, CONTACT_NOTIFY_EMAIL, CONTACT_FROM_EMAIL } =
    process.env;
  if (!RESEND_API_KEY || !CONTACT_NOTIFY_EMAIL) return;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL || "Website IFTECH <onboarding@resend.dev>",
        to: [CONTACT_NOTIFY_EMAIL],
        reply_to: input.email,
        subject: `Pesan baru: ${input.subject || input.name}`.replace(
          /\s+/g,
          " ",
        ),
        text: [
          `Nama: ${input.name}`,
          `Email: ${input.email}`,
          `Telepon: ${input.phone || "-"}`,
          `Subjek: ${input.subject || "-"}`,
          "",
          input.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact notification failed. Status:", response.status);
    }
  } catch (error) {
    console.error(
      "Contact notification failed:",
      error instanceof Error ? error.name : "UNKNOWN",
    );
  }
}
