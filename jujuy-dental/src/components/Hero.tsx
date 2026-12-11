"use client";
import { useState } from "react";
import { clinicData } from "@/data/clinicData";
import { whatsappLink } from "@/lib/whatsapp";
import Button from "./ui/Button";
import { WhatsAppIcon } from "./ui/Icons";

export default function Hero() {
  const { hero } = clinicData.copy;
  const { video, poster } = clinicData.media.hero;
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section id="inicio" className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-[#1c7a75]">
      {/* Respaldo: poster. Si el video carga, se muestra encima. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      {!videoFailed && (
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          onError={() => setVideoFailed(true)}
        >
          <source src={video} type="video/mp4" onError={() => setVideoFailed(true)} />
        </video>
      )}
      {/* Capa de contraste moderna */}
      <div className="absolute inset-0 -z-[5] bg-gradient-to-r from-[#091F1E]/90 via-[#0C2F2D]/70 to-[#0C2F2D]/30" />
      <div className="absolute inset-0 -z-[4] bg-gradient-to-t from-[#091F1E]/75 via-transparent to-[#091F1E]/35" />

      <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-32">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/95 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
            {hero.badge}
          </div>
          <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">{hero.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappLink()} external variant="light" className="shadow-lg">
              <WhatsAppIcon className="h-5 w-5 text-brand" />
              {hero.primaryCta}
            </Button>
            <a
              href="#servicios"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 text-[15px] font-semibold text-white backdrop-blur-sm transition-all hover:border-white/70 hover:bg-white/20"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-3">
          {hero.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white/95 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sand" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
