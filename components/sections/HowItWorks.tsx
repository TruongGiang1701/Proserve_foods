import { howItWorksHeading, howItWorksItems } from "@/lib/constants/howItWorks";

export default function HowItWorks() {
  return (
    <section id="process" className="works-section" aria-labelledby="works-title">
      <div className="container-custom">
        <h2 id="works-title" className="works-title">
          {howItWorksHeading.title}
        </h2>

        <div className="works-grid">
          {howItWorksItems.map((item) => (
            <article key={item.id} className="works-card">
              <div className="works-icon" aria-hidden>
                <i className={item.iconClass} />
              </div>
              <h3 className="works-card-title">{item.title}</h3>
              <p className="works-card-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
