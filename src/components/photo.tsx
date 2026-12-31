"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  reveal = false,
  sizes = "(max-width: 700px) 90vw, 45vw",
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  priority?: boolean;
  reveal?: boolean;
  sizes?: string;
}) {
  const [failedSource, setFailedSource] = useState<StaticImageData | null>(null);
  const [visible, setVisible] = useState(true);
  const frame = useRef<HTMLDivElement>(null);
  const showImage = Boolean(src) && failedSource !== src;

  useEffect(() => {
    if (
      !reveal ||
      !frame.current ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) =>
        setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.15),
      { threshold: [0, 0.15], rootMargin: "-24px 0px -24px 0px" },
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [reveal]);

  return (
    <div
      ref={frame}
      className={`photo ${className}`}
      style={{ aspectRatio: `${src.width} / ${src.height}` }}
      data-reveal={reveal || undefined}
      data-visible={reveal ? visible : undefined}
      role={showImage ? undefined : "img"}
      aria-label={showImage ? undefined : alt}
    >
      {showImage && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={95}
          preload={priority}
          onError={() => setFailedSource(src)}
        />
      )}
    </div>
  );
}
