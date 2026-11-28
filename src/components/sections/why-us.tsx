import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { reasons } from "@/data/content";

export function WhyUs() {
  return (
    <section id="por-que-elegirnos" className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <Image src="/images/metalicas.jpg" alt="" width={1200} height={896} sizes="100vw" loading="lazy" className="absolute inset-0 size-full object-cover" aria-hidden />
      <div className="absolute inset-0 bg-navy/[0.93]" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading eyebrow="¿Por qué elegirnos?" title="Trabajo técnico, serio y bien comunicado" tone="dark" className="lg:sticky lg:top-28 lg:self-start">
          Lo que nos diferencia es la forma de trabajar: criterio técnico, seguridad y trato directo con cada cliente.
        </SectionHeading>

        <ol className="divide-y divide-white/15 border-y border-white/15">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties} className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 py-6 sm:grid-cols-[3rem_auto_1fr] sm:items-start sm:gap-x-6">
              <span className="font-mono text-sm text-cyan sm:pt-1.5">{String(i + 1).padStart(2, "0")}</span>
              <Icon size={24} strokeWidth={1.6} className="hidden text-cyan sm:mt-1 sm:block" aria-hidden />
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70 sm:text-base">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
