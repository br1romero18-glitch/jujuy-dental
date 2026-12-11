export default function SectionTitle({ title, subtitle, center = false }: { title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <div className={`mb-3 h-1 w-10 rounded-full bg-sand ${center ? "mx-auto" : ""}`} aria-hidden="true" />
      <h2 className="font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-ink/70 sm:text-lg">{subtitle}</p>}
    </div>
  );
}
