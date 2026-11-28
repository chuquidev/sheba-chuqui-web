import type { Metadata } from "next";
import Link from "next/link";
import { company, publishedEmails } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo GRUPO SHEBA-CHUQUI SAC trata los datos enviados mediante el formulario de contacto.",
  alternates: { canonical: "/politica-de-privacidad" },
};

/**
 * BORRADOR GENÉRICO: debe ser revisado por la empresa / asesor legal
 * (Ley N.º 29733, Ley de Protección de Datos Personales del Perú) antes de publicarse.
 */
export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <Link href="/" className="text-sm font-semibold text-brand hover:underline">
        ← Volver al inicio
      </Link>
      <h1 className="mt-6 text-3xl font-extrabold text-navy sm:text-4xl">Política de privacidad</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-muted">
        <p>
          {company.name} (en adelante, «la empresa») trata los datos personales que usted envía a través del formulario de contacto de este sitio
          web únicamente para atender su solicitud de información o cotización.
        </p>
        <section>
          <h2 className="text-xl font-bold text-navy">Datos que recopilamos</h2>
          <p className="mt-2">
            Nombre, empresa (opcional), teléfono, correo electrónico, tipo de servicio y la descripción del proyecto que usted escribe.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Finalidad y conservación</h2>
          <p className="mt-2">
            Usamos estos datos para responderle y elaborar la cotización solicitada. No los vendemos ni los cedemos a terceros con fines comerciales. Se
            conservan el tiempo necesario para atender su solicitud y las obligaciones comerciales aplicables.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Sus derechos</h2>
          <p className="mt-2">
            Puede solicitar el acceso, rectificación, cancelación u oposición respecto de sus datos escribiendo a{" "}
            {publishedEmails[0] ? (
              <a className="font-semibold text-brand underline" href={`mailto:${publishedEmails[0].address}`}>
                {publishedEmails[0].address}
              </a>
            ) : (
              "nuestro correo de contacto"
            )}
            .
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Titular del tratamiento</h2>
          <p className="mt-2">
            {company.name} — {company.address.street}, {company.address.locality}, {company.address.countryName}.
          </p>
        </section>
      </div>
    </main>
  );
}
