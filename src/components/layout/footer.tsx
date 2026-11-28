import Image from "next/image";
import Link from "next/link";
import { company, navItems, publishedEmails, publishedPhones, socialLinks } from "@/data/site";
import { serviceCategories } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Image src="/logos/logo-light.png" alt="GRUPO SHEBA-CHUQUI SAC" width={432} height={106} className="h-12 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{company.description}</p>
          {socialLinks.length > 0 && (
            <ul className="mt-5 flex gap-4 text-sm">
              {socialLinks.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-cyan">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Enlaces rápidos">
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">Enlaces rápidos</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-cyan">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">Servicios</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceCategories.map((c) => (
              <li key={c.id}>
                <a href="#servicios" className="transition-colors hover:text-cyan">
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">Contacto</h3>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p>
              {company.address.street}
              <br />
              {company.address.locality}, {company.address.countryName}
            </p>
            {publishedPhones.map((p) => (
              <p key={p.e164}>
                <a href={`tel:+${p.e164}`} className="transition-colors hover:text-cyan">
                  {p.display}
                </a>
              </p>
            ))}
            {publishedEmails.map((e) => (
              <p key={e.address} className="break-all">
                <a href={`mailto:${e.address}`} className="transition-colors hover:text-cyan">
                  {e.address}
                </a>
              </p>
            ))}
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {company.name}. Todos los derechos reservados.
          </p>
          <p>
            <Link href="/politica-de-privacidad" className="hover:text-cyan">
              Política de privacidad
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
