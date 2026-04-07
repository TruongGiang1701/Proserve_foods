"use client";

import { useMemo, useState } from "react";
import {
  formulationTracks,
  formulations,
  formulationsHeading,
} from "@/lib/constants/formulations";

function TrackButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-extrabold",
        active
          ? "border-[#75a944] bg-[#75a944] text-white"
          : "border-black/10 bg-white text-gray-700 hover:bg-gray-50",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

export default function Formulations() {
  const [track, setTrack] = useState<(typeof formulationTracks)[number]["id"] | "all">(
    "all",
  );

  const items = useMemo(() => {
    if (track === "all") return formulations;
    return formulations.filter((f) => f.trackId === track);
  }, [track]);

  return (
    <main className="bg-[#f5f5f5]">
      <section className="border-b border-black/5 bg-white">
        <div className="container-custom py-8 md:py-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <header className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#f3f8ee] px-3 py-1 text-xs font-extrabold text-[#2f6c16]">
                <i className="lni lni-layers" aria-hidden />
                R&D support
              </p>
              <h1 className="mt-3 text-[clamp(1.6rem,3.6vw,2.45rem)] font-extrabold text-gray-900">
                {formulationsHeading.title}
              </h1>
              <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-gray-600">
                {formulationsHeading.subtitle}
              </p>
            </header>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-black/10 bg-gradient-to-br from-[#d8e8cf] to-[#b8d2a7] p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-[#2f6c16]">
                    <i className="lni lni-clipboard" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wide text-[#2f6c16]">
                      Typical flow
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-gray-700">
                      Brief → Sampling → Specs → Scale-up
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="container-custom">
          <div className="grid gap-6 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="rounded-xl border border-black/10 bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wide text-gray-500">
                  Tracks
                </p>
                <div className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-stretch">
                  <TrackButton
                    active={track === "all"}
                    label="All"
                    onClick={() => setTrack("all")}
                  />
                  {formulationTracks.map((t) => (
                    <TrackButton
                      key={t.id}
                      active={track === t.id}
                      label={t.label}
                      onClick={() => setTrack(t.id)}
                    />
                  ))}
                </div>

                <div className="mt-4 rounded-lg border border-black/5 bg-gray-50 p-3">
                  <p className="text-xs font-extrabold text-gray-900">
                    Showing {items.length} formulations
                  </p>
                  <p className="mt-1 text-xs text-gray-600">
                    Select a track to narrow down by development focus.
                  </p>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div className="grid gap-4">
                {items.map((f, idx) => (
                  <article
                    key={f.id}
                    className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_4px_14px_rgba(17,24,39,0.06)]"
                  >
                    <div className="grid gap-0 md:grid-cols-12">
                      <div className="md:col-span-4">
                        <div className="relative flex min-h-[170px] items-center justify-center bg-gradient-to-br from-[#d8e8cf] to-[#b8d2a7] p-4">
                          <div className="text-center text-gray-700">
                            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#2f6c16]">
                              <i className="lni lni-image-1" aria-hidden />
                            </div>
                            <p className="mx-auto max-w-[30ch] text-xs leading-snug">
                              {f.imageHint}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="md:col-span-8">
                        <div className="p-4 md:p-5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-[0.7rem] font-extrabold uppercase tracking-wide text-[#2f6c16]">
                                Formulation #{String(idx + 1).padStart(2, "0")}
                              </p>
                              <h2 className="mt-1 text-base font-extrabold text-gray-900">
                                {f.title}
                              </h2>
                            </div>
                            <span className="shrink-0 rounded-full bg-[#f7941d] px-2.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-wide text-white">
                              Spec-ready
                            </span>
                          </div>

                          <p className="mt-2 text-sm leading-relaxed text-gray-600">
                            {f.summary}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {f.applications.slice(0, 6).map((a) => (
                              <span
                                key={a}
                                className="rounded-md border border-black/10 bg-gray-50 px-2.5 py-1 text-[0.72rem] font-bold text-gray-700"
                              >
                                {a}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 grid gap-2 rounded-lg border border-black/5 bg-gray-50 p-3 sm:grid-cols-2">
                            <div className="flex items-center justify-between gap-3 text-xs">
                              <span className="font-extrabold text-gray-500">
                                Format
                              </span>
                              <span className="font-extrabold text-gray-900">
                                {f.specs.format}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-3 text-xs">
                              <span className="font-extrabold text-gray-500">
                                Storage
                              </span>
                              <span className="font-extrabold text-gray-900">
                                {f.specs.storage}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-3 text-xs">
                              <span className="font-extrabold text-gray-500">
                                Lead time
                              </span>
                              <span className="font-extrabold text-gray-900">
                                {f.specs.leadTime}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-3 text-xs">
                              <span className="font-extrabold text-gray-500">
                                MOQ
                              </span>
                              <span className="font-extrabold text-gray-900">
                                {f.specs.moq}
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                            <button
                              type="button"
                              className="inline-flex items-center justify-center rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#6b9c3d] sm:flex-1"
                            >
                              Request Specs
                            </button>
                            <button
                              type="button"
                              className="inline-flex items-center justify-center rounded-md border border-[#79ad45] bg-white px-3 py-2 text-xs font-extrabold text-[#2f6c16] hover:bg-[#f3f8ee] sm:flex-1"
                            >
                              Start a Brief
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {items.length === 0 ? (
                <p className="mt-8 text-center text-sm font-bold text-gray-600">
                  No formulations found for this track.
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

