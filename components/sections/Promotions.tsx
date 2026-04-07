"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef } from "react";
import { promotionsHeading, promotionsItems } from "@/lib/constants/promotions";

export default function Promotions() {
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    scrollLeft: 0,
    dragged: false,
  });

  const onNavigateClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (dragRef.current.dragged) {
        e.preventDefault();
        dragRef.current.dragged = false;
      }
    },
    [],
  );

  const onRailPointerDownCapture = useCallback((e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    const el = railRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      dragged: false,
    };
    el.setPointerCapture(e.pointerId);
  }, []);

  const onRailPointerMove = useCallback((e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    const d = dragRef.current;
    if (!d.active || e.pointerId !== d.pointerId) return;
    const el = railRef.current;
    if (!el) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) d.dragged = true;
    el.scrollLeft = d.scrollLeft - dx;
  }, []);

  const endRailDrag = useCallback((e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    const d = dragRef.current;
    if (!d.active || e.pointerId !== d.pointerId) return;
    d.active = false;
    railRef.current?.releasePointerCapture(e.pointerId);
    d.pointerId = -1;
  }, []);

  return (
    <section
      id="promotions"
      className="promotions-section"
      aria-labelledby="promotions-heading"
    >
      <div className="container-custom">
        <header className="promotions-header">
          <h1 id="promotions-heading" className="promotions-title">
            {promotionsHeading.title}
          </h1>
          <p className="promotions-subtitle">{promotionsHeading.subtitle}</p>
        </header>
      </div>

      <div
        ref={railRef}
        className="promotions-rail"
        role="region"
        aria-label="Promotions carousel — drag or swipe horizontally"
        tabIndex={0}
        onPointerDownCapture={onRailPointerDownCapture}
        onPointerMove={onRailPointerMove}
        onPointerUp={endRailDrag}
        onPointerCancel={endRailDrag}
      >
        <div className="promotions-track">
          {promotionsItems.map((item) => (
            <article key={item.id} className="promotion-card">
              <div className="promotion-media">
                <span className="promotion-badge">{item.badge}</span>
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  className="promotion-image"
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 360px"
                />
              </div>

              <div className="promotion-body">
                <h2 className="promotion-title">{item.title}</h2>
                <p className="promotion-desc">{item.description}</p>
                <Link
                  href={item.ctaHref}
                  className="promotion-cta"
                  onClick={onNavigateClick}
                >
                  {item.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
