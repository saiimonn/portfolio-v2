"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export default function Carousel({ images, name }: { images: string[]; name: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + images.length) % images.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <section aria-roledescription="carousel" aria-label={`${name} screenshots`} className="mt-16 max-w-4xl">
      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-lg ring-1 ring-foreground/20 shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <div
            key={src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${images.length}`}
            className="relative aspect-16/10 w-full shrink-0 snap-start"
          >
            <Image
              src={src}
              alt={`${name} screenshot ${i + 1}`}
              fill
              priority={i === 0}
              className="object-cover object-top"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-foreground/75">
          <button
            type="button"
            onClick={() => go(current - 1)}
            aria-label="Previous screenshot"
            className="py-2 px-1 hover:text-foreground transition-colors"
          >
            ← Prev
          </button>
          <span aria-live="polite">
            {current + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={() => go(current + 1)}
            aria-label="Next screenshot"
            className="py-2 px-1 hover:text-foreground transition-colors"
          >
            Next →
          </button>
        </div>
      )}
    </section>
  );
}
