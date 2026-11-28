import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { media } from "@/data/media";
import { ButtonLink } from "@/components/ui/button";
import { HeroArt } from "@/components/ui/blueprint-art";

export function Hero() {
  const photo = media.hero;
  return (
    <section id="inicio" className="relative overflow-hidden bg-navy text-white">
      {photo && (
        <>
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} priority sizes="100vw" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" aria-hidden />
        </>
      )}
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6 lg:pb-28 lg:pt-24">
        <div>
          <p className="hero-in inline-flex items-center gap-2 text-sm font-semibold text-cyan">
            <MapPin size={16} aria-hidden />
            Chiclayo, Lambayeque · Perú
          </p>
          <h1 style={{ "--d": "100ms" } as React.CSSProperties} className="hero-in mt-5 text-[2.15rem] font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
            Soluciones integrales en ingeniería, electricidad y <span className="text-cyan">estructuras metálicas</span>
          </h1>
          <p style={{ "--d": "250ms" } as React.CSSProperties} className="hero-in mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Desarrollamos soluciones técnicas para proyectos industriales y comerciales, combinando ingeniería, precisión y
            compromiso en cada trabajo.
          </p>
          <div style={{ "--d": "400ms" } as React.CSSProperties} className="hero-in mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contacto">
              Solicitar cotización
              <ArrowRight size={18} aria-hidden />
            </ButtonLink>
            <ButtonLink href="#servicios" variant="outline-light">
              Conocer nuestros servicios
            </ButtonLink>
          </div>

          <dl style={{ "--d": "550ms" } as React.CSSProperties} className="hero-in mt-12 grid max-w-xl grid-cols-2 gap-6 border-t border-white/15 pt-6 text-sm">
            <div>
              <dt className="font-display font-bold text-white">Electricidad e instrumentación</dt>
              <dd className="mt-1 text-white/65">Proyectos, tableros y automatización.</dd>
            </div>
            <div>
              <dt className="font-display font-bold text-white">Construcciones metálicas</dt>
              <dd className="mt-1 text-white/65">Fabricación, montaje y mantenimiento.</dd>
            </div>
          </dl>
        </div>

        {!photo && (
          <div className="mx-auto w-full max-w-lg lg:max-w-none">
            <HeroArt className="h-auto w-full" />
          </div>
        )}
      </div>
    </section>
  );
}
