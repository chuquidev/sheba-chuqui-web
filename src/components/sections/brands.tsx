import Image from "next/image";
import { brands } from "@/data/content";

export function Brands() {
  return (
    <section id="marcas" aria-labelledby="marcas-title" className="border-y border-line bg-white py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="marcas-title" className="eyebrow text-center">
          Marcas con las que trabajamos
        </h2>
        <ul data-reveal className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-10">
          {brands.map((b) => (
            <li key={b.name} className="flex items-center">
              {b.logo ? (
                <Image src={b.logo.src} alt={b.name} width={b.logo.width} height={b.logo.height} className="max-h-8 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" loading="lazy" />
              ) : (
                <span className="font-display text-base font-bold tracking-tight text-navy/60 transition-colors hover:text-navy sm:text-lg">{b.name}</span>
              )}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted">
          Marcas de sus respectivos titulares. Su mención no implica representación ni alianza comercial.
        </p>
      </div>
    </section>
  );
}
