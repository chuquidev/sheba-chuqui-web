import { Eye, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectArt } from "@/components/ui/blueprint-art";
import Image from "next/image";
import { about } from "@/data/content";
import { media } from "@/data/media";

export function About() {
  return (
    <section id="nosotros" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div data-reveal="left">
          <SectionHeading eyebrow="Nosotros" title="Ingeniería y construcción con respaldo técnico" />
          <p className="mt-6 text-lg leading-relaxed text-navy">{about.lead}</p>
          <p className="mt-4 leading-relaxed text-muted">{about.body}</p>

          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Valores empresariales">
            {about.values.map((v) => (
              <li key={v} className="rounded-full border border-line bg-paper px-4 py-1.5 text-sm font-semibold text-navy">
                {v}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6" data-reveal="right">
          <div className="relative overflow-hidden rounded-lg border border-line shadow-soft">
            {media.about ? (
              <Image src={media.about.src} alt={media.about.alt} width={media.about.width} height={media.about.height} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[16/9] w-full object-cover" loading="lazy" />
            ) : (
              <ProjectArt variant="truss" className="aspect-[16/9] w-full" />
            )}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <article className="border-l-2 border-cyan pl-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                <Target size={18} className="text-brand" aria-hidden /> Misión
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{about.mission}</p>
            </article>
            <article className="border-l-2 border-cyan pl-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                <Eye size={18} className="text-brand" aria-hidden /> Visión
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{about.vision}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
