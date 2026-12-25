"use client";

import { useLinkStatus } from "next/link";

export default function LinkSkeleton() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span
      aria-hidden="true"
      className="skeleton pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-80 transition-opacity delay-100 duration-300 starting:opacity-0"
    />
  );
}
