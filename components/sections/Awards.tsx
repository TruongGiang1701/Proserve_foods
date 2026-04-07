import Image from "next/image";
import {
  awardsHeading,
  awardsItems,
} from "@/lib/constants/awards";

export default function Awards() {
  return (
    <section
      id="awards"
      className="awards-section"
      aria-labelledby="awards-title"
    >
      <div className="container-custom">
        <h2 id="awards-title" className="awards-title">
          {awardsHeading.title}
        </h2>

        <div className="awards-grid">
          {awardsItems.map((item) => (
            <div key={item.id} className="awards-item">
              <Image
                src={item.imageSrc}
                alt={item.alt}
                width={260}
                height={170}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 220px"
                className="awards-image"
              />
              <p className="awards-caption-title">{item.title}</p>
              <p className="awards-caption-subtitle">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
