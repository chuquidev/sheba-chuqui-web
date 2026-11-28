import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { buttonClasses } from "@/components/ui/button";
import { ContactForm } from "@/components/forms/contact-form";
import { company, mapsSearchUrl, publishedEmails, publishedPhones, whatsappUrl } from "@/data/site";

export function Contact() {
  const mapEmbed = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL;

  return (
    <section id="contacto" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div data-reveal="left">
          <SectionHeading eyebrow="Contacto" title="Cuéntanos qué necesitas">
            Complete el formulario o escríbanos directamente. Revisamos cada solicitud y le respondemos a la brevedad.
          </SectionHeading>

          <ul className="mt-10 space-y-6">
            <li className="flex gap-4">
              <Phone size={22} className="mt-0.5 shrink-0 text-brand" aria-hidden />
              <div>
                <h3 className="font-bold text-navy">Teléfonos</h3>
                <ul className="mt-1 space-y-0.5">
                  {publishedPhones.map((p) => (
                    <li key={p.e164}>
                      <a href={`tel:+${p.e164}`} className="text-muted hover:text-brand">
                        {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail size={22} className="mt-0.5 shrink-0 text-brand" aria-hidden />
              <div className="min-w-0">
                <h3 className="font-bold text-navy">Correos</h3>
                <ul className="mt-1 space-y-0.5">
                  {publishedEmails.map((e) => (
                    <li key={e.address} className="break-all">
                      <a href={`mailto:${e.address}`} className="text-muted hover:text-brand">
                        {e.address}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPin size={22} className="mt-0.5 shrink-0 text-brand" aria-hidden />
              <div>
                <h3 className="font-bold text-navy">Dirección</h3>
                <address className="mt-1 not-italic text-muted">
                  {company.address.street}, {company.address.locality}, {company.address.countryName}
                </address>
              </div>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "bg-[#128C4B] hover:bg-[#0e7a40]")}>
              <WhatsAppIcon className="size-5" />
              Escribir por WhatsApp
            </a>
            <a href={mapsSearchUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("ghost")}>
              Ver en Google Maps
              <ExternalLink size={16} aria-hidden />
            </a>
          </div>

          {mapEmbed && (
            <div className="mt-8 overflow-hidden rounded-lg border border-line">
              <iframe
                src={mapEmbed}
                title="Ubicación de GRUPO SHEBA-CHUQUI SAC en Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full"
              />
            </div>
          )}
        </div>

        <div data-reveal="right" className="rounded-lg border border-line bg-paper p-6 shadow-soft sm:p-8">
          <h3 className="text-xl font-extrabold text-navy">Solicitar cotización</h3>
          <p className="mt-1 text-sm text-muted">Los campos marcados con * son obligatorios.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
