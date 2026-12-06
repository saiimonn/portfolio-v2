"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Carousel({ images, name }: { images: string[]; name: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + images.length) % images.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  // auto-advance; stops while hovered/touched and for reduced-motion users
  useEffect(() => {
    if (paused || images.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => go(current + 1), 4000);
    return () => clearInterval(id);
  });

  const onScroll = () => {
    const el = track.current;
    if (el) setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${name} screenshots`}
      className="mt-16 mx-auto max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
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
        <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-foreground/75">
          {current + 1} / {images.length}
        </p>
      )}
    </section>
  );
}
