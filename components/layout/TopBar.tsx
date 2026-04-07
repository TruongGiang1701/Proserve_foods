"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  defaultNationId,
  nationRegions,
  topBarContent,
} from "@/lib/constants/nav";

export default function TopBar() {
  const [nationId, setNationId] = useState(defaultNationId);

  const selected = useMemo(
    () => nationRegions.find((n) => n.id === nationId) ?? nationRegions[0],
    [nationId],
  );

  return (
    <div className="topbar">
      <div className="container-custom topbar-inner">
        <div className="topbar-left">
          <div className="topbar-nation-cluster" title={selected.fruitNote}>
            <div className="topbar-flag-slot" aria-hidden>
              {selected.flagSrc ? (
                <Image
                  src={selected.flagSrc}
                  alt=""
                  width={40}
                  height={26}
                  sizes="40px"
                  className="topbar-flag"
                />
              ) : (
                <span className="topbar-flag-emoji">{selected.flagEmoji}</span>
              )}
            </div>
            <label className="topbar-nation-label">
              <span className="visually-hidden">Country or region</span>
              <select
                className="topbar-nation-select"
                value={nationId}
                onChange={(e) => setNationId(e.target.value)}
                aria-label="Select country or region"
              >
                {nationRegions.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.flagEmoji} {n.label}
                  </option>
                ))}
              </select>
              <i
                className="lni lni-chevron-down topbar-nation-chevron"
                aria-hidden
              />
            </label>
          </div>

          <a href="#" className="topbar-icon-link" aria-label="Global site">
            <i className="lni lni-world topbar-icon" aria-hidden />
          </a>
          <a href="#" className="topbar-icon-link" aria-label="Messages">
            <i className="lni lni-comment-1 topbar-icon" aria-hidden />
          </a>
          <a href="#" className="topbar-icon-link" aria-label="WhatsApp">
            <i className="lni lni-whatsapp topbar-icon" aria-hidden />
          </a>
        </div>

        <div className="topbar-brand">
          <span className="topbar-brand-text">{topBarContent.brandName}</span>
          <Image
            src={topBarContent.heroImagePath}
            alt={topBarContent.logoAlt}
            width={44}
            height={44}
            sizes="44px"
            className="topbar-brand-logo"
          />
        </div>
      </div>
    </div>
  );
}
