import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section id="sustainability-products" className="about-section">
      <div className="container-custom about-grid">
        <article className="about-copy">
          <h3 className="about-title">
            Trusted Food Importer and Distributor for Vietnam&apos;s Retail and
            Hospitality Industry 
          </h3>
          <p>
            Established in Vietnam since 2016, our sourcing network connects
            growers, processors, and retail channels to ensure stable supply.
          </p>
          <p>
            We partner with chefs and procurement teams to deliver premium
            ingredients that meet strict quality and food-safety standards.
          </p>
          <Link href="#" className="about-cta">
            Discover Our Story
          </Link>
        </article>

        <div className="about-media">
          <Image
            src="/images/hero/nhamay_1.jpg"
            alt="Factory quality control process"
            fill
            className="about-image"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
