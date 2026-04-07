"use client";

import { heroSlides } from "@/lib/constants/hero";

type Props = {
  index: number;
  onSelect: (i: number) => void;
};

export default function HeroDots({ index, onSelect }: Props) {
  return (
    <div className="hero-carousel-dots" role="tablist" aria-label="Slides">
      {heroSlides.map((_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === index}
          aria-label={`Slide ${i + 1} of ${heroSlides.length}`}
          className={`hero-carousel-dot${i === index ? " hero-carousel-dot--active" : ""}`}
          onClick={() => onSelect(i)}
        />
      ))}
    </div>
  );
}
