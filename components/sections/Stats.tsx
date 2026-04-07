"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { statsContent, statsItems } from "@/lib/constants/stats";

export default function Stats() {
  const [activeId, setActiveId] = useState(statsItems[0]?.id ?? "clients");

  const active = useMemo(
    () => statsItems.find((i) => i.id === activeId) ?? statsItems[0],
    [activeId],
  );

  return (
    <section className="stats-section" aria-labelledby="stats-title">
      <div className="container-custom">
        <header className="stats-heading">
          <h2 id="stats-title" className="stats-title">
            {statsContent.title}
          </h2>
          <p className="stats-subtitle">{statsContent.subtitle}</p>
        </header>

        <div className="stats-grid" role="tablist" aria-label="Key metrics">
          {statsItems.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === activeId}
              className={`stats-card${item.id === activeId ? " stats-card--active" : ""}`}
              onClick={() => setActiveId(item.id)}
            >
              <div className="stats-icon-wrap" aria-hidden>
                {item.imageSrc ? (
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.label}
                    width={52}
                    height={52}
                    sizes="56px"
                    className="stats-image-icon"
                  />
                ) : (
                  <i className={`${item.iconClass} stats-icon`} />
                )}
              </div>

              <div className="stats-copy">
                <p className="stats-label">{item.label}</p>
                <p className="stats-value">{item.value}</p>
              </div>
            </button>
          ))}
        </div>

        {active ? (
          <div className="stats-detail" role="tabpanel" aria-label={active.label}>
            <h3 className="stats-detail-title">{active.detailTitle}</h3>
            <p className="stats-detail-body">{active.detailBody}</p>
            <ul className="stats-detail-list">
              {active.detailBullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
