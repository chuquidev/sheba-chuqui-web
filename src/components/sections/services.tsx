import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectArt } from "@/components/ui/blueprint-art";
import { QuoteLink } from "@/components/ui/quote-link";
import { buttonClasses } from "@/components/ui/button";
import { serviceCategories } from "@/data/services";
import { media } from "@/data/media";
import { cn } from "@/lib/cn";
import type { ProjectArtVariant, ServiceCategory } from "@/types";

const artFor: Record<ServiceCategory["id"], ProjectArtVariant> = {
  electricidad: "panel",
  metalicas: "assembly",
};

export function Services() {
  return (
    <section id="servicios" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Servicios" title="Dos líneas de especialidad, una sola empresa responsable">
          Desde el diseño hasta el mantenimiento: electricidad e instrumentación por un lado, construcciones metálicas por el otro.
        </SectionHeading>

        <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-24">
          {serviceCategories.map((cat, index) => {
            const reversed = index % 2 === 1;
            return (
              <article key={cat.id} data-reveal className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
                <div className={cn("lg:col-span-5 lg:sticky lg:top-28", reversed && "lg:order-2 lg:col-start-8")}>
                  <div className="overflow-hidden rounded-lg border border-line bg-navy shadow-soft">
                    {media[cat.id] ? (
                      <Image
                        src={media[cat.id]!.src}
                        alt={media[cat.id]!.alt}
                        width={media[cat.id]!.width}
                        height={media[cat.id]!.height}
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="aspect-[4/3] w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <ProjectArt variant={artFor[cat.id]} className="aspect-[4/3] w-full" />
                    )}
                  </div>
                  <p className="mt-3 font-mono text-xs text-muted">0{index + 1} / 0{serviceCategories.length}</p>
                  <h3 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">{cat.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{cat.description}</p>
                  <QuoteLink service={cat.id} className={buttonClasses("primary", "mt-6")}>
                    Solicitar información
                    <ArrowRight size={18} aria-hidden />
                  </QuoteLink>
                </div>

                <ul className={cn("grid gap-x-8 sm:grid-cols-2 lg:col-span-7", reversed && "lg:order-1 lg:col-start-1")}>
                  {cat.items.map(({ title, description, icon: Icon }, i) => (
                    <li
                      key={title}
                      data-reveal
                      style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
                      className="group flex gap-4 border-t border-line py-6"
                    >
                      <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-md bg-navy text-cyan transition-transform duration-300 group-hover:-translate-y-1 group-hover:bg-brand">
                        <Icon size={22} strokeWidth={1.75} aria-hidden />
                      </span>
                      <div>
                        <h4 className="text-base font-bold text-navy">{title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
