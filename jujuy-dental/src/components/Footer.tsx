import { Clock, MapPin, Phone } from "lucide-react";
import { clinicData } from "@/data/clinicData";
import { mapsLink, whatsappLink } from "@/lib/whatsapp";
import Button from "./ui/Button";
import { InstagramIcon, WhatsAppIcon } from "./ui/Icons";

export default function Footer() {
  const { contact, schedule, copy, name, media } = clinicData;
  return (
    <footer id="contacto" className="border-t-4 border-sand bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">{copy.contact.title}</h2>
            <p className="mt-2 text-white/70">{copy.contact.subtitle}</p>
          </div>
          <div className="inline-flex w-fit items-center rounded-2xl bg-white px-4 py-3 shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.logoFull} alt={`${name} - Salud & Estética`} className="h-16 w-auto object-contain" />
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="flex items-center gap-2 font-semibold"><MapPin className="h-5 w-5 text-sand" aria-hidden="true" />Dónde estamos</h3>
            <p className="text-white/80">{contact.address}</p>
            <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="inline-block text-sand underline underline-offset-4 hover:text-white">Ver en Google Maps</a>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="flex items-center gap-2 font-semibold"><Clock className="h-5 w-5 text-sand" aria-hidden="true" />Horarios</h3>
            <ul className="space-y-2 text-white/80">
              {schedule.map((s) => (
                <li key={s.days}><span className="block font-medium text-white">{s.days}</span>{s.hours}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="flex items-center gap-2 font-semibold"><Phone className="h-5 w-5 text-sand" aria-hidden="true" />Contacto</h3>
            <a href={`tel:${contact.phone}`} className="block text-white/80 hover:text-white">{contact.phoneDisplay}</a>
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/80 hover:text-white">
              <InstagramIcon className="h-5 w-5" />{contact.instagramHandle}
            </a>
            <Button href={whatsappLink()} external className="mt-2 w-full sm:w-auto">
              <WhatsAppIcon className="h-5 w-5" />{copy.ctaLabel}
            </Button>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">
          © {new Date().getFullYear()} {name}. {copy.footerNote}
        </p>
      </div>
    </footer>
  );
}
