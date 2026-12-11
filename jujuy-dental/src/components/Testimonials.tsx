import { Star } from "lucide-react";
import { clinicData } from "@/data/clinicData";
import SectionTitle from "./ui/SectionTitle";

export default function Testimonials() {
  const { testimonials: copy } = clinicData.copy;
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle title={copy.title} />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {clinicData.testimonials.map((t, i) => (
            <li
              key={i}
              className="flex flex-col justify-between rounded-3xl border border-ink/10 bg-bone/75 p-7 shadow-card transition-shadow hover:shadow-elevated"
            >
              <div>
                <div className="mb-4 flex gap-1 text-sand" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="leading-relaxed text-ink">“{t.text}”</p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-ink/5 pt-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                  {t.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="text-sm">
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="text-ink/60">{t.treatment}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink/50">{copy.note}</p>
      </div>
    </section>
  );
}
