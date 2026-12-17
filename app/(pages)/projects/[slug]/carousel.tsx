"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const arrow =
  "grid size-11 shrink-0 place-items-center rounded-full border border-foreground/50 text-xl hover:bg-foreground hover:text-background transition-colors";

export default function Carousel({ images, name }: { images: { src: string; caption: string }[]; name: string }) {
  const [current, setCurrent] = useState(0);
  const touchX = useRef<number | null>(null);
  const many = images.length > 1;
  const go = (step: number) => setCurrent((c) => (c + step + images.length) % images.length);

  return (
    <section aria-roledescription="carousel" aria-label={`${name} screenshots`} className="mt-7 md:mt-10">
      <div
        className="relative aspect-16/10 w-full overflow-hidden rounded-lg ring-1 ring-foreground/20 shadow-2xl touch-pan-y touch-pinch-zoom"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (many && Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {images.map(({ src, caption }, i) => (
          <Image
            key={src}
            src={src}
            alt={caption}
            fill
            priority={i === 0}
            aria-hidden={i !== current}
            className={`object-cover object-top motion-safe:transition-opacity duration-300 ${i === current ? "opacity-100" : "opacity-0"}`}
            sizes="(max-width: 768px) 100vw, 90vw"
          />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <p aria-live="polite" className="flex-1 text-sm text-foreground/90">
          {many && <span className="mr-3 tabular-nums">{current + 1} / {images.length}</span>}
          {images[current].caption}
        </p>
        {many && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className={arrow}>←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className={arrow}>→</button>
          </>
        )}
      </div>
    </section>
  );
}
