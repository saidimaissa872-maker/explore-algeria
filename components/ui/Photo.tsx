"use client";

import { useState } from "react";
import ScenicVisual from "@/components/ui/ScenicVisual";
import { photoMeta } from "@/data/photos";
import { cn } from "@/lib/utils";
import type { VisualVariant } from "@/types";

export default function Photo({
  photoKey,
  alt,
  variant,
  seed,
  instance,
  className,
  sizes,
  priority = false
}: {
  photoKey: string;
  alt: string;
  variant: VisualVariant;
  seed?: string;
  instance?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const meta = photoMeta(photoKey);

  if (!meta || failed) {
    return (
      <ScenicVisual
        variant={variant}
        seed={seed ?? photoKey}
        instance={instance}
        label={alt}
        className={className}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${photoKey}-1600.jpg`}
      srcSet={`/images/${photoKey}-800.jpg 800w, /images/${photoKey}-1600.jpg 1600w, /images/${photoKey}-1920.jpg 1920w`}
      sizes={
        sizes ??
        "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      }
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
      style={{ objectPosition: meta.position ?? "center" }}
    />
  );
}
