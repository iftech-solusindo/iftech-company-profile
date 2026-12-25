import sanitizeHtml from "sanitize-html";

/** Article images may only come from this site's own Supabase Storage. */
function isStoredImage(src: string | undefined): boolean {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return Boolean(
    base &&
    URL.canParse(base) &&
    src?.startsWith(`${new URL(base).origin}/storage/v1/object/public/`),
  );
}

export function sanitizeArticle(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p",
      "br",
      "hr",
      "h2",
      "h3",
      "h4",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "a",
      "ul",
      "ol",
      "li",
      "blockquote",
      "code",
      "pre",
      "img",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "loading"],
    },
    exclusiveFilter: ({ tag, attribs }) =>
      tag === "img" && !isStoredImage(attribs.src),
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      h1: "h2",
      img: sanitizeHtml.simpleTransform("img", { loading: "lazy" }),
      a: sanitizeHtml.simpleTransform("a", {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
      }),
    },
  });
}
