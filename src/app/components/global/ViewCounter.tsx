"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Reports each page once per visit. No cookie and no visitor data is kept. */
export default function ViewCounter() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const key = `viewed:${pathname}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      return;
    }

    fetch("/api/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname }),
      keepalive: true,
    }).catch(() => undefined);
  }, [pathname]);

  return null;
}
