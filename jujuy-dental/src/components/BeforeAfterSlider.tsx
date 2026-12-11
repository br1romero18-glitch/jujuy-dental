"use client";
import { useCallback, useRef, useState } from "react";
import { clinicData } from "@/data/clinicData";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";

function Slider({ before, after, alt }: { before: string; after: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);
  const { results } = clinicData.copy;

  const update = useCallback((clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
    if (e.key === "Home") setPos(0);
    if (e.key === "End") setPos(100);
  };

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-[4/3] max-w-3xl w-full cursor-ew-resize select-none overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-elevated ring-1 ring-sand/25"
      style={{ touchAction: "pan-y" }}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={alt} draggable={false} className="absolute inset-0 h-full w-full object-cover object-[50%_42%]" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt="" draggable={false} className="h-full w-full object-cover object-[50%_42%]" />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
        {results.before}
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-brand/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
        {results.after}
      </span>

      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.35)]" style={{ left: `${pos}%` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes y después"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKey}
          className="pointer-events-auto absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-xl transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfterSlider() {
  const { results } = clinicData.copy;
  const cases = clinicData.media.beforeAfter;
  const [active, setActive] = useState(0);
  const current = cases[active];

  return (
    <section id="resultados" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <SectionTitle title={results.title} subtitle={results.subtitle} center />
        </Reveal>

        {cases.length > 1 && (
          <div className="mt-8 flex justify-center gap-2" role="tablist" aria-label="Casos">
            {cases.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`min-h-[44px] rounded-full px-5 text-sm font-semibold transition-colors ${i === active ? "bg-brand text-white" : "border border-ink/10 bg-white text-ink/70 hover:bg-brand-soft"}`}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Slider key={current.id} before={current.before} after={current.after} alt={current.alt} />
        </div>
        <p className="mt-4 text-center text-sm text-ink/60">{results.note}</p>
      </div>
    </section>
  );
}
