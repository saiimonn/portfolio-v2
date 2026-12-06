"use client";

import { useState } from "react";
import Image from "next/image";

const arrow =
  "absolute top-1/2 -translate-y-1/2 grid size-11 place-items-center rounded-full bg-background/70 text-foreground text-xl backdrop-blur hover:bg-background transition-colors";

export default function Carousel({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);
  const go = (step: number) => setCurrent((c) => (c + step + images.length) % images.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${name} screenshots`}
      className="relative mt-16 aspect-16/10 w-full overflow-hidden rounded-lg ring-1 ring-foreground/20 shadow-2xl"
    >
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`${name} screenshot ${i + 1} of ${images.length}`}
          fill
          priority={i === 0}
          aria-hidden={i !== current}
          className={`object-cover object-top transition-opacity duration-300 ${i === current ? "opacity-100" : "opacity-0"}`}
          sizes="(max-width: 768px) 100vw, 90vw"
        />
      ))}

      {images.length > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className={`${arrow} left-4`}>
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className={`${arrow} right-4`}>
            →
          </button>
        </>
      )}
    </section>
  );
}
