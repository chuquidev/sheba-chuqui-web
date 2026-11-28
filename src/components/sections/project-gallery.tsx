"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ProjectArt } from "@/components/ui/blueprint-art";
import { cn } from "@/lib/cn";
import type { Project, ProjectCategory } from "@/types";

const ALL = "Todos" as const;
type Filter = typeof ALL | ProjectCategory;

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>(ALL);

  const categories = useMemo<Filter[]>(() => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const visible = filter === ALL ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div role="group" aria-label="Filtrar proyectos por categoría" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              "min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors",
              filter === c ? "border-navy bg-navy text-white" : "border-line text-navy hover:border-brand hover:text-brand",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => {
          const photo = p.images?.[0];
          return (
            <li key={p.id} className="fade-up-mount" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
              <figure className="group">
                <div className="relative overflow-hidden rounded-lg border border-line bg-navy transition-shadow duration-300 group-hover:shadow-soft [&_img]:transition-transform [&_img]:duration-500 [&_svg]:transition-transform [&_svg]:duration-500 group-hover:[&_img]:scale-105 group-hover:[&_svg]:scale-105">
                  {photo ? (
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <ProjectArt variant={p.art} className="aspect-[4/3] w-full" />
                  )}
                  {p.isDemo && (
                    <span className="absolute left-3 top-3 rounded bg-coral px-2 py-1 font-display text-[0.65rem] font-extrabold uppercase tracking-widest text-ink">
                      Demostrativo
                    </span>
                  )}
                </div>
                <figcaption className="mt-4">
                  <p className="eyebrow">{p.category}</p>
                  <h3 className="mt-1.5 text-lg font-bold text-navy">{p.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.description}</p>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </>
  );
}
