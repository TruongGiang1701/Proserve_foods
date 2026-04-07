"use client";

import Link from "next/link";
import { useState } from "react";
import { heroContent } from "@/lib/constants/hero";
import HeroCarousel from "@/components/sections/HeroCarousel";
import HeroDots from "@/components/sections/HeroDots";

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);

  return (
    <section className="hero-banner" aria-labelledby="hero-heading">
      <HeroCarousel index={slideIndex} onIndexChange={setSlideIndex} />
      <div
        aria-hidden
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[rgba(0,0,0,0.62)] via-[rgba(0,0,0,0.28)] to-[rgba(0,0,0,0.08)]"
      />
      <div className="container-custom relative z-[2] flex items-center min-h-[min(72vh,560px)] py-12 pointer-events-none">
        <div className="max-w-[36rem] pointer-events-auto">
          <h1 id="hero-heading" className="hero-banner-title">
            <span className="hero-banner-title-line">
              {heroContent.titleLine1}
            </span>
            <span className="hero-banner-title-line">
              {heroContent.titleLine2}
            </span>
            <span className="hero-banner-title-accent">
              {heroContent.titleAccent}
            </span>
          </h1>
          <p className="hero-banner-desc">{heroContent.description}</p>
          <Link href={heroContent.ctaHref} className="hero-banner-cta">
            {heroContent.ctaLabel}
          </Link>
        </div>
      </div>
      <HeroDots index={slideIndex} onSelect={setSlideIndex} />
    </section>
  );
}
