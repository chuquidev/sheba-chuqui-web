import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";
import { SITE_URL, company } from "@/data/site";
import { buildLocalBusinessJsonLd } from "@/lib/seo";

const title = "Ingeniería, electricidad y estructuras metálicas en Chiclayo";
const description =
  "GRUPO SHEBA-CHUQUI SAC: instalaciones eléctricas industriales, tableros, automatización, estructuras metálicas, montaje y obras de ingeniería en Chiclayo, Lambayeque. Solicite su cotización.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${title} | ${company.name}`, template: `%s | ${company.name}` },
  description,
  applicationName: company.name,
  keywords: [
    "estructuras metálicas en Chiclayo",
    "servicios eléctricos industriales Chiclayo",
    "instalaciones eléctricas industriales",
    "fabricación de estructuras metálicas",
    "montaje de estructuras metálicas",
    "ingeniería y construcción Lambayeque",
    "tableros eléctricos",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: company.name,
    title: `${title} | ${company.name}`,
    description,
  },
  twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#183B55",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy"
        >
          Saltar al contenido
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLocalBusinessJsonLd()).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
