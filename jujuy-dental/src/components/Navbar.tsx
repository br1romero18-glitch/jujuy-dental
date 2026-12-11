"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { clinicData } from "@/data/clinicData";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./ui/Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { copy, media, name } = clinicData;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/5 bg-bone/85 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="group flex items-center gap-3" aria-label={`${name}, ir al inicio`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.logo}
            alt={`Logo de ${name}`}
            width={42}
            height={42}
            className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-none">
            <span className="block font-serif text-xl tracking-tight text-ink">{name}</span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-sand">Salud &amp; Estética</span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {copy.nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-1 text-[15px] font-medium text-ink/75 transition-colors hover:text-brand after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-sand after:transition-transform hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-5 text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {copy.ctaLabel}
          </a>
        </nav>

        <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink/5 bg-bone px-5 pb-5 pt-2 md:hidden" aria-label="Principal móvil">
          {copy.nav.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-ink/5 py-3.5 text-base font-medium text-ink">
              {l.label}
            </a>
          ))}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brand text-base font-semibold text-white">
            <WhatsAppIcon className="h-5 w-5" />
            {copy.ctaLabel}
          </a>
        </nav>
      )}
    </header>
  );
}
