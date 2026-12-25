import assert from "node:assert/strict";
import { test } from "node:test";
import { clientAddress, isRateLimited, parseContact } from "./contact.ts";
import { notifyContact } from "./notify.ts";
import { readingMinutes } from "./reading-time.ts";
import { sanitizeArticle } from "./sanitize.ts";
import { shownDate } from "./shown-date.ts";

test("sanitizeArticle strips active content and keeps formatting", () => {
  const html = sanitizeArticle(
    '<h1>T</h1><p onclick="x()">a<strong>b</strong></p><script>alert(1)</script>' +
      '<img src=x onerror=alert(1)><a href="javascript:alert(1)">c</a><iframe src="//e.com"></iframe>',
  );
  assert.doesNotMatch(html, /script|onclick|onerror|javascript|iframe|<img/i);
  assert.match(html, /<h2>T<\/h2><p>a<strong>b<\/strong><\/p>/);
});

test("sanitizeArticle keeps images from the own storage only", () => {
  const base = "https://project.supabase.co";
  const stored = `${base}/storage/v1/object/public/Iftech-blogs/a.webp`;
  process.env.NEXT_PUBLIC_SUPABASE_URL = base;

  const html = sanitizeArticle(
    `<img src="${stored}" alt="Tim" onerror="x()"><img src="https://evil.test/a.png">` +
      `<img src="${base}.evil.test/storage/v1/object/public/a.png">`,
  );
  assert.equal(html, `<img src="${stored}" alt="Tim" loading="lazy" />`);
});

test("a scheduled article is dated by its schedule, a later edit by the save", () => {
  const saved = new Date("2026-12-25");
  const scheduled = new Date("2027-03-01");
  assert.equal(shownDate({ updatedAt: saved, publishAt: null }), saved);
  assert.equal(
    shownDate({ updatedAt: saved, publishAt: scheduled }),
    scheduled,
  );
  const edited = new Date("2027-04-01");
  assert.equal(shownDate({ updatedAt: edited, publishAt: scheduled }), edited);
});

test("parseContact cleans valid input and rejects bad input", () => {
  const valid = { name: " A ", email: "a@b.co", message: "hi\0" };
  assert.deepEqual(parseContact(valid), {
    name: "A",
    email: "a@b.co",
    phone: null,
    subject: null,
    message: "hi",
  });
  for (const bad of [
    null,
    [],
    "x",
    {},
    { ...valid, name: "  " },
    { ...valid, email: "a@b" },
    { ...valid, message: { $ne: 1 } },
    { ...valid, message: "x".repeat(5_001) },
  ]) {
    assert.equal(parseContact(bad), null);
  }
});

test("isRateLimited blocks the sixth request until the window resets", () => {
  for (let i = 0; i < 5; i++) assert.equal(isRateLimited("ip", 1_000), false);
  assert.equal(isRateLimited("ip", 1_000), true);
  assert.equal(isRateLimited("ip", 1_000, 10), false);
  assert.equal(isRateLimited("other", 1_000), false);
  assert.equal(isRateLimited("ip", 1_000 + 10 * 60_000), false);
});

test("clientAddress ignores hops the sender can forge", () => {
  assert.equal(clientAddress("1.1.1.1, 7.7.7.7"), "7.7.7.7");
  assert.equal(clientAddress("7.7.7.7"), "7.7.7.7");
  assert.equal(clientAddress(null), "unknown");
});

test("notifyContact stays off without a key and never throws", async (t) => {
  const input = {
    name: "A",
    email: "a@b.co",
    phone: null,
    subject: "x\ny",
    message: "hi",
  };
  const calls: RequestInit[] = [];
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, init: RequestInit) => {
      calls.push(init);
      throw new Error("offline");
    },
  );
  t.mock.method(console, "error", () => {});

  delete process.env.RESEND_API_KEY;
  await notifyContact(input);
  assert.equal(calls.length, 0);

  process.env.RESEND_API_KEY = "test";
  process.env.CONTACT_NOTIFY_EMAIL = "team@example.com";
  await notifyContact(input);
  const body = JSON.parse(String(calls[0].body));
  assert.equal(body.reply_to, "a@b.co");
  assert.equal(body.subject, "Pesan baru: x y");
});

test("readingMinutes counts words, not markup", () => {
  assert.equal(readingMinutes(""), 0);
  assert.equal(readingMinutes('<p class="a b c"></p>'), 0);
  assert.equal(readingMinutes("<p>okkkk</p>"), 1);
  assert.equal(readingMinutes("<p>" + "kata ".repeat(401) + "</p>"), 3);
});
