import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappUrl } from "@/data/site";

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="bg-brand text-white">
      <div data-reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-3xl font-extrabold sm:text-4xl">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="mt-3 text-lg text-white/90">Conversemos sobre tus necesidades y encontremos la solución adecuada para tu proyecto.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href="#contacto" variant="secondary">
            Solicitar una cotización
            <ArrowRight size={18} aria-hidden />
          </ButtonLink>
          <ButtonLink href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="outline-light">
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
