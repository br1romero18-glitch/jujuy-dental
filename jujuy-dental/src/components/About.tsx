import { clinicData } from "@/data/clinicData";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import { iconMap } from "./ui/Icons";

export default function About() {
  const { about } = clinicData.copy;
  return (
    <section id="nosotros" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={clinicData.media.clinic.team}
            alt="Consultorio moderno de Jujuy Dental"
            className="aspect-[4/3] w-full rounded-[2rem] border border-ink/10 object-cover shadow-elevated"
          />
          <div className="mt-4 rounded-2xl border border-ink/10 bg-white/95 p-4 shadow-card backdrop-blur sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0 sm:max-w-[260px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sand">Jujuy Dental</p>
            <p className="mt-1 text-sm font-semibold text-ink">Ambiente cálido, equipamiento moderno y atención sin apuros.</p>
          </div>
        </div>
        <div className="lg:pl-4">
          <Reveal>
            <SectionTitle title={about.title} subtitle={about.text} />
          </Reveal>
          <ul className="mt-8 space-y-4">
            {about.points.map((p) => {
              const Icon = iconMap[p.icon];
              return (
                <li key={p.title} className="flex gap-4 rounded-2xl border border-ink/5 bg-white p-4 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand-soft text-[#8a6a3e]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">{p.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink/70">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
