import type { ContactPhone, NavItem } from "@/types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gruposhebachuqui.com").replace(/\/$/, "");

export const company = {
  name: "GRUPO SHEBA-CHUQUI SAC",
  shortName: "Sheba-Chuqui",
  tagline: "Ingeniería · Proyectos · Servicios generales",
  description:
    "Empresa peruana de ingeniería, arquitectura y construcción con sede en Chiclayo. Instalaciones eléctricas, automatización, tableros y construcciones metálicas para empresas, instituciones y clientes particulares.",
  locale: "es-PE",
  address: {
    street: "P.J. San Julio, Mz. C, Lt. 28",
    locality: "Chiclayo",
    region: "Lambayeque",
    country: "PE",
    countryName: "Perú",
  },
} as const;

/**
 * Teléfonos. `verified: false` => NO se publican hasta confirmarlos.
 */
export const phones: ContactPhone[] = [
  { display: "950 464 960", e164: "51950464960", verified: true },
  { display: "999 542 278", e164: "51999542278", verified: true },
  { display: "952 552 598", e164: "51952552598", verified: true },
];

/**
 * Correos publicados en la web.
 */
export const emails: { address: string; verified: boolean }[] = [
  { address: "gruposhebachuqui@gmail.com", verified: true },
  { address: "chuqui1511@gmail.com", verified: true },
];

export const publishedPhones = phones.filter((p) => p.verified);
export const publishedEmails = emails.filter((e) => e.verified);

/** Número que recibe WhatsApp. CONFIRMAR cuál de los teléfonos tiene WhatsApp activo. */
export const WHATSAPP_NUMBER = "51950464960";
export const WHATSAPP_MESSAGE = "Hola, quisiera solicitar una cotización a GRUPO SHEBA-CHUQUI SAC.";
export const whatsappUrl = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "P.J. San Julio Mz. C Lt. 28, Chiclayo, Perú",
)}`;

/** Redes sociales: solo se muestran si se completan. */
export const socialLinks: { label: string; href: string }[] = [];

export const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Marcas", href: "#marcas" },
  { label: "Contacto", href: "#contacto" },
];
