import { ArrowUpRight } from "lucide-react";
import { clinicData } from "@/data/clinicData";
import { whatsappLink } from "@/lib/whatsapp";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import { iconMap } from "./ui/Icons";

export default function Services() {
  const { services: copy } = clinicData.copy;
  return (
    <section id="servicios" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionTitle title={copy.title} subtitle={copy.subtitle} />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clinicData.services.map((s, idx) => {
            const Icon = iconMap[s.icon];
            const msg = `Hola ${clinicData.name}, quiero consultar por ${s.title}.`;
            return (
              <li
                key={s.title}
                className="group relative flex flex-col justify-between rounded-3xl border border-ink/10 bg-bone/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:bg-white hover:shadow-elevated"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand ring-1 ring-brand/10 transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-sm font-semibold text-sand">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/70">{s.description}</p>
                </div>
                <a
                  href={whatsappLink(msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                >
                  Consultar turno
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
