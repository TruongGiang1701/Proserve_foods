import Image from "next/image";
import Link from "next/link";
import { ctaContent } from "@/lib/constants/cta";

export default function CTA() {
  return (
    <section
      id="contact"
      className="cta-section"
      aria-labelledby="cta-title"
    >
      <div className="cta-media" aria-hidden>
        <Image
          src={ctaContent.backgroundImageSrc}
          alt=""
          fill
          priority
          className="cta-bg-image"
          sizes="100vw"
        />
        <div className="cta-overlay" />
      </div>

      <div className="container-custom cta-inner">
        <div className="cta-copy">
          <div className="cta-kicker">{ctaContent.kicker}</div>
          <h2 id="cta-title" className="cta-title">
            {ctaContent.title}
          </h2>
          <Link href={ctaContent.href} className="cta-button">
            {ctaContent.buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
