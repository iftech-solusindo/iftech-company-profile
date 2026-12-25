"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

export default function Photo({ alt, ...props }: ImageProps) {
  const [ready, setReady] = useState(false);

  return (
    <>
      {!ready && (
        <span aria-hidden="true" className="skeleton absolute inset-0" />
      )}
      <Image
        alt={alt}
        {...props}
        onLoad={() => setReady(true)}
        onError={() => setReady(true)}
      />
    </>
  );
}
