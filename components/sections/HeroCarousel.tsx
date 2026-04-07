"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { heroSlides } from "@/lib/constants/hero";

type Props = {
  index: number;
  onIndexChange: (next: number) => void;
};

export default function HeroCarousel({ index, onIndexChange }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    onIndexChange(emblaApi.selectedScrollSnap());
  }, [emblaApi, onIndexChange]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const selected = emblaApi.selectedScrollSnap();
    if (selected === index) return;
    emblaApi.scrollTo(index, false);
  }, [emblaApi, index]);

  useEffect(() => {
    if (!emblaApi) return;
    const id = window.setInterval(() => {
      emblaApi.scrollNext(false);
    }, 3000);
    return () => window.clearInterval(id);
  }, [emblaApi]);

  return (
    <div
      className="hero-carousel embla"
      role="region"
      aria-roledescription="carousel"
      aria-label="Product highlights"
      ref={emblaRef}
    >
      <div className="hero-carousel-track embla__container">ev r
        {heroSlides.map((slide, i) => (
          <div key={slide.src} className="hero-carousel-slide embla__slide">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="hero-carousel-image"
              sizes="100vw"
              priority={i === 0}
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
