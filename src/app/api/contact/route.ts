import { after, NextResponse } from "next/server";
import { clientAddress, isRateLimited, parseContact } from "../../lib/contact";
import { notifyContact } from "../../lib/notify";
import { prisma } from "../../lib/prisma";

const MAX_BODY_BYTES = 16_384;

async function readJsonBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();

  if (!reader) {
    throw new SyntaxError("Missing request body");
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      throw new RangeError("Request body is too large");
    }

    chunks.push(value);
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function failure(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ success: false, message }, { status, headers });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return failure("Content-Type must be application/json.", 415);
  }

  const client = clientAddress(request.headers.get("x-forwarded-for"));
  if (isRateLimited(client)) {
    return failure("Too many messages. Please try again later.", 429, {
      "Retry-After": "600",
    });
  }

  try {
    const body = await readJsonBody(request);
    const input = parseContact(body);

    if (!input) {
      return failure("One or more fields are missing or invalid.", 400);
    }

    const isBot = Boolean((body as Record<string, unknown>).website);
    if (!isBot) {
      await prisma.contactMessage.create({ data: input });
      after(() => notifyContact(input));
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    if (error instanceof RangeError) {
      return failure("Request body is too large.", 413);
    }

    if (error instanceof SyntaxError) {
      return failure("Invalid JSON request body.", 400);
    }

    const errorCode =
      error && typeof error === "object" && "code" in error
        ? String(error.code)
        : "UNKNOWN";
    console.error("Contact form error. Error code:", errorCode);

    return failure("Failed to send your message. Please try again later.", 500);
  }
}
